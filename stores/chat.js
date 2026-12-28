import { defineStore } from 'pinia'

export const starterQuestions = [
  { icon: 'i-heroicons-magnifying-glass', label: 'محصول موردنظرم را پیدا کنم', prompt: 'چطور محصول موردنظرم را پیدا کنم؟' },
  { icon: 'i-heroicons-cube', label: 'بررسی قیمت و موجودی', prompt: 'چطور قیمت و موجودی یک محصول را بررسی کنم؟' },
  { icon: 'i-heroicons-truck', label: 'پیگیری سفارش', prompt: 'چطور سفارشم را پیگیری کنم؟' },
  { icon: 'i-heroicons-document-text', label: 'ثبت نسخه', prompt: 'چطور نسخه‌ام را ثبت کنم؟' },
  { icon: 'i-heroicons-shopping-bag', label: 'راهنمای خرید و ارسال', prompt: 'چطور خرید کنم و سفارش به دستم برسد؟' },
  { icon: 'i-heroicons-chat-bubble-left-right', label: 'ارتباط با داروساز', prompt: 'چطور با داروساز مشورت کنم؟' },
]

const link = (label, to) => ({ label, to })

const DRUG_ERROR_TEXT = {
  400: 'دارو پیدا نشد یا ورودی نامعتبر است. نام دارو را بررسی کنید.',
  429: 'سقف پرسش امروز پر شده یا در یک دقیقه پرسش زیادی فرستاده‌اید. کمی بعد دوباره امتحان کنید.',
  503: 'دستیار دارویی موقتاً در دسترس نیست. لطفاً کمی بعد دوباره تلاش کنید.',
  default: 'دستیار دارویی فعلاً در دسترس نیست. لطفاً بعداً دوباره تلاش کنید.',
}

function fieldErrorsOf(validationErrors) {
  const errors = {}
  const add = (field, message) => {
    const text = Array.isArray(message) ? message.join('، ') : message
    if (field && text) errors[field] = errors[field] ? errors[field] + '، ' + text : String(text)
  }
  if (Array.isArray(validationErrors)) validationErrors.forEach((item) => add(item?.field, item?.message ?? item?.defaultMessage))
  else if (validationErrors && typeof validationErrors === 'object') Object.entries(validationErrors).forEach(([field, message]) => add(field, message))
  return errors
}
const welcome = () => ({ id: 'welcome', role: 'assistant', content: 'سلام! به دستیار داروخانه کپسول خوش آمدید. برای پیدا کردن محصولات، راهنمای خرید، پیگیری سفارش و ارتباط با داروساز در خدمت شما هستم.', timestamp: new Date() })

export const useChatStore = defineStore('chat', {
  state: () => ({ currentSession: null, sessions: [], isOpen: false, isTyping: false, isMinimized: false, loaded: false }),
  getters: {
    currentMessages: (state) => state.currentSession?.messages || [],
    hasMessages: (state) => Boolean(state.currentSession?.messages.length),
    sessionCount: (state) => state.sessions.length,
  },
  actions: {
    initSession() {
      if (this.currentSession) return
      const session = { id: crypto.randomUUID(), messages: [welcome()], createdAt: new Date(), updatedAt: new Date() }
      this.sessions.push(session)
      this.currentSession = this.sessions[this.sessions.length - 1]
      this.saveToStorage()
    },
    async sendMessage(content, drug = null) {
      const { $api } = useNuxtApp()
      content = content.trim()
      if (!content || this.isTyping) return { ok: false }
      this.initSession()
      const session = this.currentSession
      session.messages.push({ id: crypto.randomUUID(), role: 'user', content: drug ? drug + ' — ' + content : content, timestamp: new Date() })
      this.isTyping = true
      let outcome = { ok: true }
      try {
        await new Promise(resolve => setTimeout(resolve, 300))
        if (this.currentSession !== session) return { ok: false }
        let response = this.getContextualResponse(content)
        if (drug) {
          try {
            const result = await $api.medical.askDrugAssistant(content, drug)
            const answer = result.data.data
            response = { content: answer.answer, recognizedDrug: answer.drug, sourceUrl: answer.sourceUrl, remaining: answer.remaining, limit: answer.limit }
          } catch (error) {
            const status = error?.response?.status
            const body = error?.response?.data
            response = { content: body?.message || DRUG_ERROR_TEXT[status] || DRUG_ERROR_TEXT.default, suggestedActions: [link('ارتباط با داروساز', '/contact')] }
            outcome = { ok: false, fieldErrors: status === 400 ? fieldErrorsOf(body?.data?.validationErrors) : {} }
          }
        }
        session.messages.push({ id: crypto.randomUUID(), role: 'assistant', ...response, timestamp: new Date() })
        session.updatedAt = new Date()
        this.saveToStorage()
        return outcome
      } finally {
        this.isTyping = false
      }
    },
    getContextualResponse(message) {
      const text = message.toLowerCase().replace(/ي/g, 'ی').replace(/ك/g, 'ک').replace(/‌/g, ' ')
      if (/تداخل|عوارض|مصرف|دوز|باردار|شیرده|علائم|درد|تب|بیمار|درمان|داروساز|مشورت|پزشک|interaction|dose/.test(text)) {
        return { content: 'برای بررسی نحوه مصرف، تداخلات دارویی یا انتخاب دارو، بهتر است با داروساز مشورت کنید. می‌توانید از بخش تماس با ما راه‌های ارتباطی داروخانه را ببینید.', suggestedActions: [link('ارتباط با داروخانه', '/contact')] }
      }
      if (/نسخه|prescription/.test(text)) {
        return { content: 'برای ثبت نسخه، وارد حساب کاربری شوید و از بخش نسخه‌ها، نسخه جدید ثبت کنید. اگر در ثبت نسخه مشکلی دارید، با پشتیبانی تماس بگیرید.', suggestedActions: [link('ثبت نسخه جدید', '/panel/prescriptions/new'), link('تماس با ما', '/contact')] }
      }
      if (/پیگیری|وضعیت سفارش|سفارشم|کد رهگیری|tracking/.test(text)) {
        return { content: 'برای مشاهده وضعیت سفارش و جزئیات ارسال، وارد حساب کاربری شوید و بخش سفارش‌ها را باز کنید.', suggestedActions: [link('مشاهده سفارش‌ها', '/panel/orders')] }
      }
      if (/خرید|ارسال|تحویل|سبد|پرداخت|shipping|delivery/.test(text)) {
        return { content: 'محصول موردنظر را انتخاب و به سبد خرید اضافه کنید. در سبد خرید می‌توانید فرایند ثبت سفارش، انتخاب آدرس و روش ارسال را ادامه دهید.', suggestedActions: [link('مشاهده محصولات', '/medications'), link('سبد خرید', '/cart')] }
      }
      if (/قیمت|موجود|پیدا|جستجو|محصول|ویتامین|مکمل|تخفیف|price|stock|search/.test(text)) {
        return { content: 'در صفحه محصولات می‌توانید نام کالا را جستجو کنید و قیمت، موجودی و جزئیات آن را بررسی کنید. برای مشاهده اطلاعات به‌روز، از صفحه خود محصول استفاده کنید.', suggestedActions: [link('جستجوی محصولات', '/medications')] }
      }
      if (/سلام|درود|hello|hi\b/.test(text)) {
        return { content: 'سلام! چطور می‌توانم کمکتان کنم؟ یکی از گزینه‌های پیشنهادی را انتخاب کنید یا سؤال خود را بنویسید.' }
      }
      return { content: 'برای پیدا کردن این محصول می‌توانید از جستجوی فروشگاه استفاده کنید. اگر سؤال شما درباره مصرف دارو یا سلامتی است، با داروساز مشورت کنید.', suggestedActions: [{ label: 'جستجوی عبارت در فروشگاه', to: { path: '/medications', query: { search: message } } }, link('ارتباط با داروخانه', '/contact')] }
    },
    clearCurrentSession() {
      if (this.isTyping) return
      this.currentSession = null
      this.initSession()
    },
    openChat() {
      this.loadFromStorage()
      this.initSession()
      this.isOpen = true
      this.isMinimized = false
    },
    toggleChat() { this.isOpen ? this.closeChat() : this.openChat() },
    minimizeChat() { this.isMinimized = true },
    maximizeChat() { this.isMinimized = false },
    closeChat() { this.isOpen = false },
    saveToStorage() {
      if (import.meta.client) {
        try { sessionStorage.setItem('capsule-chat-v2', JSON.stringify(this.sessions.slice(-10))) } catch { /* Chat remains available in memory. */ }
      }
    },
    loadFromStorage() {
      if (!import.meta.client || this.loaded) return
      this.loaded = true
      try {
        const saved = JSON.parse(sessionStorage.getItem('capsule-chat-v2') || '[]')
        if (Array.isArray(saved)) {
          this.sessions = saved.filter(session => Array.isArray(session?.messages))
          this.currentSession = this.sessions.at(-1) || null
        }
      } catch { /* Start a new session if storage is unavailable. */ }
    },
  },
})

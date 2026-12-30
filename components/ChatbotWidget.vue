<template>
  <Teleport to="body">
    <button v-if="!chatStore.isOpen" type="button" class="chat-launcher font-dana" dir="rtl" aria-label="گفتگو با دستیار داروخانه" @click="chatStore.openChat()">
      <UIcon name="i-heroicons-chat-bubble-left-right" class="size-6" aria-hidden="true" />
      <span class="hidden sm:inline">دستیار داروخانه</span>
    </button>
    <section v-else class="chat-panel font-dana" :class="{ 'chat-minimized': chatStore.isMinimized }" dir="rtl" role="dialog" aria-labelledby="chat-heading" @keydown.esc="chatStore.closeChat()">
      <header class="chat-header">
        <div class="flex min-w-0 items-center gap-3">
          <span class="grid size-11 shrink-0 place-items-center rounded-xl bg-white/15"><UIcon name="i-heroicons-sparkles" class="size-6" aria-hidden="true" /></span>
          <div class="min-w-0">
            <h2 id="chat-heading" class="text-base font-bold">دستیار داروخانه کپسول</h2>
            <p class="text-xs opacity-85">راهنمای خرید و اطلاعات دارویی</p>
          </div>
        </div>
        <div class="flex shrink-0 items-center gap-1">
          <button type="button" class="chat-icon" aria-label="گفتگوی جدید" title="گفتگوی جدید" :disabled="chatStore.isTyping" @click="chatStore.clearCurrentSession()"><UIcon name="i-heroicons-plus" class="size-5" /></button>
          <button type="button" class="chat-icon" :aria-label="chatStore.isMinimized ? 'باز کردن گفتگو' : 'کوچک کردن گفتگو'" @click="chatStore.isMinimized ? chatStore.maximizeChat() : chatStore.minimizeChat()"><UIcon :name="chatStore.isMinimized ? 'i-heroicons-chevron-up' : 'i-heroicons-minus'" class="size-5" /></button>
          <button type="button" class="chat-icon" aria-label="بستن گفتگو" @click="chatStore.closeChat()"><UIcon name="i-heroicons-x-mark" class="size-5" /></button>
        </div>
      </header>
      <template v-if="!chatStore.isMinimized">
        <div ref="messagesContainer" class="chat-body" role="log" aria-live="polite">
          <template v-for="message in chatStore.currentMessages" :key="message.id">
            <div class="flex gap-2" :class="message.role === 'user' ? 'justify-start' : 'justify-start flex-row-reverse'">
              <div v-if="message.role === 'assistant'" class="chat-avatar"><UIcon name="i-heroicons-sparkles" class="size-4" /></div>
              <div class="chat-bubble" :class="message.role === 'user' ? 'chat-user' : 'chat-assistant'">
                <p v-if="message.recognizedDrug" class="mb-2 text-xs font-bold text-brand-600 dark:text-brand-300">پاسخ درباره‌ی: <bdi>{{ message.recognizedDrug }}</bdi></p>
                <p class="whitespace-pre-wrap break-words leading-7">{{ message.content }}</p>
                <div v-if="message.suggestedActions?.length" class="mt-3 flex flex-wrap gap-2">
                  <NuxtLink v-for="action in message.suggestedActions" :key="action.label" :to="action.to" class="chat-link" @click="chatStore.closeChat()">{{ action.label }} <UIcon name="i-heroicons-arrow-left" class="size-3.5" /></NuxtLink>
                </div>
                <div v-if="message.sourceUrl" class="mt-2 text-xs">
                  <a :href="message.sourceUrl" target="_blank" rel="noopener noreferrer" class="chat-link">منبع رسمی برچسب دارو (DailyMed)</a>
                  <p v-if="message.remaining != null" class="mt-1">پرسش باقیمانده امروز: {{ Number(message.remaining).toLocaleString('fa-IR') }}<template v-if="message.limit != null"> از {{ Number(message.limit).toLocaleString('fa-IR') }}</template></p>
                </div>
                <time class="mt-1 block text-end text-[11px] opacity-70">{{ formatTime(message.timestamp) }}</time>
              </div>
            </div>
          </template>
          <div v-if="chatStore.currentMessages.length === 1" class="mt-2">
            <p class="mb-2 text-xs font-bold text-gray-500 dark:text-gray-400">از اینجا شروع کنید</p>
            <div class="chat-prompts">
              <button v-for="question in starterQuestions" :key="question.label" type="button" class="chat-prompt" @click="chatStore.sendMessage(question.prompt)">
                <UIcon :name="question.icon" class="size-5 shrink-0 text-brand-700 dark:text-brand-300" aria-hidden="true" />
                <span>{{ question.label }}</span>
              </button>
            </div>
          </div>
          <p v-if="chatStore.isTyping" class="flex items-center gap-2 text-xs text-gray-500" role="status"><UIcon name="i-heroicons-arrow-path" class="size-4 animate-spin motion-reduce:animate-none" aria-hidden="true" />{{ waitingDrug ? 'در حال بررسی پرسش دارویی… ممکن است تا یک دقیقه طول بکشد.' : 'در حال آماده‌سازی پاسخ…' }}</p>
        </div>
        <footer class="chat-footer">
          <div class="mb-2 flex gap-2" aria-label="نوع پرسش">
            <button type="button" class="chat-link" :aria-pressed="!medicalMode" :disabled="chatStore.isTyping" @click="medicalMode = false; fieldErrors = {}">خدمات فروشگاه</button>
            <button type="button" class="chat-link" :aria-pressed="medicalMode" :disabled="chatStore.isTyping" @click="medicalMode = true"><UIcon name="i-heroicons-sparkles" class="size-4" /> پرسش دارویی با هوش مصنوعی</button>
          </div>
          <div v-if="medicalMode" class="mb-2">
            <label class="mb-1 block text-xs" for="chat-drug">نام دارو</label>
            <input id="chat-drug" v-model="drugName" dir="auto" class="chat-input w-full" maxlength="80" placeholder="نام دارو، مثلاً ژلوفن یا ibuprofen" :aria-invalid="Boolean(fieldErrors.drug)" :aria-describedby="fieldErrors.drug ? 'chat-drug-error' : 'chat-drug-help'" :disabled="chatStore.isTyping" @input="clearFieldError('drug')" />
            <p v-if="fieldErrors.drug" id="chat-drug-error" class="mt-1 text-xs font-bold text-error">{{ fieldErrors.drug }}</p>
            <p v-else id="chat-drug-help" class="mt-1 text-[11px] leading-5">نام تجاری یا ژنریک، به فارسی یا انگلیسی. سؤال با هوش مصنوعی پاسخ داده می‌شود.</p>
            <div v-if="drugSuggestions.length" class="mt-2" role="group" aria-label="پیشنهاد سؤال">
              <p class="mb-1.5 text-xs font-bold text-gray-500 dark:text-gray-400">سؤال آماده درباره <bdi>{{ validDrugName }}</bdi></p>
              <div class="flex flex-wrap gap-1.5">
                <button v-for="item in drugSuggestions" :key="item.label" type="button" class="chat-link" :aria-pressed="newMessage === item.question" :disabled="chatStore.isTyping" @click="applySuggestion(item.question)">
                  <UIcon :name="item.icon" class="size-4 shrink-0" aria-hidden="true" />
                  {{ item.label }}
                </button>
              </div>
            </div>
          </div>
          <form class="flex min-w-0 items-center gap-2" @submit.prevent="sendMessage">
            <input ref="messageInput" v-model="newMessage" type="text" dir="auto" class="chat-input" placeholder="سؤال خود را بنویسید…" aria-label="پیام شما" maxlength="1000" :aria-invalid="Boolean(fieldErrors.question)" :aria-describedby="fieldErrors.question ? 'chat-question-error' : undefined" :disabled="chatStore.isTyping" @input="clearFieldError('question')" />
            <button type="submit" class="chat-send" aria-label="ارسال پیام" :disabled="!canSend"><UIcon name="i-heroicons-paper-airplane" class="size-5 rotate-180" /></button>
          </form>
          <p v-if="fieldErrors.question" id="chat-question-error" class="mt-1 text-xs font-bold text-error">{{ fieldErrors.question }}</p>
          <p class="mt-2 text-center text-[11px] leading-5 text-gray-500 dark:text-gray-400">برای مشاوره تخصصی دارویی با داروساز تماس بگیرید.</p>
        </footer>
      </template>
    </section>
  </Teleport>
</template>

<script setup>
import { starterQuestions, useChatStore } from '~/stores/chat'

const chatStore = useChatStore()
const newMessage = ref('')
const medicalMode = ref(false)
const drugName = ref('')
const fieldErrors = ref({})
const waitingDrug = ref(false)
const canSend = computed(() => Boolean(newMessage.value.trim()) && newMessage.value.trim().length <= 1000 && !chatStore.isTyping)
const messagesContainer = ref(null)
const messageInput = ref(null)
const DRUG_QUESTIONS = [
  { label: 'موارد مصرف', icon: 'i-heroicons-clipboard-document-check', text: (name) => `${name} برای چه مواردی استفاده می‌شود؟` },
  { label: 'دوز مصرف', icon: 'i-heroicons-beaker', text: (name) => `دوز معمول مصرف ${name} چقدر است؟` },
  { label: 'عوارض جانبی', icon: 'i-heroicons-exclamation-triangle', text: (name) => `عوارض جانبی ${name} چیست؟` },
  { label: 'تداخل دارویی', icon: 'i-heroicons-arrows-right-left', text: (name) => `${name} با چه داروهایی تداخل دارد؟` },
  { label: 'بارداری و شیردهی', icon: 'i-heroicons-heart', text: (name) => `مصرف ${name} در بارداری و شیردهی بی‌خطر است؟` },
  { label: 'نگهداری', icon: 'i-heroicons-archive-box', text: (name) => `${name} را چطور نگهداری کنم؟` },
]
const validDrugName = computed(() => drugName.value.trim())
const drugSuggestions = computed(() => validDrugName.value
  ? DRUG_QUESTIONS.map((item) => ({ label: item.label, icon: item.icon, question: item.text(validDrugName.value) }))
  : [])

async function sendMessage() {
  if (!canSend.value) return
  const content = newMessage.value.trim()
  const drug = drugName.value.trim()
  if (medicalMode.value && !drug) {
    fieldErrors.value = { drug: 'نام دارو را وارد کنید.' }
    return
  }
  fieldErrors.value = {}
  waitingDrug.value = medicalMode.value
  if (!medicalMode.value) newMessage.value = ''
  const result = await chatStore.sendMessage(content, medicalMode.value ? drug : null)
  waitingDrug.value = false
  if (!medicalMode.value) return
  if (result?.ok) newMessage.value = ''
  else fieldErrors.value = result?.fieldErrors || {}
}
function clearFieldError(field) {
  if (fieldErrors.value[field]) fieldErrors.value = { ...fieldErrors.value, [field]: '' }
}
function applySuggestion(question) {
  newMessage.value = question
  messageInput.value?.focus()
}
function formatTime(date) {
  return new Date(date).toLocaleTimeString('fa-IR', { hour: '2-digit', minute: '2-digit' })
}
watch(() => [chatStore.isOpen, chatStore.isMinimized, chatStore.currentMessages.length, chatStore.isTyping], async () => {
  await nextTick()
  if (messagesContainer.value) messagesContainer.value.scrollTop = messagesContainer.value.scrollHeight
})
</script>

<style scoped>
.chat-launcher { position: fixed; right: 1.5rem; bottom: max(1.5rem, env(safe-area-inset-bottom)); z-index: 40; display: flex; align-items: center; gap: .65rem; padding: .85rem 1.15rem; border-radius: 999px; background: var(--color-brand-500); color: white; font-weight: 700; box-shadow: 0 8px 26px rgb(0 0 0 / .2); }
.chat-panel { position: fixed; z-index: 80; right: 1.5rem; bottom: max(1.5rem, env(safe-area-inset-bottom)); width: min(460px, calc(100vw - 3rem)); height: min(700px, calc(100dvh - 3rem)); min-height: 0; display: flex; flex-direction: column; overflow: hidden; border: 1px solid var(--color-gray-300); border-radius: 1.35rem; background: var(--color-gray-50); color: var(--color-gray-900); box-shadow: 0 16px 50px rgb(0 0 0 / .2); }
.chat-header { flex: 0 0 auto; display: flex; align-items: center; justify-content: space-between; gap: .5rem; padding: .9rem 1rem; background: var(--color-brand-500); color: white; }
.chat-icon { display: grid; place-items: center; width: 2rem; height: 2rem; border-radius: .6rem; } .chat-icon:hover { background: rgb(255 255 255 / .15); } .chat-icon:disabled { opacity: .4; }
.chat-body { flex: 1 1 0; min-height: 0; overflow-y: auto; overscroll-behavior: contain; padding: 1rem; display: flex; flex-direction: column; gap: .85rem; }
.chat-avatar { display: grid; place-items: center; flex-shrink: 0; width: 1.85rem; height: 1.85rem; border-radius: .6rem; color: var(--color-brand-500); background: var(--color-brand-100); }
.chat-bubble { min-width: 0; max-width: 84%; padding: .75rem .85rem; border-radius: 1rem; font-size: .875rem; overflow-wrap: anywhere; }
.chat-assistant { background: white; border: 1px solid var(--color-gray-200); border-top-left-radius: .25rem; } .chat-user { background: var(--color-brand-500); color: white; border-top-right-radius: .25rem; }
.chat-prompts { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); gap: .5rem; }
.chat-prompt { display: flex; text-align: start; align-items: center; gap: .45rem; min-height: 3.2rem; padding: .65rem; border: 1px solid var(--color-gray-300); border-radius: .75rem; background: white; font-size: .78rem; font-weight: 600; }
.chat-prompt:hover, .chat-link:hover { border-color: var(--color-brand-500); background: var(--color-brand-50); }
.chat-link:disabled { opacity: .5; }
.chat-link[aria-pressed="true"] { outline: 2px solid var(--color-brand-500); outline-offset: 1px; }
.chat-link { display: inline-flex; align-items: center; gap: .3rem; padding: .4rem .55rem; background: var(--color-brand-50); border: 1px solid var(--color-brand-200); border-radius: .5rem; color: var(--color-brand-500); font-size: .75rem; font-weight: 700; }
.chat-footer { flex: 0 0 auto; padding: .8rem 1rem max(.7rem, env(safe-area-inset-bottom)); border-top: 1px solid var(--color-gray-200); background: white; }
.chat-input { min-width: 0; flex: 1; height: 2.8rem; border: 1px solid var(--color-gray-300); border-radius: .75rem; padding: 0 .8rem; font-size: 16px; background: transparent; }
.chat-send { width: 2.8rem; height: 2.8rem; flex-shrink: 0; display: grid; place-items: center; border-radius: .75rem; background: var(--color-brand-500); color: white; } .chat-send:disabled { opacity: .45; }
.chat-panel.chat-minimized { height: auto; }
:global(.dark) .chat-panel { background: var(--color-gray-900); border-color: var(--color-gray-700); color: var(--color-gray-100); }
:global(.dark) .chat-assistant, :global(.dark) .chat-prompt, :global(.dark) .chat-footer { background: var(--color-gray-800); border-color: var(--color-gray-700); }
:global(.dark) .chat-link { color: var(--color-brand-200); background: var(--color-brand-900); border-color: var(--color-brand-800); }
:global(.dark) .chat-prompt:hover { background: var(--color-brand-900); }
:global(.dark) .chat-input { border-color: var(--color-gray-600); }
@media (max-width: 639px) {
  .chat-launcher { right: .85rem; bottom: max(.85rem, env(safe-area-inset-bottom)); padding: .9rem; }
  .chat-panel { left: .5rem; right: .5rem; bottom: max(.5rem, env(safe-area-inset-bottom)); width: auto; height: min(680px, calc(100dvh - 1rem - env(safe-area-inset-bottom))); border-radius: 1rem; }
  .chat-header { padding: .75rem; } .chat-body { padding: .75rem; } .chat-footer { padding-inline: .75rem; }
}
@media (max-width: 350px) { .chat-prompts { grid-template-columns: 1fr; } .chat-header { gap: .25rem; padding-inline: .5rem; } .chat-header h2 { font-size: .875rem; } .chat-icon { width: 1.75rem; } }
</style>

<template>
  <div ref="root" class="relative w-full" dir="rtl" @keydown.esc="closePanel(true)">
    <label v-if="label" :for="inputId" class="mb-1.5 block text-sm font-medium text-default">
      {{ label }}
    </label>

    <!-- فیلد -->
    <button
      :id="inputId"
      ref="trigger"
      type="button"
      :disabled="disabled"
      :aria-expanded="open"
      aria-haspopup="dialog"
      :aria-invalid="error ? 'true' : undefined"
      class="flex h-9 w-full items-center justify-between gap-2 rounded-md border-0 bg-default px-3 text-sm text-highlighted ring ring-inset transition-colors focus-visible:outline-none focus-visible:ring-2 disabled:cursor-not-allowed disabled:opacity-75"
      :class="error
        ? 'ring-error'
        : open
          ? 'ring-primary'
          : 'ring-accented hover:ring-primary/60'"
      @click="open ? closePanel() : openPanel()"
    >
      <span :class="displayValue ? 'text-highlighted' : 'text-dimmed'">
        {{ displayValue || placeholder }}
      </span>
      <UIcon name="i-heroicons-calendar-days" class="size-5 shrink-0 text-dimmed" aria-hidden="true" />
    </button>
    <p v-if="error" class="mt-1 text-xs text-red-600">{{ error }}</p>

    <!-- تقویم -->
    <Teleport :to="portalTarget">
    <Transition
      enter-active-class="transition duration-150 ease-out"
      enter-from-class="translate-y-1 opacity-0"
      leave-active-class="transition duration-100 ease-in"
      leave-to-class="translate-y-1 opacity-0"
    >
      <div
        v-if="open"
        ref="panel"
        role="dialog"
        @keydown.esc="closePanel(true)"
        aria-modal="false"
        :aria-label="label || 'انتخاب تاریخ'"
        class="fixed z-[100] w-[21rem] max-w-[calc(100vw-2rem)] overflow-y-auto overscroll-contain rounded-3xl border border-gray-200 bg-white p-4 shadow-xl shadow-brand-950/10 dark:border-brand-800 dark:bg-brand-900"
        :style="panelStyle"
      >
        <!-- سربرگ -->
        <div class="mb-2 flex items-center justify-between">
          <button type="button" class="nav-btn" :aria-label="prevLabel" @click="prev">
            <UIcon name="i-heroicons-chevron-right" class="size-5" aria-hidden="true" />
          </button>

          <button
            v-if="view === 'days'"
            type="button"
            class="title-btn"
            @click="view = 'months'"
          >
            {{ JALALI_MONTHS[viewMonth - 1] }} {{ toFaDigits(viewYear) }}
            <UIcon name="i-heroicons-chevron-down" class="size-4" aria-hidden="true" />
          </button>
          <button
            v-else-if="view === 'months'"
            type="button"
            class="title-btn"
            @click="openYears"
          >
            {{ toFaDigits(viewYear) }}
            <UIcon name="i-heroicons-chevron-down" class="size-4" aria-hidden="true" />
          </button>
          <span v-else class="title-btn pointer-events-none">
            {{ toFaDigits(yearPage) }} – {{ toFaDigits(yearPage + 11) }}
          </span>

          <button type="button" class="nav-btn" :aria-label="nextLabel" @click="next">
            <UIcon name="i-heroicons-chevron-left" class="size-5" aria-hidden="true" />
          </button>
        </div>

        <!-- روزها -->
        <template v-if="view === 'days'">
          <div class="grid grid-cols-7" aria-hidden="true">
            <span
              v-for="(w, i) in WEEKDAYS_SHORT"
              :key="w"
              class="h-8 text-center text-xs leading-8"
              :class="i === 6 ? 'text-red-500' : 'text-gray-500 dark:text-brand-300'"
            >{{ w }}</span>
          </div>
          <div class="grid grid-cols-7" role="grid">
            <div
              v-for="cell in cells"
              :key="cell.iso"
              role="gridcell"
              class="py-0.5"
              :class="rangeBand(cell)"
            >
              <button
                type="button"
                :disabled="cell.disabled"
                :aria-label="`${cell.jd} ${JALALI_MONTHS[cell.jm - 1]} ${cell.jy}`"
                :aria-pressed="cell.selected || undefined"
                :aria-current="cell.today ? 'date' : undefined"
                class="mx-auto flex size-10 items-center justify-center rounded-full text-sm transition-colors focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-brand-600 disabled:cursor-not-allowed disabled:opacity-30"
                :class="dayClass(cell)"
                @click="pick(cell)"
              >
                {{ toFaDigits(cell.jd) }}
              </button>
            </div>
          </div>
        </template>

        <!-- ماه‌ها -->
        <div v-else-if="view === 'months'" class="grid grid-cols-3 gap-2">
          <button
            v-for="(m, i) in JALALI_MONTHS"
            :key="m"
            type="button"
            class="h-14 rounded-2xl text-sm transition-colors"
            :class="i + 1 === viewMonth
              ? 'bg-brand-700 font-bold text-white'
              : 'bg-gray-50 text-gray-900 hover:bg-brand-100 dark:bg-brand-800 dark:text-brand-50 dark:hover:bg-brand-700'"
            @click="viewMonth = i + 1; view = 'days'"
          >
            {{ m }}
          </button>
        </div>

        <!-- سال‌ها -->
        <div v-else class="grid grid-cols-3 gap-2">
          <button
            v-for="y in years"
            :key="y"
            type="button"
            class="h-14 rounded-2xl text-sm transition-colors"
            :class="y === viewYear
              ? 'bg-brand-700 font-bold text-white'
              : 'bg-gray-50 text-gray-900 hover:bg-brand-100 dark:bg-brand-800 dark:text-brand-50 dark:hover:bg-brand-700'"
            @click="viewYear = y; view = 'months'"
          >
            {{ toFaDigits(y) }}
          </button>
        </div>

        <div v-if="withTime && view === 'days'" class="mt-3 flex items-center justify-between gap-2 text-sm text-gray-700 dark:text-brand-100">
          <span>ساعت</span>
          <div class="flex items-center gap-1" dir="ltr">
            <select v-model="draftHour" aria-label="ساعت (۰ تا ۲۳)" class="h-10 rounded-xl border border-gray-300 bg-white px-2 text-gray-900 dark:border-brand-700 dark:bg-brand-900 dark:text-brand-50">
              <option v-for="hour in 24" :key="hour" :value="pad2(hour - 1)">{{ toFaDigits(pad2(hour - 1)) }}</option>
            </select>
            <span>:</span>
            <select v-model="draftMinute" aria-label="دقیقه (۰ تا ۵۹)" class="h-10 rounded-xl border border-gray-300 bg-white px-2 text-gray-900 dark:border-brand-700 dark:bg-brand-900 dark:text-brand-50">
              <option v-for="minute in 60" :key="minute" :value="pad2(minute - 1)">{{ toFaDigits(pad2(minute - 1)) }}</option>
            </select>
            <span class="min-w-7 text-center text-xs font-semibold text-brand-700 dark:text-brand-300">{{ period }}</span>
          </div>
        </div>

        <!-- دکمه‌ها -->
        <div v-if="view === 'days'" class="mt-3 flex gap-2">
          <button v-if="clearable" type="button" class="h-11 rounded-2xl px-3 text-sm text-gray-500 hover:bg-gray-100 dark:hover:bg-brand-800" @click="clearSelection">پاک کردن</button>
          <button
            type="button"
            class="h-11 flex-1 rounded-2xl border border-gray-300 text-sm text-gray-900 transition-colors hover:bg-gray-50 dark:border-brand-700 dark:text-brand-50 dark:hover:bg-brand-800"
            @click="goToday"
          >
            امروز
          </button>
          <button
            type="button"
            :disabled="!canConfirm"
            class="h-11 flex-1 rounded-2xl bg-brand-700 text-sm font-bold text-white transition-colors hover:bg-brand-800 disabled:cursor-not-allowed disabled:opacity-40"
            @click="confirm"
          >
            تأیید
          </button>
        </div>
      </div>
    </Transition>
    </Teleport>
  </div>
</template>

<script setup lang="ts">
import { computed, nextTick, onBeforeUnmount, onMounted, ref, useId, watch } from 'vue'
import {
  JALALI_MONTHS,
  pad2,
  WEEKDAYS_SHORT,
  isoToJalali,
  jalaliMonthLength,
  jalaliToIso,
  formatJalali,
  todayIso,
  toFaDigits,
  weekdayIndex,
} from '~/lib/jalaliDatePicker'

type Iso = string
interface RangeValue { start: Iso | null, end: Iso | null }
interface Cell { iso: Iso, jy: number, jm: number, jd: number, other: boolean, friday: boolean, today: boolean, disabled: boolean, selected: boolean }

const props = withDefaults(defineProps<{
  /** حالت تکی: "YYYY-MM-DD" میلادی؛ حالت بازه: { start, end } */
  modelValue?: Iso | RangeValue | null
  range?: boolean
  withTime?: boolean
  label?: string
  placeholder?: string
  /** کمینه و بیشینه‌ی مجاز، میلادی "YYYY-MM-DD" */
  min?: Iso
  max?: Iso
  clearable?: boolean
  disabled?: boolean
  error?: string
}>(), {
  modelValue: null,
  range: false,
  withTime: false,
  label: '',
  placeholder: 'انتخاب تاریخ',
  min: undefined,
  max: undefined,
  clearable: false,
  disabled: false,
  error: '',
})

const emit = defineEmits<{
  'update:modelValue': [value: Iso | RangeValue | null]
}>()

const inputId = `jdp-${useId()}`
const root = ref<HTMLElement | null>(null)
const panel = ref<HTMLElement | null>(null)
const portalTarget = ref<HTMLElement | string>('body')
const trigger = ref<HTMLButtonElement | null>(null)
const open = ref(false)
const panelStyle = ref<Record<string, string>>({ top: '0px', left: '0px', maxHeight: '24rem' })
const view = ref<'days' | 'months' | 'years'>('days')
const viewYear = ref(1400)
const viewMonth = ref(1)
const yearPage = ref(1400)

// انتخاب موقت تا زمان زدن «تأیید»
const draftStart = ref<Iso | null>(null)
const draftEnd = ref<Iso | null>(null)
const draftHour = ref('00')
const draftMinute = ref('00')
const draftTime = computed(() => `${draftHour.value}:${draftMinute.value}`)
const period = computed(() => Number(draftHour.value) < 12 ? 'AM' : 'PM')

const committed = computed<RangeValue>(() => {
  const v = props.modelValue
  if (props.range) {
    const r = (v && typeof v === 'object' ? v : {}) as Partial<RangeValue>
    return { start: r.start ?? null, end: r.end ?? null }
  }
  return { start: typeof v === 'string' && v ? v : null, end: null }
})

const displayValue = computed(() => {
  const { start, end } = committed.value
  if (props.range) {
    if (start && end) return `${formatJalali(start)} تا ${formatJalali(end)}`
    return start ? `${formatJalali(start)} تا …` : ''
  }
  const date = formatJalali(start)
  return date && props.withTime && start?.includes('T') ? `${date} ${toFaDigits(start.slice(11, 16))} ${Number(start.slice(11, 13)) < 12 ? 'AM' : 'PM'}` : date
})

const today = computed(() => todayIso())
const years = computed(() => Array.from({ length: 12 }, (_, i) => yearPage.value + i))

const prevLabel = computed(() => view.value === 'days' ? 'ماه قبل' : view.value === 'months' ? 'سال قبل' : 'بازه‌ی قبل')
const nextLabel = computed(() => view.value === 'days' ? 'ماه بعد' : view.value === 'months' ? 'سال بعد' : 'بازه‌ی بعد')

const cells = computed<Cell[]>(() => {
  const jy = viewYear.value
  const jm = viewMonth.value
  const len = jalaliMonthLength(jy, jm)
  const lead = weekdayIndex(jy, jm, 1)
  const total = Math.ceil((lead + len) / 7) * 7
  const out: Cell[] = []
  for (let i = 0; i < total; i++) {
    let y = jy
    let m = jm
    let d = i - lead + 1
    let other = false
    if (d < 1) {
      other = true
      m = jm === 1 ? 12 : jm - 1
      y = jm === 1 ? jy - 1 : jy
      d = jalaliMonthLength(y, m) + d
    }
    else if (d > len) {
      other = true
      m = jm === 12 ? 1 : jm + 1
      y = jm === 12 ? jy + 1 : jy
      d -= len
    }
    const iso = jalaliToIso(y, m, d)
    out.push({
      iso, jy: y, jm: m, jd: d, other,
      friday: i % 7 === 6,
      today: iso === today.value,
      disabled: (!!props.min && iso < props.min) || (!!props.max && iso > props.max),
      selected: iso === draftStart.value?.slice(0, 10) || iso === draftEnd.value?.slice(0, 10),
    })
  }
  return out
})

const canConfirm = computed(() => props.range ? !!(draftStart.value && draftEnd.value) : !!draftStart.value)

function dayClass(c: Cell) {
  if (c.selected) return 'bg-brand-700 font-bold text-white hover:bg-brand-800'
  const base = c.other
    ? 'text-gray-300 dark:text-brand-700'
    : c.friday ? 'text-red-500' : 'text-gray-900 dark:text-brand-50'
  const ring = c.today ? ' ring-[1.5px] ring-inset ring-brand-600' : ''
  return `${base}${ring} hover:bg-brand-100 dark:hover:bg-brand-800`
}

/** نوار پس‌زمینه‌ی بازه */
function rangeBand(c: Cell) {
  if (!props.range || !draftStart.value || !draftEnd.value || c.other) return ''
  const [s, e] = [draftStart.value, draftEnd.value]
  if (c.iso > s && c.iso < e) return 'bg-brand-100 dark:bg-brand-800'
  // در RTL ابتدای بازه سمت راست است
  if (c.iso === s && s !== e) return 'bg-gradient-to-l from-transparent from-50% to-brand-100 to-50% dark:to-brand-800'
  if (c.iso === e && s !== e) return 'bg-gradient-to-r from-transparent from-50% to-brand-100 to-50% dark:to-brand-800'
  return ''
}

function pick(c: Cell) {
  if (c.disabled) return
  if (c.other) {
    viewYear.value = c.jy
    viewMonth.value = c.jm
  }
  if (!props.range) {
    draftStart.value = c.iso
    return
  }
  if (!draftStart.value || draftEnd.value) {
    draftStart.value = c.iso
    draftEnd.value = null
  }
  else if (c.iso < draftStart.value) {
    draftEnd.value = draftStart.value
    draftStart.value = c.iso
  }
  else {
    draftEnd.value = c.iso
  }
}

function goToday() {
  const j = isoToJalali(today.value)!
  viewYear.value = j.jy
  viewMonth.value = j.jm
  view.value = 'days'
  const iso = today.value
  const blocked = (props.min && iso < props.min) || (props.max && iso > props.max)
  if (!props.range && !blocked) draftStart.value = iso
}

function clearSelection() {
  emit('update:modelValue', props.range ? { start: null, end: null } : '')
  closePanel(true)
}

function confirm() {
  if (!canConfirm.value) return
  if (props.range) emit('update:modelValue', { start: draftStart.value, end: draftEnd.value })
  else emit('update:modelValue', props.withTime ? `${draftStart.value}T${draftTime.value}:00` : draftStart.value)
  closePanel(true)
}

function prev() {
  if (view.value === 'days') {
    if (viewMonth.value === 1) { viewMonth.value = 12; viewYear.value-- }
    else viewMonth.value--
  }
  else if (view.value === 'months') viewYear.value--
  else yearPage.value -= 12
}

function next() {
  if (view.value === 'days') {
    if (viewMonth.value === 12) { viewMonth.value = 1; viewYear.value++ }
    else viewMonth.value++
  }
  else if (view.value === 'months') viewYear.value++
  else yearPage.value += 12
}

function openYears() {
  yearPage.value = viewYear.value - 5
  view.value = 'years'
}

function updatePanelLayout() {
  if (!open.value || !trigger.value) return
  const rect = trigger.value.getBoundingClientRect()
  const container = portalTarget.value instanceof HTMLElement ? portalTarget.value : null
  const origin = container?.getBoundingClientRect()
  const below = window.innerHeight - rect.bottom - 12
  const above = rect.top - 12
  const placeAbove = below < 300 && above > below
  const available = Math.max(120, placeAbove ? above : below)
  const height = Math.min(480, available)
  const width = Math.min(336, window.innerWidth - 32)
  const top = Math.max(8, placeAbove ? rect.top - height - 8 : rect.bottom + 8)
  const left = Math.max(16, Math.min(rect.right - width, window.innerWidth - width - 16))
  panelStyle.value = {
    position: container ? 'absolute' : 'fixed',
    top: `${top - (origin?.top ?? 0)}px`,
    left: `${left - (origin?.left ?? 0)}px`,
    maxHeight: `${height}px`,
  }
}
function openPanel() {
  if (props.disabled) return
  draftStart.value = committed.value.start?.slice(0, 10) ?? null
  const time = /^\d{4}-\d{2}-\d{2}T(\d{2}):(\d{2})/.exec(committed.value.start || '')
  draftHour.value = time?.[1] ?? '00'
  draftMinute.value = time?.[2] ?? '00'
  draftEnd.value = committed.value.end
  const j = isoToJalali(committed.value.start || today.value)!
  viewYear.value = j.jy
  viewMonth.value = j.jm
  view.value = 'days'
  open.value = true
  nextTick(updatePanelLayout)
}

function closePanel(refocus = false) {
  open.value = false
  if (refocus) trigger.value?.focus()
}

function onPointerDown(e: PointerEvent) {
  if (open.value && !root.value?.contains(e.target as Node) && !panel.value?.contains(e.target as Node)) closePanel()
}

onMounted(() => {
  portalTarget.value = root.value?.closest<HTMLElement>('[role="dialog"]') ?? 'body'
  document.addEventListener('pointerdown', onPointerDown)
  window.addEventListener('resize', updatePanelLayout)
  document.addEventListener('scroll', updatePanelLayout, true)
})
onBeforeUnmount(() => {
  document.removeEventListener('pointerdown', onPointerDown)
  window.removeEventListener('resize', updatePanelLayout)
  document.removeEventListener('scroll', updatePanelLayout, true)
})
watch(() => props.disabled, d => { if (d) closePanel() })
</script>

<style scoped>
.nav-btn {
  display: flex;
  height: 2.5rem;
  width: 2.5rem;
  align-items: center;
  justify-content: center;
  border-radius: 9999px;
  background: rgb(0 0 0 / 0.04);
  transition: background-color 0.15s;
}
.nav-btn:hover { background: rgb(0 0 0 / 0.09); }
.nav-btn:focus-visible { outline: 2px solid currentColor; outline-offset: 2px; }
.title-btn {
  display: inline-flex;
  align-items: center;
  gap: 0.375rem;
  border-radius: 0.75rem;
  padding: 0.25rem 0.75rem;
  font-size: 1rem;
  font-weight: 700;
}
</style>

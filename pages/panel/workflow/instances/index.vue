<!-- pages/panel/workflow/instances/index.vue -->
<template>
  <div class="space-y-5">
    <PanelPageHeader
      icon="i-heroicons-arrow-path-rounded-square"
      title="پایش"
      accent="اجراها"
      subtitle="اجراهای فرایند تأیید در این فروشگاه"
    >
      <template #actions>
        <UButton color="neutral" variant="soft" size="lg" icon="i-heroicons-arrow-path" :loading="loading" @click="reload">
          به‌روزرسانی
        </UButton>
      </template>
    </PanelPageHeader>

    <WorkflowTabs />

    <UCard :ui="{ body: 'p-0' }">
      <!-- Filters: hidden while the area is unavailable (nothing to filter) -->
      <div v-if="!unavailable" class="instance-filters px-4 sm:px-6 pt-5 pb-6">
        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-3">
          <label class="space-y-2 text-xs text-gray-500 dark:text-gray-400">
            <span>کد اجرا</span>
            <UInput v-model="instanceText" inputmode="numeric" size="lg" placeholder="مثلاً ۶۴" class="w-full" aria-label="کد اجرا" />
          </label>
          <label class="space-y-2 text-xs text-gray-500 dark:text-gray-400">
            <span>وضعیت</span>
            <USelect v-model="filters.status" :items="statusOptions" size="lg" class="w-full" aria-label="وضعیت" />
          </label>
          <label class="space-y-2 text-xs text-gray-500 dark:text-gray-400">
            <span>کد موجودیت</span>
            <USelect v-if="!subjectsFailed" v-model="filters.subject" :items="subjectOptions" :disabled="!subjectsLoaded" size="lg" class="w-full" aria-label="کد موجودیت" />
            <UInput v-else v-model="subjectText" size="lg" placeholder="مثلاً PURCHASE_ORDER" class="w-full" aria-label="کد موجودیت" />
          </label>
          <label class="space-y-2 text-xs text-gray-500 dark:text-gray-400">
            <span>شناسه رکورد</span>
            <UInput v-model="entityText" size="lg" placeholder="مثلاً ۳۱" class="w-full" aria-label="شناسه رکورد" />
          </label>
          <div class="space-y-2 text-xs text-gray-500 dark:text-gray-400">
            <span>شروع از</span>
            <JalaliDateInput v-model="filters.from" clearable />
          </div>
          <div class="space-y-2 text-xs text-gray-500 dark:text-gray-400">
            <span>شروع تا</span>
            <JalaliDateInput v-model="filters.to" clearable />
          </div>
        </div>
        <div class="flex justify-start mt-3">
          <button type="button" class="text-xs text-gray-500 dark:text-gray-400 hover:text-brand-500 dark:hover:text-brand-400" @click="clearFilters">
            پاک‌کردن فیلترها
          </button>
        </div>
      </div>

      <div class="relative">
        <Transition name="sk">
          <div v-if="loading" key="skeleton" class="divide-y divide-gray-100 dark:divide-gray-800">
            <div v-for="i in 4" :key="i" class="flex items-center gap-4 px-4 sm:px-6 py-4">
              <USkeleton class="h-4 w-12" />
              <div class="flex-1 space-y-2">
                <USkeleton class="h-4 w-48" />
                <USkeleton class="h-3 w-64" />
              </div>
              <USkeleton class="h-5 w-16 rounded-full" />
            </div>
          </div>

          <PanelEmptyState
            v-else-if="unavailable"
            key="forbidden"
            variant="forbidden"
            title="گردش کار در دسترس نیست"
            text="یا دسترسی ندارید یا گردش کار برای این فروشگاه روشن نیست"
          />

          <PanelEmptyState v-else-if="error" key="error" variant="error" title="دریافت اجراها ناموفق بود">
            <template #action>
              <UButton color="neutral" variant="soft" icon="i-heroicons-arrow-path" @click="reload">
                تلاش دوباره
              </UButton>
            </template>
          </PanelEmptyState>

          <div v-else-if="items.length" key="content">
            <div>
              <table class="runs-table w-full table-fixed text-xs text-right">
                <thead>
                  <tr class="border-b border-gray-100 dark:border-gray-800">
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">اجرا</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">فرایند</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">رکورد</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">اقدام</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">وضعیت</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">مرحله‌ی فعال</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">ثبت‌کننده</th>
                    <th class="text-start text-xs font-medium text-gray-500 dark:text-gray-400 px-4 py-3">شروع و پایان</th>
                  </tr>
                </thead>
                <tbody>
                  <tr
                    v-for="row in items"
                    :key="row.id"
                    class="border-b border-gray-100 dark:border-gray-800 hover:bg-gray-50 dark:hover:bg-gray-800/40 transition-colors"
                  >
                    <td data-label="اجرا" class="align-top">
                      <!-- The run detail is a WORKFLOW_TASK read in BACK, so without that grant the number is plain text -->
                      <NuxtLink
                        v-if="canOpenRun"
                        :to="`/panel/workflow/instances/${row.id}`"
                        class="font-semibold text-brand-500 dark:text-brand-400 hover:underline underline-offset-2"
                      >
                        #{{ row.id.toLocaleString('fa-IR') }}
                      </NuxtLink>
                      <span v-else class="font-semibold text-gray-900 dark:text-white">
                        #{{ row.id.toLocaleString('fa-IR') }}
                      </span>
                    </td>
                    <td data-label="فرایند" class="align-top text-gray-900 dark:text-white">
                      {{ row.definitionTitle || '—' }}
                      <span v-if="row.definitionVersion" class="text-xs text-gray-500 dark:text-gray-400">
                        · v{{ row.definitionVersion.toLocaleString('fa-IR') }}
                      </span>
                    </td>
                    <td data-label="رکورد" class="align-top text-gray-700 dark:text-gray-300">
                      <p>{{ subjectTitle(row.subject) }}</p>
                      <NuxtLink
                        v-if="entityLink(row.subject, row.entityId)"
                        :to="entityLink(row.subject, row.entityId)"
                        :dir="entityIdDir(row.entityId)"
                        class="text-xs text-brand-500 dark:text-brand-400 hover:underline underline-offset-2"
                      >
                        #{{ entityIdLabel(row.entityId) }}
                      </NuxtLink>
                      <p v-else :dir="entityIdDir(row.entityId)" class="text-xs text-gray-500 dark:text-gray-400 text-right">
                        #{{ entityIdLabel(row.entityId) }}
                      </p>
                    </td>
                    <td data-label="اقدام" class="align-top text-gray-700 dark:text-gray-300">
                      {{ actionTitle(row.subject, row.action) }}
                    </td>
                    <td data-label="وضعیت" class="align-top">
                      <span class="inline-flex items-center gap-1" :class="statusClass(row.status)">
                        <span class="size-2 rounded-full bg-current" aria-hidden="true" />
                        {{ metaOf(INSTANCE_STATUS_META, row.status).label }}
                      </span>
                    </td>
                    <td data-label="مرحلهٔ فعال" class="align-top text-gray-700 dark:text-gray-300">
                      {{ row.activeSteps?.length ? row.activeSteps.join('، ') : '—' }}
                    </td>
                    <td data-label="ثبت‌کننده" class="align-top text-gray-700 dark:text-gray-300">
                      <template v-if="row.startedByName">{{ row.startedByName }}</template>
                      <span v-else-if="row.startedBy" dir="ltr">{{ row.startedBy }}</span>
                      <template v-else>سیستم</template>
                    </td>
                    <td data-label="شروع و پایان" class="align-top text-gray-600 dark:text-gray-400">
                      <p>{{ formatJalali(row.startedAt, { withTime: true }) || '—' }}</p>
                      <p v-if="row.endedAt">{{ formatJalali(row.endedAt, { withTime: true }) }}</p>
                    </td>
                  </tr>
                </tbody>
              </table>
            </div>

            <div v-if="totalPages > 1" class="flex justify-center py-4">
              <UPagination v-model:page="page" :total="total" :items-per-page="PAGE_SIZE" />
            </div>
          </div>

          <PanelEmptyState
            v-else
            key="empty"
            icon="i-heroicons-arrow-path-rounded-square"
            title="اجرایی پیدا نشد"
            text="با این فیلترها اجرای فرایندی ثبت نشده است"
          />
        </Transition>
      </div>
    </UCard>
  </div>
</template>

<script setup>
import PanelPageHeader from '@/components/panel/PanelPageHeader.vue'
import PanelEmptyState from '@/components/panel/PanelEmptyState.vue'
import JalaliDateInput from '@/components/panel/JalaliDateInput.vue'
import WorkflowTabs from '@/components/panel/workflow/WorkflowTabs.vue'
import { metaOf, selectItems } from '~/utils/enumMeta.js'
import { formatJalali, toLatinDigits } from '~/utils/jalali.js'
import {
  INSTANCE_STATUS_META,
  entityIdDir,
  entityIdLabel,
  entityLink,
  isWorkflowUnavailable,
} from '~/utils/workflowMeta.js'

const PAGE_SIZE = 20
const TEXT_DEBOUNCE_MS = 400

// ---------- list: every run of the store, newest first (GET api/admin/workflow/instances, module WORKFLOW_MONITOR) ----------
const app = useNuxtApp()
const { canRead } = useModuleAccess()
const canOpenRun = computed(() => canRead('WORKFLOW_TASK'))

const {
  subjects,
  loaded: subjectsLoaded,
  failed: subjectsFailed,
  load: loadSubjects,
  subjectTitle,
  actionTitle,
} = useWorkflowSubjects()

// 'all' = no filter (an empty value is not allowed on a select item). Dates are ISO `YYYY-MM-DD`, which is what BACK expects.
const filters = reactive({ id: '', status: 'all', subject: 'all', entityId: '', from: '', to: '' })

const statusOptions = selectItems(INSTANCE_STATUS_META, 'همه وضعیت‌ها')
const statusClass = (status) => ({
  RUNNING: 'text-info', COMPLETED: 'text-success', REJECTED: 'text-error',
  RETURNED: 'text-warning', CANCELLED: 'text-gray-500 dark:text-gray-400', FAILED: 'text-error',
}[status] || 'text-gray-500 dark:text-gray-400')
const subjectOptions = computed(() => [
  { value: 'all', label: 'همه موجودیت‌ها' },
  ...subjects.value.map((subject) => ({ value: subject.code, label: subject.title || subject.code })),
])

// Only the filters that are set are sent; BACK rejects an unknown `status` with a 400, the select only offers known ones
const { items, total, totalPages, page, loading, error, reload } = usePagedList(
  async ({ page: backendPage, size }) => {
    if (filters.id) {
      const id = Number(filters.id)
      if (!Number.isSafeInteger(id) || id <= 0) return { data: { data: { content: [], totalElements: 0, totalPages: 0 } } }
      try {
        const response = await app.$api.workflow.getInstance(id)
        const row = response?.data?.data?.instance
        const matches = row && (filters.status === 'all' || row.status === filters.status)
          && (filters.subject === 'all' || row.subject === filters.subject)
          && (!filters.entityId || String(row.entityId) === filters.entityId)
          && (!filters.from || row.startedAt?.slice(0, 10) >= filters.from)
          && (!filters.to || row.startedAt?.slice(0, 10) <= filters.to)
        return { data: { data: { content: matches ? [row] : [], totalElements: matches ? 1 : 0, totalPages: matches ? 1 : 0 } } }
      } catch (err) {
        if (err?.response?.status === 404) return { data: { data: { content: [], totalElements: 0, totalPages: 0 } } }
        throw err
      }
    }
    const params = { page: backendPage, size }
    if (filters.status !== 'all') params.status = filters.status
    if (filters.subject !== 'all') params.subject = filters.subject
    if (filters.entityId) params.entityId = filters.entityId
    if (filters.from) params.from = filters.from
    if (filters.to) params.to = filters.to
    return app.$api.workflow.listInstances({ params })
  },
  { size: PAGE_SIZE, filters }
)

// 403 (no grant) or 404 (workflow not switched on for this store) = unavailable, not an error to retry
const unavailable = computed(() => !filters.id && isWorkflowUnavailable(error.value))

// The two text filters are debounced into `filters`, so typing does not fire a request per keystroke
const entityText = ref('')
const subjectText = ref('')
const instanceText = ref('')
let textTimer = null
const clearFilters = () => {
  clearTimeout(textTimer)
  instanceText.value = ''
  entityText.value = ''
  subjectText.value = ''
  Object.assign(filters, { id: '', status: 'all', subject: 'all', entityId: '', from: '', to: '' })
}
watch([instanceText, entityText, subjectText], () => {
  clearTimeout(textTimer)
  textTimer = setTimeout(() => {
    filters.id = toLatinDigits(instanceText.value).trim()
    filters.entityId = toLatinDigits(entityText.value).trim()
    if (subjectsFailed.value) filters.subject = subjectText.value.trim() || 'all'
  }, TEXT_DEBOUNCE_MS)
})
onBeforeUnmount(() => clearTimeout(textTimer))

onMounted(loadSubjects)

useHead({ title: 'پایش اجراها | پنل مدیریت' })
</script>

<style scoped>
.instance-filters :deep(input), .instance-filters :deep(button) { text-align: right; }
.runs-table th, .runs-table td { padding: 12px 8px; overflow-wrap: anywhere; text-align: right; }
.runs-table th { font-size: 11px; }
.runs-table td { line-height: 1.6; }
@media (max-width: 767px) {
  .runs-table, .runs-table tbody, .runs-table tr, .runs-table td { display: block; width: 100%; }
  .runs-table thead { display: none; }
  .runs-table tr { padding: 8px 12px; }
  .runs-table td { padding: 5px 0; }
  .runs-table td::before { content: attr(data-label); display: block; color: var(--text-faint); }
}
.sk-enter-active { transition: opacity 0.25s ease; }
.sk-leave-active { transition: opacity 0.25s ease; position: absolute; inset: 0; }
.sk-enter-from, .sk-leave-to { opacity: 0; }
</style>

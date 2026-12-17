import { htmlToText } from './storefrontGoods.js'

export const MEDICAL_INFO_FIELDS = [
  { key: 'indications', title: 'موارد مصرف' },
  { key: 'drugInteractions', title: 'تداخل‌های دارویی' },
  { key: 'contraindications', title: 'موارد منع مصرف' },
  { key: 'pregnancyAndBreastfeeding', title: 'بارداری و شیردهی' },
]

export function medicalInfoForm(info) {
  return {
    ...Object.fromEntries(MEDICAL_INFO_FIELDS.map(({ key }) => [key, htmlToText(info?.[key])])),
    healthCode: info?.healthCode ?? '',
    ingredientAmounts: (info?.ingredientAmounts ?? []).map((row) => ({ ...row })),
  }
}

export function medicalInfoPayload(form, original) {
  const values = MEDICAL_INFO_FIELDS.filter(({ key }) => form[key] !== (original?.[key] ?? ''))
  const info = Object.fromEntries(
    values.map(({ key }) => [
      key,
      form[key].trim().replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;').replaceAll('\n', '<br>'),
    ])
  )
  if (form.healthCode !== (original?.healthCode ?? '')) {
    info.healthCode = form.healthCode.trim()
  }
  if (JSON.stringify(form.ingredientAmounts) !== JSON.stringify(original?.ingredientAmounts ?? [])) {
    info.ingredientAmounts = form.ingredientAmounts.map((row) => ({
      name: row.name.trim(),
      amountPerServing: row.amountPerServing,
      unit: row.unit.trim(),
      dailyValuePercent: row.dailyValuePercent === '' ? null : row.dailyValuePercent,
    }))
  }
  return info
}

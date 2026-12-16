import {
  mdiBabyFaceOutline,
  mdiBottleTonicPlusOutline,
  mdiBrain,
  mdiDumbbell,
  mdiEyeOutline,
  mdiFileDocumentOutline,
  mdiGenderFemale,
  mdiHandWashOutline,
  mdiHeartPulse,
  mdiHumanMaleFemale,
  mdiLipstick,
  mdiLotionOutline,
  mdiLungs,
  mdiPill,
  mdiShieldCheckOutline,
  mdiStethoscope,
  mdiTagMultipleOutline,
  mdiWaterOutline,
} from '@mdi/js'

const categoryIcons = [
  [/آرایش/, mdiLipstick],
  [/مادر|کودک/, mdiBabyFaceOutline],
  [/تجهیزات|ملزومات پزشکی/, mdiStethoscope],
  [/بهداشتی|بهداشت/, mdiHandWashOutline],
  [/نسخه/, mdiFileDocumentOutline],
  [/بدنسازی|ورزشی/, mdiDumbbell],
  [/مکمل|ویتامین|مواد معدنی/, mdiBottleTonicPlusOutline],
  [/پوست|(^|\s)مو(\s|$)/, mdiLotionOutline],
  [/جنسی/, mdiHumanMaleFemale],
  [/بانوان|زنان/, mdiGenderFemale],
  [/قلب/, mdiHeartPulse],
  [/اعصاب|روان/, mdiBrain],
  [/تنفس/, mdiLungs],
  [/چشم/, mdiEyeOutline],
  [/دیابت/, mdiWaterOutline],
  [/آنتی/, mdiShieldCheckOutline],
  [/دارو|مسکن/, mdiPill],
]

export function categoryIcon(name) {
  const title = String(name ?? '').replaceAll('ي', 'ی').replaceAll('ك', 'ک').replaceAll('‌', ' ')
  return categoryIcons.find(([pattern]) => pattern.test(title))?.[1] ?? mdiTagMultipleOutline
}

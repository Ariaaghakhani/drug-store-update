// Horizontal crop positions in the two Capsule category illustration sheets.
const capsuleArtworkCenters = new Map([
  ['آرایشی', 1974],
  ['بهداشتی', 1638],
  ['تجهیزات پزشکی', 1303],
  ['دارو', 968],
  ['داروهای نسخه ای', 637],
  ['مادر و کودک', 305],
])

const moreArtworkPositions = new Map([
  ['متفرقه', '0.2%'],
  ['محصولات جنسی', '25.2%'],
  ['مراقبت پوست و مو', '50%'],
  ['مکمل بدنسازی', '74.8%'],
  ['مکمل های رژیمی و غذایی', '99.8%'],
])

export function categoryArtwork(name) {
  const title = String(name ?? '').replaceAll('‌', ' ').replaceAll('ي', 'ی').replaceAll('ك', 'ک').trim()
  const center = capsuleArtworkCenters.get(title)
  if (center !== undefined) {
    // Crop inside each illustrated circle so its white surround cannot bleed through.
    const diameter = 306
    const x = (center - diameter / 2) / (2172 - diameter) * 100
    const y = (375 - diameter / 2) / (724 - diameter) * 100
    return {
      backgroundImage: "url('/images/capsule-category-artwork.png')",
      backgroundSize: `${2172 / diameter * 100}% ${724 / diameter * 100}%`,
      backgroundPosition: `${x}% ${y}%`,
    }
  }

  const nextPosition = moreArtworkPositions.get(title)
  if (!nextPosition) return null
  return {
    backgroundImage: "url('/images/capsule-category-artwork-more.png?v=2')",
    backgroundSize: '502.8% 167.6%',
    backgroundPosition: nextPosition + ' 50.5%',
  }
}

// Horizontal crop positions in the two Capsule category illustration sheets.
const capsuleArtworkPositions = new Map([
  ['آرایشی', '98.1%'],
  ['بهداشتی', '80.2%'],
  ['تجهیزات پزشکی', '62.6%'],
  ['دارو', '44.9%'],
  ['داروهای نسخه ای', '27.2%'],
  ['مادر و کودک', '7.7%'],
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
  const firstPosition = capsuleArtworkPositions.get(title)
  if (firstPosition) {
    return {
      backgroundImage: "url('/images/capsule-category-artwork.png')",
      backgroundSize: '666.3% 222.1%',
      backgroundPosition: firstPosition + ' 53%',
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

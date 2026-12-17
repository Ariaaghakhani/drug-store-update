const MAX_FILES_PER_REQUEST = 10
// Leave room for multipart headers below the server's 100 MB request limit.
const MAX_FILE_BYTES_PER_REQUEST = 95 * 1024 * 1024

export function primaryProductImageIndex(images) {
  return images.length ? Math.max(0, images.findIndex((image) => image.isPrimary)) : -1
}

export async function saveProductImages(attachment, goodsId, images, currentPrimaryId) {
  const primary = images[primaryProductImageIndex(images)]
  if (!primary) return

  const batches = []
  let batch = []
  let batchBytes = 0

  for (const image of images) {
    if (!image.file) continue

    if (batch.length && (batch.length === MAX_FILES_PER_REQUEST ||
      batchBytes + image.file.size > MAX_FILE_BYTES_PER_REQUEST)) {
      batches.push(batch)
      batch = []
      batchBytes = 0
    }

    batch.push(image)
    batchBytes += image.file.size
  }

  if (batch.length) batches.push(batch)

  let primaryId = primary.id
  for (const pending of batches) {
    const data = new FormData()
    pending.forEach(({ file }) => data.append('files', file))
    data.append('referenceType', 'Goods')
    data.append('referenceId', goodsId)
    const response = await attachment.uploadMultiple({ data })

    const primaryIndex = pending.indexOf(primary)
    if (primaryIndex >= 0) primaryId = response.data.data?.[primaryIndex]?.id
  }

  if (!primaryId) throw new Error('Missing primary product image attachment')
  if (primaryId !== currentPrimaryId) await attachment.setPrimary({ data: { id: primaryId } })
}

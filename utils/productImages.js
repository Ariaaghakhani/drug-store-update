export function primaryProductImageIndex(images) {
  return images.length ? Math.max(0, images.findIndex((image) => image.isPrimary)) : -1
}

export async function saveProductImages(attachment, goodsId, images, currentPrimaryId) {
  const primary = images[primaryProductImageIndex(images)]
  if (!primary) return

  const pending = images.filter((image) => image.file)
  let primaryId = primary.id
  if (pending.length) {
    const data = new FormData()
    pending.forEach(({ file }) => data.append('files', file))
    data.append('referenceType', 'Goods')
    data.append('referenceId', goodsId)
    const response = await attachment.uploadMultiple({ data })

    // The batch endpoint returns attachments in the same order as the submitted files.
    if (primary.file) primaryId = response.data.data?.[pending.indexOf(primary)]?.id
  }

  if (!primaryId) throw new Error('Missing primary product image attachment')
  if (primaryId !== currentPrimaryId) await attachment.setPrimary({ data: { id: primaryId } })
}

import { maxPublicationLogoLength, type Publication } from '../data/publication-content'

export const logoFileTypes = ['image/png', 'image/jpeg', 'image/webp', 'image/svg+xml']

export async function preparePublicationLogo(file: File): Promise<Pick<Publication, 'logoSrc' | 'logoShape'>> {
  if (!logoFileTypes.includes(file.type)) throw new Error('Выберите логотип в формате PNG, JPG, WebP или SVG.')
  if (file.size > 5_000_000) throw new Error('Выберите файл размером до 5 МБ.')

  const url = URL.createObjectURL(file)
  try {
    const image = new Image()
    image.src = url
    try {
      await image.decode()
    } catch {
      throw new Error('Не удалось открыть изображение. Проверьте файл и попробуйте снова.')
    }

    const { naturalWidth, naturalHeight } = image
    const canvas = document.createElement('canvas')
    const context = canvas.getContext('2d')
    if (!context || !naturalWidth || !naturalHeight) throw new Error('Не удалось обработать изображение.')

    // Keep uploaded logos small enough to save with the rest of the draft in one commit.
    for (const limit of [512, 384, 256, 128]) {
      const scale = Math.min(1, limit / Math.max(naturalWidth, naturalHeight))
      canvas.width = Math.max(1, Math.round(naturalWidth * scale))
      canvas.height = Math.max(1, Math.round(naturalHeight * scale))
      context.drawImage(image, 0, 0, canvas.width, canvas.height)
      const logoSrc = canvas.toDataURL('image/webp', 0.88)

      if (logoSrc !== 'data:,' && logoSrc.length <= maxPublicationLogoLength) {
        return { logoSrc, logoShape: naturalWidth / naturalHeight >= 1.8 ? 'wordmark' : 'mark' }
      }
    }

    throw new Error('Не удалось уменьшить логотип. Попробуйте выбрать другой файл.')
  } finally {
    URL.revokeObjectURL(url)
  }
}

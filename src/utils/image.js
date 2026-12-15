// Zmenšenie a kompresia obrázka pred uložením.

export function compressImage(file, maxSize = 800, quality = 0.7) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()

    reader.onload = () => {
      const img = new Image()

      img.onload = () => {
        // zachováme pomer strán
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height))
        const canvas = document.createElement('canvas')
        canvas.width = Math.round(img.width * scale)
        canvas.height = Math.round(img.height * scale)

        const ctx = canvas.getContext('2d')
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)

        resolve(canvas.toDataURL('image/jpeg', quality))
      }

      img.onerror = () => reject(new Error('Súbor nie je platný obrázok.'))
      img.src = reader.result
    }

    reader.onerror = () => reject(new Error('Súbor sa nepodarilo načítať.'))
    reader.readAsDataURL(file)
  })
}

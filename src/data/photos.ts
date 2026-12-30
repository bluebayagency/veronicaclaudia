import manifest from './photos.json'

export interface Photo {
  id: string
  title: string
  category: string
  /** Shown with a white print border in the gallery layout. */
  framed: boolean
  alt: string
  width: number
  height: number
  /** Tiny blurred preview, shown while the photo loads. */
  placeholder: string
  sources: { src: string; width: number }[]
}

export const photos: Photo[] = manifest

export const categories = [...new Set(photos.map((photo) => photo.category))]

const url = (src: string) => import.meta.env.BASE_URL + src

export const srcSet = (photo: Photo) =>
  photo.sources.map(({ src, width }) => `${url(src)} ${width}w`).join(', ')

export const fallbackSrc = (photo: Photo) => url(photo.sources[0]?.src ?? '')

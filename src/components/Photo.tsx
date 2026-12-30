import { fallbackSrc, srcSet, type Photo as PhotoData } from '../data/photos'

interface Props {
  photo: PhotoData
  sizes: string
  eager?: boolean
  className?: string
}

export function Photo({ photo, sizes, eager = false, className }: Props) {
  return (
    <img
      // `sizes` and `loading` come before `srcSet` so the browser never fetches the wrong file.
      sizes={sizes}
      loading={eager ? 'eager' : 'lazy'}
      decoding="async"
      srcSet={srcSet(photo)}
      src={fallbackSrc(photo)}
      width={photo.width}
      height={photo.height}
      alt={photo.alt}
      className={className}
      style={{ backgroundImage: `url(${photo.placeholder})`, backgroundSize: 'cover' }}
    />
  )
}

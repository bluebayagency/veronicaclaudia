import type { CSSProperties } from 'react'
import type { Photo as PhotoData } from '../data/photos'
import { Photo } from './Photo'

interface Props {
  photos: PhotoData[]
  onOpen: (index: number) => void
}

/**
 * Every print has the same height and a fixed gap, and rows wrap and center on their own.
 * Three portraits fill a row; a landscape takes the room of two. Sizes are in index.css.
 */
export function GalleryWall({ photos, onOpen }: Props) {
  return (
    <ul className="gallery-wall" aria-label="Photographs">
      {photos.map((photo, index) => {
        const ratio = photo.width / photo.height
        return (
          <li key={photo.id}>
            <button
              type="button"
              onClick={() => onOpen(index)}
              aria-label={`Open ${photo.title}: ${photo.alt}`}
              className="gallery-print group"
              data-framed={photo.framed || undefined}
              style={{ '--ratio': ratio } as CSSProperties}
            >
              <Photo
                photo={photo}
                eager={index < 6}
                sizes={`(min-width: 640px) ${Math.ceil(20 * ratio)}vw, ${Math.ceil(44 * ratio)}vw`}
              />
              <span
                aria-hidden="true"
                className="absolute top-full left-0 pt-2 text-[15px] whitespace-nowrap text-mute opacity-0 transition-opacity duration-200 group-hover:opacity-100 group-focus-visible:opacity-100"
              >
                {photo.title}
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}

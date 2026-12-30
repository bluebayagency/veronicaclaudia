import { useMemo } from 'react'
import type { Photo as PhotoData } from '../data/photos'
import { useElementWidth } from '../hooks/useElementWidth'
import { columnsFor, layoutMasonry } from '../lib/masonry'
import { Photo } from './Photo'

interface Props {
  photos: PhotoData[]
  onOpen: (index: number) => void
}

export function MasonryGrid({ photos, onOpen }: Props) {
  const [ref, width] = useElementWidth<HTMLUListElement>()
  const columns = columnsFor(width)
  const gap = width < 560 ? 12 : 20
  const { tiles, height } = useMemo(
    () => layoutMasonry(photos, width, columns, gap),
    [photos, width, columns, gap],
  )

  return (
    <ul ref={ref} className="relative" style={{ height }} aria-label="Photographs">
      {width > 0 &&
        photos.map((photo, index) => {
          const tile = tiles[index]!
          return (
            <li
              key={photo.id}
              className="absolute top-0 left-0 transition-transform duration-500 ease-out motion-reduce:transition-none"
              style={{
                width: tile.width,
                height: tile.height,
                transform: `translate(${tile.x}px, ${tile.y}px)`,
              }}
            >
              <button
                type="button"
                onClick={() => onOpen(index)}
                aria-label={`Open ${photo.title}: ${photo.alt}`}
                className="group relative block size-full cursor-zoom-in overflow-hidden"
              >
                <Photo
                  photo={photo}
                  sizes={`${Math.ceil(tile.width)}px`}
                  eager={index < columns * 2}
                  className="size-full object-cover"
                />
                <span
                  aria-hidden="true"
                  className="absolute inset-x-0 bottom-0 bg-linear-to-t from-black/65 to-transparent px-4 pt-12 pb-3.5 text-left text-[15px] font-medium text-white opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-visible:opacity-100"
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

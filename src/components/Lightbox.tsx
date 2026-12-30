import { useEffect, useLayoutEffect, useRef, useState, type KeyboardEvent } from 'react'
import type { Photo as PhotoData } from '../data/photos'
import { Photo } from './Photo'

interface Props {
  photos: PhotoData[]
  startIndex: number
  onClose: () => void
}

const iconButton =
  'grid size-11 cursor-pointer place-items-center text-ink transition-opacity hover:opacity-60 disabled:cursor-default disabled:opacity-25'

function Icon({ path }: { path: string }) {
  return (
    <svg viewBox="0 0 24 24" className="size-6" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
      <path d={path} />
    </svg>
  )
}

/**
 * Full-screen viewer. The native dialog handles focus trapping, Escape and focus return.
 * A native scroll-snap strip handles swiping.
 */
export function Lightbox({ photos, startIndex, onClose }: Props) {
  const dialog = useRef<HTMLDialogElement>(null)
  const strip = useRef<HTMLDivElement>(null)
  const [index, setIndex] = useState(startIndex)
  const photo = photos[index]!

  useLayoutEffect(() => {
    const element = dialog.current
    element?.showModal()
    strip.current?.scrollTo({ left: startIndex * strip.current.clientWidth, behavior: 'instant' })
    document.documentElement.style.overflow = 'hidden'
    return () => {
      document.documentElement.style.overflow = ''
      element?.close()
    }
  }, [startIndex])

  // Rotating a phone changes the slide width, so line the current photo up again.
  const current = useRef(index)
  current.current = index
  useEffect(() => {
    const realign = () =>
      strip.current?.scrollTo({ left: current.current * strip.current.clientWidth, behavior: 'instant' })
    window.addEventListener('resize', realign)
    return () => window.removeEventListener('resize', realign)
  }, [])

  const goTo = (next: number) => {
    if (!strip.current || next < 0 || next >= photos.length) return
    setIndex(next)
    strip.current.scrollTo({ left: next * strip.current.clientWidth, behavior: 'instant' })
  }

  const onKeyDown = (event: KeyboardEvent) => {
    const target = { ArrowLeft: index - 1, ArrowRight: index + 1, Home: 0, End: photos.length - 1 }[event.key]
    if (target === undefined) return
    event.preventDefault()
    goTo(target)
  }

  const onScroll = () => {
    const element = strip.current
    if (element?.clientWidth) setIndex(Math.round(element.scrollLeft / element.clientWidth))
  }

  return (
    <dialog
      ref={dialog}
      // A close event can arrive after the dialog has been reopened (React's development mode
      // runs effects twice), so only treat it as closing when the dialog really is closed.
      onClose={() => {
        if (!dialog.current?.open) onClose()
      }}
      onKeyDown={onKeyDown}
      aria-label="Photo viewer"
      className="m-0 h-dvh max-h-none w-screen max-w-none bg-white text-ink"
    >
      <div className="flex h-full flex-col">
        <div className="flex items-center justify-between py-2 pr-2 pl-4 sm:pr-5 sm:pl-8">
          <p className="tabular-nums text-mute">
            {index + 1} of {photos.length}
          </p>
          <button type="button" onClick={() => dialog.current?.close()} aria-label="Close viewer" className={iconButton}>
            <Icon path="M5 5l14 14M19 5L5 19" />
          </button>
        </div>

        <div
          ref={strip}
          onScroll={onScroll}
          tabIndex={-1}
          className="flex min-h-0 flex-1 snap-x snap-mandatory overflow-x-auto overflow-y-hidden overscroll-contain outline-none [scrollbar-width:none]"
        >
          {photos.map((item, i) => (
            <figure
              key={item.id}
              aria-hidden={i !== index}
              className="grid h-full w-full flex-none snap-center snap-always place-items-center px-4 [container-type:size] sm:px-8"
            >
              {Math.abs(i - index) <= 1 && (
                <Photo
                  photo={item}
                  eager
                  sizes={`min(100vw, calc(85vh * ${(item.width / item.height).toFixed(3)}))`}
                  className="h-auto max-h-[100cqh] w-auto max-w-full"
                />
              )}
            </figure>
          ))}
        </div>

        <div className="flex items-center justify-between gap-4 py-2 pr-2 pl-4 sm:pr-5 sm:pl-8">
          <p aria-live="polite">
            <span className="font-medium">{photo.title}</span>
            <span className="ml-3 text-mute">{photo.category}</span>
          </p>
          <div className="flex">
            <button type="button" onClick={() => goTo(index - 1)} disabled={index === 0} aria-label="Previous photo" className={iconButton}>
              <Icon path="M20 12H4M10 6l-6 6 6 6" />
            </button>
            <button type="button" onClick={() => goTo(index + 1)} disabled={index === photos.length - 1} aria-label="Next photo" className={iconButton}>
              <Icon path="M4 12h16M14 6l6 6-6 6" />
            </button>
          </div>
        </div>
      </div>
    </dialog>
  )
}

import { useState } from 'react'
import { EmailLink } from '../components/EmailLink'
import { GalleryWall } from '../components/GalleryWall'
import { Lightbox } from '../components/Lightbox'
import { photos } from '../data/photos'
import { site } from '../site'

const link = 'inline-flex min-h-11 items-center transition-opacity hover:opacity-60'

export function GalleryLayout() {
  const [openIndex, setOpenIndex] = useState<number | null>(null)

  return (
    <>
      <header className="flex items-center justify-between gap-6 px-4 py-2 sm:px-6 sm:py-3">
        <h1 className="font-medium">{site.logo}</h1>
        <nav aria-label="Main">
          <a href="#contact" className={link}>Contact</a>
        </nav>
      </header>

      <main>
        <section aria-label="Work" className="pt-[clamp(4rem,14vw,16rem)] pb-[clamp(6rem,17vw,20rem)]">
          <GalleryWall photos={photos} onOpen={setOpenIndex} />
        </section>

        <section id="contact" aria-label="About and contact" className="mx-auto max-w-[34rem] px-4 text-center">
          {site.about.map((paragraph) => (
            <p key={paragraph} className="mb-4 text-pretty">{paragraph}</p>
          ))}
          <p className="flex flex-wrap justify-center gap-x-6 pt-2">
            <EmailLink email={site.email} className={`${link} underline underline-offset-4`}>{site.emailLabel}</EmailLink>
            {site.links.map((item) => (
              <a key={item.url} href={item.url} className={link}>{item.label}</a>
            ))}
          </p>
        </section>
      </main>

      <footer className="px-4 pt-[clamp(6rem,14vw,16rem)] pb-6 text-center text-[15px] text-mute">
        © {new Date().getFullYear()} {site.name}
      </footer>

      {openIndex !== null && (
        <Lightbox photos={photos} startIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </>
  )
}

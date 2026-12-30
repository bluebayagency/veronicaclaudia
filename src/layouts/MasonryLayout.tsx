import { useMemo, useState } from 'react'
import { CategoryFilter } from '../components/CategoryFilter'
import { EmailLink } from '../components/EmailLink'
import { Lightbox } from '../components/Lightbox'
import { MasonryGrid } from '../components/MasonryGrid'
import { categories, photos } from '../data/photos'
import { site } from '../site'

const navLink = 'inline-flex min-h-11 items-center px-2.5 text-mute transition-colors hover:text-ink'

export function MasonryLayout() {
  const [category, setCategory] = useState<string | null>(null)
  const [openIndex, setOpenIndex] = useState<number | null>(null)
  const visible = useMemo(
    () => (category ? photos.filter((photo) => photo.category === category) : photos),
    [category],
  )

  return (
    <div className="mx-auto max-w-[1760px] px-4 sm:px-8 lg:px-12">
      <header className="flex flex-wrap items-start justify-between gap-x-8 pt-6 sm:pt-10">
        <h1 className="text-[clamp(2.125rem,5vw,3.25rem)] leading-[1.05] font-medium tracking-[-0.035em]">
          {site.logo}
        </h1>
        <nav aria-label="Main" className="-mx-2.5 flex">
          <a href="#about" className={navLink}>About</a>
          <a href="#contact" className={navLink}>Contact</a>
        </nav>
      </header>

      <main>
        <section aria-label="Work" className="pt-6 sm:pt-10">
          <CategoryFilter categories={categories} selected={category} onSelect={setCategory} />
          <div className="pt-4">
            <MasonryGrid photos={visible} onOpen={setOpenIndex} />
          </div>
        </section>

        <section
          id="about"
          className="grid scroll-mt-8 gap-x-12 gap-y-6 pt-24 sm:pt-36 md:grid-cols-[1fr_2fr]"
        >
          <h2 className="text-mute">About</h2>
          <div className="max-w-[46rem] space-y-6">
            {site.about.map((paragraph, i) => (
              <p
                key={paragraph}
                className={i === 0 ? 'text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.02em] text-balance' : 'max-w-[60ch] text-[17px] text-mute'}
              >
                {paragraph}
              </p>
            ))}
          </div>
        </section>

        <section
          id="contact"
          className="grid scroll-mt-8 gap-x-12 gap-y-6 pt-20 pb-24 sm:pt-28 sm:pb-36 md:grid-cols-[1fr_2fr]"
        >
          <h2 className="text-mute">Contact</h2>
          <div>
            <EmailLink
              email={site.email}
              className="text-[clamp(1.5rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.02em] break-words underline decoration-1 underline-offset-[0.2em] transition-opacity hover:opacity-60"
            >
              {site.emailLabel}
            </EmailLink>
            {site.links.length > 0 && (
              <ul className="-mx-2.5 mt-6 flex flex-wrap">
                {site.links.map((link) => (
                  <li key={link.url}>
                    <a href={link.url} className={navLink}>{link.label}</a>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </section>
      </main>

      <footer className="border-t border-line py-6 text-[15px] text-mute">
        © {new Date().getFullYear()} {site.name}
      </footer>

      {openIndex !== null && (
        <Lightbox photos={visible} startIndex={openIndex} onClose={() => setOpenIndex(null)} />
      )}
    </div>
  )
}

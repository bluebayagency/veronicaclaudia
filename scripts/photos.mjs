// Turns photos/<Category>/<NN Title>.jpg into responsive WebP files and a typed manifest.
// Order comes from the number, the title from the file name, the category from the folder.
// A name ending in "(framed)" gets a white print border in the gallery layout; "(bw)" makes it black and white.
import { mkdir, readFile, readdir, rm, stat, writeFile } from 'node:fs/promises'
import path from 'node:path'
import sharp from 'sharp'

const SOURCE = 'photos'
const OUTPUT = 'public/photos'
const MANIFEST = 'src/data/photos.json'
const WIDTHS = [480, 960, 1920]
const IMAGE = /\.(jpe?g|png|webp|tiff?|avif)$/i

const slugify = (text) =>
  text.normalize('NFKD').replace(/[\u0300-\u036f]/g, '').toLowerCase()
    .replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')

const exists = (file) => stat(file).then(() => true, () => false)

const descriptions = JSON.parse(
  await readFile(path.join(SOURCE, 'descriptions.json'), 'utf8').catch(() => '{}'),
)

const files = []
for (const folder of await readdir(SOURCE, { withFileTypes: true }).catch(() => [])) {
  if (!folder.isDirectory()) continue
  for (const name of await readdir(path.join(SOURCE, folder.name))) {
    if (IMAGE.test(name)) files.push({ category: folder.name, name })
  }
}

// The originals are kept out of git, so a hosting service that builds from the repository has none.
// It then uses the committed web copies and manifest as they are, instead of wiping them.
if (files.length === 0) {
  console.log(`No originals in ${SOURCE}/: keeping the existing web copies in ${OUTPUT}/`)
  process.exit(0)
}

const orderOf = (name) => Number(/^\d+/.exec(name)?.[0] ?? Infinity)
files.sort((a, b) => {
  const [x, y] = [orderOf(a.name), orderOf(b.name)]
  return x === y ? a.name.localeCompare(b.name) : x - y
})

await mkdir(OUTPUT, { recursive: true })
await mkdir(path.dirname(MANIFEST), { recursive: true })

const keep = new Set()
const photos = []

for (const { category, name } of files) {
  const file = path.join(SOURCE, category, name)
  const base = path.parse(name).name
  // Markers at the end of the name, in any order: "(framed)" and "(bw)".
  const markers = /(?:\s*\((?:framed|bw)\))+\s*$/i.exec(base)?.[0] ?? ''
  const framed = /\(framed\)/i.test(markers)
  const blackAndWhite = /\(bw\)/i.test(markers)
  const title =
    base.slice(0, base.length - markers.length).replace(/^\d+[\s._-]*/, '').replace(/_/g, ' ') || category
  const { mtimeMs } = await stat(file)
  const id = `${slugify(category)}-${slugify(base)}`
  const version = Math.round(mtimeMs).toString(36)

  // autoOrient applies the camera's rotation flag before anything is measured.
  // "(bw)" converts the site's copies to black and white; the original file is not changed.
  const image = sharp(file).autoOrient()
  if (blackAndWhite) image.grayscale()
  const { data, info } = await image.toBuffer({ resolveWithObject: true })
  const widths = [...new Set(WIDTHS.map((w) => Math.min(w, info.width)))]

  const sources = []
  for (const width of widths) {
    const out = `${id}-${version}-${width}.webp`
    keep.add(out)
    if (!(await exists(path.join(OUTPUT, out)))) {
      await sharp(data).resize({ width }).webp({ quality: 80 }).toFile(path.join(OUTPUT, out))
    }
    sources.push({ src: `photos/${out}`, width })
  }

  const blur = await sharp(data).resize({ width: 16 }).webp({ quality: 40 }).toBuffer()

  photos.push({
    id,
    title,
    category,
    framed,
    alt: descriptions[`${category}/${name}`] ?? `${title}, ${category.toLowerCase()} photograph`,
    width: info.width,
    height: info.height,
    placeholder: `data:image/webp;base64,${blur.toString('base64')}`,
    sources,
  })
}

const ids = new Set(photos.map((p) => p.id))
if (ids.size !== photos.length) {
  throw new Error('Two photos in the same category share a name. Rename one of them.')
}

for (const stale of await readdir(OUTPUT)) {
  if (!keep.has(stale)) await rm(path.join(OUTPUT, stale))
}

await writeFile(MANIFEST, `${JSON.stringify(photos, null, 2)}\n`)
console.log(`${photos.length} photos ready`)

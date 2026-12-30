import { GalleryLayout } from './layouts/GalleryLayout'
import { MasonryLayout } from './layouts/MasonryLayout'
import { site } from './site'

export function App() {
  return site.layout === 'gallery' ? <GalleryLayout /> : <MasonryLayout />
}

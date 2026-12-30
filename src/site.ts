export type Layout = 'masonry' | 'gallery'

/** Everything a photographer would want to change lives here. */
export const site = {
  /**
   * 'masonry': full-width grid with category filters.
   * 'gallery': small prints of equal height, centered in rows with wide white space.
   */
  layout: (import.meta.env.VITE_LAYOUT ?? 'gallery') as Layout,
  name: 'Veronica Claudia',
  /** Shown at the top of the page. */
  logo: 'VERONICA CLAUDIA PHOTOGRAPHY',
  about: [
    'Veronica Claudia is a Los Angeles photographer working with natural light, quiet places and simple forms.',
    'The work is about capturing moments in time: a turn, a glance, a shadow about to move. Available light and a mix of textures, from fabric and skin to stone and water, shape every frame.',
  ],
  email: 'veronica.claudia.photography@gmail.com',
  /** The words shown for the email link. */
  emailLabel: 'veronica.claudia.photography@gmail.com',
  /** For example: { label: 'Instagram', url: 'https://instagram.com/yourname' } */
  links: [] as { label: string; url: string }[],
}

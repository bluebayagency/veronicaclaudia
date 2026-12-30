# Veronica Claudia Photography

A one-page photography portfolio: two layouts to choose from and a full-screen viewer.
React, TypeScript, Vite and Tailwind CSS.

## Run it

Needs Node 22.12 or newer.

```sh
npm install
npm run dev      # local site with live reload
npm test         # layout tests
npm run build    # production files in dist/
```

`dist/` is a static site. It works on any static host, including in a subfolder.

## Choose a layout

Set `layout` in `src/site.ts`:

- `masonry`: full-width grid with category filters.
- `gallery` (current): small prints of equal height, centered in rows with wide white space.

To look at one without changing the file, set `VITE_LAYOUT`, for example `VITE_LAYOUT=masonry npm run dev`.

## Add your photos

Put each photo in `photos/<Category>/<number> <Title>.jpg`, for example
`photos/Portraits/03 Ana at the window.jpg`, then restart `npm run dev` or run `npm run photos`.

- The folder becomes the filter, the file name becomes the title and the number sets the order.
- End a file name with `(framed)` to give it a white print border in the gallery layout.
- End a file name with `(bw)` to show it in black and white. Only the site's copies change, not your file. Both can be used together.
- Full-size exports are fine. Smaller WebP versions are created for the site, and originals are never published.
- For screen readers, describe each photo in `photos/descriptions.json`.
- To crop a photo on the site without changing your file, add it to `photos/crops.json` with `left`, `top`, `width` and `height` as fractions of the photo (0.1 = 10%).

`photos/original-filenames.txt` lists the camera file name each photo came from.

## Change the text

Name, logo, introduction, email and social links are in `src/site.ts`.
Page title and search description are in `index.html`.

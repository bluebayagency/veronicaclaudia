export interface Size {
  width: number
  height: number
}

export interface Tile {
  x: number
  y: number
  width: number
  height: number
}

/** Places each item in the shortest column, so reading order stays close to source order. */
export function layoutMasonry(items: Size[], containerWidth: number, columns: number, gap: number) {
  const width = (containerWidth - gap * (columns - 1)) / columns
  const bottoms = new Array<number>(columns).fill(0)

  const tiles = items.map((item): Tile => {
    const y = Math.min(...bottoms)
    const column = bottoms.indexOf(y)
    const height = (width * item.height) / item.width
    bottoms[column] = y + height + gap
    return { x: column * (width + gap), y, width, height }
  })

  return { tiles, height: Math.max(0, Math.max(...bottoms) - gap) }
}

export function columnsFor(containerWidth: number) {
  if (containerWidth < 560) return 1
  if (containerWidth < 960) return 2
  if (containerWidth < 1500) return 3
  return 4
}

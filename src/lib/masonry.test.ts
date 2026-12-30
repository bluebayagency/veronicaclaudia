import { describe, expect, it } from 'vitest'
import { columnsFor, layoutMasonry } from './masonry'

const square = { width: 100, height: 100 }
const tall = { width: 100, height: 200 }

describe('layoutMasonry', () => {
  it('fills the first row from left to right', () => {
    const { tiles } = layoutMasonry([square, square], 210, 2, 10)
    expect(tiles.map((t) => [t.x, t.y, t.width])).toEqual([[0, 0, 100], [110, 0, 100]])
  })

  it('puts the next item under the shortest column', () => {
    const { tiles, height } = layoutMasonry([tall, square, square], 210, 2, 10)
    expect(tiles[2]).toEqual({ x: 110, y: 110, width: 100, height: 100 })
    expect(height).toBe(210)
  })

  it('keeps the aspect ratio of every photo', () => {
    const { tiles } = layoutMasonry([{ width: 3000, height: 2000 }], 600, 1, 10)
    expect(tiles[0]).toMatchObject({ width: 600, height: 400 })
  })

  it('has no height when there is nothing to show', () => {
    expect(layoutMasonry([], 600, 3, 10)).toEqual({ tiles: [], height: 0 })
  })
})

describe('columnsFor', () => {
  it.each([[343, 1], [720, 2], [1200, 3], [1800, 4]])('%ipx wide gives %i columns', (width, columns) => {
    expect(columnsFor(width)).toBe(columns)
  })
})

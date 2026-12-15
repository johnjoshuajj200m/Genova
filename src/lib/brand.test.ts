import { describe, expect, it } from 'vitest'
import { brand } from './brand'

describe('brand', () => {
  it('exposes the approved colour palette', () => {
    expect(brand.colors).toEqual({
      forest: '#253D35',
      ivory: '#F7F3EB',
      terracotta: '#B65E50',
      charcoal: '#292725',
      sand: '#E6DDD0',
    })
  })

  it('exposes the product identity and transparent logo assets', () => {
    expect(brand.name).toBe('GENOVA')
    expect(brand.tagline).toBe('African Queer Stories & Community')
    expect(brand.logoSrc).toBe('/brand/genova-logo.png')
    expect(brand.markSrc).toBe('/brand/genova-mark.png')
  })
})

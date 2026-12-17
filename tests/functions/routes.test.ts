import { describe, expect, it } from 'vitest'
import routes from '../../public/_routes.json'

describe('public/_routes.json', () => {
  it('invokes the Function for /api/* only, so static assets never do', () => {
    expect(routes.version).toBe(1)
    expect(routes.include).toEqual(['/api/*'])
    expect(routes.exclude).toEqual([])
  })
})

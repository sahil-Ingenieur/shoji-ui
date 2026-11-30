import { themes, themeNames } from './index'

describe('tokens', () => {
  it('ships washi and sumi', () => {
    expect(themeNames).toEqual(['washi', 'sumi'])
  })
  it('keeps both themes on the same token keys', () => {
    expect(Object.keys(themes.sumi)).toEqual(Object.keys(themes.washi))
  })
})

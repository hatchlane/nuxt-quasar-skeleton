import { describe, expect, it } from 'vitest'
import en from '../i18n/locales/en-US.json'
import zh from '../i18n/locales/zh-TW.json'

function flattenMessages(messages: Record<string, unknown>, prefix = ''): Record<string, string> {
  return Object.entries(messages).reduce<Record<string, string>>((result, [key, value]) => {
    const path = prefix ? `${prefix}.${key}` : key
    if (typeof value === 'string') {
      result[path] = value
    } else if (value && typeof value === 'object' && !Array.isArray(value)) {
      Object.assign(result, flattenMessages(value as Record<string, unknown>, path))
    } else {
      throw new TypeError(`Invalid translation value at ${path}`)
    }
    return result
  }, {})
}

describe('locale files', () => {
  it('have the same translation keys in every language', () => {
    expect(Object.keys(flattenMessages(zh)).sort()).toEqual(Object.keys(flattenMessages(en)).sort())
  })

  it.each([
    ['zh-TW', zh],
    ['en-US', en]
  ])('%s contains no empty translations', (_locale, messages) => {
    for (const value of Object.values(flattenMessages(messages))) {
      expect(value.trim()).not.toBe('')
    }
  })
})

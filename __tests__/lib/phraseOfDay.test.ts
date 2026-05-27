import { describe, it, expect } from 'vitest'
import { getPhraseOfDay } from '@/lib/phraseOfDay'
import type { Phrase } from '@/types'

const phrases: Phrase[] = [
  { id: 'sk-001', german: 'Guten Morgen', pronunciation: 'GOO-ten MOR-gen', english: 'Good morning', category: 'greetings' },
  { id: 'sk-002', german: 'Danke', pronunciation: 'DANK-eh', english: 'Thank you', category: 'polite' },
  { id: 'sk-003', german: 'Bitte', pronunciation: 'BIT-eh', english: 'Please', category: 'polite' },
]

describe('getPhraseOfDay', () => {
  it('returns a phrase from the array', () => {
    expect(phrases).toContain(getPhraseOfDay(phrases))
  })
  it('returns same phrase for same date', () => {
    const d = new Date('2026-01-15')
    expect(getPhraseOfDay(phrases, d)).toBe(getPhraseOfDay(phrases, d))
  })
  it('throws for empty array', () => {
    expect(() => getPhraseOfDay([])).toThrow()
  })
})

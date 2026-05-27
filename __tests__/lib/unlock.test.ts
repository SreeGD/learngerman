import { describe, it, expect } from 'vitest'
import { isModuleUnlocked } from '@/lib/unlock'
import { defaultProgress, markPhraseGotIt, markLessonComplete } from '@/lib/progress'

const lessonCounts: Record<string, number> = {
  '01-first-contact': 3, '02-pain-and-body': 3, '03-anamnese': 3,
  '04-medications': 3, '05-examination': 3, '06-diagnosis': 3,
}

describe('01-first-contact unlock', () => {
  it('locked when survival kit below 50%', () => {
    let p = defaultProgress()
    for (let i = 1; i <= 24; i++) p = markPhraseGotIt(p, `sk-${String(i).padStart(3, '0')}`)
    expect(isModuleUnlocked('01-first-contact', p, lessonCounts)).toBe(false)
  })
  it('unlocked when survival kit at 50%', () => {
    let p = defaultProgress()
    for (let i = 1; i <= 25; i++) p = markPhraseGotIt(p, `sk-${String(i).padStart(3, '0')}`)
    expect(isModuleUnlocked('01-first-contact', p, lessonCounts)).toBe(true)
  })
})

describe('02-pain-and-body unlock', () => {
  it('locked when 01-first-contact below 60%', () => {
    let p = defaultProgress()
    p = markLessonComplete(p, '01-first-contact', 'fc-001')
    expect(isModuleUnlocked('02-pain-and-body', p, lessonCounts)).toBe(false)
  })
  it('unlocked when 01-first-contact at 67%', () => {
    let p = defaultProgress()
    p = markLessonComplete(p, '01-first-contact', 'fc-001')
    p = markLessonComplete(p, '01-first-contact', 'fc-002')
    expect(isModuleUnlocked('02-pain-and-body', p, lessonCounts)).toBe(true)
  })
})

describe('unknown slug', () => {
  it('returns false', () => {
    expect(isModuleUnlocked('99-unknown', defaultProgress(), lessonCounts)).toBe(false)
  })
})

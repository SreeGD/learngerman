import type { AppProgress } from '@/types'
import { getSurvivalKitPercent, getModulePercent } from './progress'

export const MODULE_SLUGS = [
  '01-first-contact',
  '02-pain-and-body',
  '03-anamnese',
  '04-medications',
  '05-examination',
  '06-diagnosis',
] as const

export const SURVIVAL_KIT_UNLOCK_THRESHOLD = 50
export const MODULE_UNLOCK_THRESHOLD = 60
export const TOTAL_SURVIVAL_KIT_PHRASES = 50

export function isModuleUnlocked(
  slug: string,
  progress: AppProgress,
  moduleLessonCounts: Record<string, number>,
): boolean {
  const index = MODULE_SLUGS.indexOf(slug as (typeof MODULE_SLUGS)[number])
  if (index === -1) return false

  if (index === 0) {
    return (
      getSurvivalKitPercent(progress, TOTAL_SURVIVAL_KIT_PHRASES) >= SURVIVAL_KIT_UNLOCK_THRESHOLD
    )
  }

  const prevSlug = MODULE_SLUGS[index - 1]
  const prevLessonCount = moduleLessonCounts[prevSlug] ?? 0
  return getModulePercent(progress, prevSlug, prevLessonCount) >= MODULE_UNLOCK_THRESHOLD
}

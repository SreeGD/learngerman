import { notFound } from 'next/navigation'
import LessonPlayer from '@/components/lesson/LessonPlayer'
import firstContactData from '@/data/modules/01-first-contact.json'
import painBodyData from '@/data/modules/02-pain-and-body.json'
import anamneseData from '@/data/modules/03-anamnese.json'
import medicationsData from '@/data/modules/04-medications.json'
import examinationData from '@/data/modules/05-examination.json'
import diagnosisData from '@/data/modules/06-diagnosis.json'
import type { Module } from '@/types'

const moduleMap: Record<string, unknown> = {
  '01-first-contact': firstContactData,
  '02-pain-and-body': painBodyData,
  '03-anamnese': anamneseData,
  '04-medications': medicationsData,
  '05-examination': examinationData,
  '06-diagnosis': diagnosisData,
}

export function generateStaticParams() {
  return Object.entries(moduleMap).flatMap(([slug, data]) =>
    (data as unknown as Module).lessons.map((lesson) => ({ slug, lessonId: lesson.id })),
  )
}

export default async function LessonPage({
  params,
}: {
  params: Promise<{ slug: string; lessonId: string }>
}) {
  const { slug, lessonId } = await params
  const data = moduleMap[slug]
  if (!data) notFound()
  const module = data as unknown as Module
  const lesson = module.lessons.find((l) => l.id === lessonId)
  if (!lesson) notFound()
  return <LessonPlayer lesson={lesson} moduleSlug={slug} />
}

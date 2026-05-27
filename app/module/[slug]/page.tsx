import { notFound } from 'next/navigation'
import ModuleOverviewClient from './ModuleOverviewClient'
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
  return Object.keys(moduleMap).map((slug) => ({ slug }))
}

export default async function ModulePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const data = moduleMap[slug]
  if (!data) notFound()
  return <ModuleOverviewClient module={data as unknown as Module} />
}

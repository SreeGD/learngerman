import HomeClient from './HomeClient'
import { getPhraseOfDay } from '@/lib/phraseOfDay'
import survivalKitData from '@/data/survival-kit.json'
import firstContactData from '@/data/modules/01-first-contact.json'
import painBodyData from '@/data/modules/02-pain-and-body.json'
import anamneseData from '@/data/modules/03-anamnese.json'
import medicationsData from '@/data/modules/04-medications.json'
import examinationData from '@/data/modules/05-examination.json'
import diagnosisData from '@/data/modules/06-diagnosis.json'
import type { Module, Phrase } from '@/types'

const modules = [
  firstContactData,
  painBodyData,
  anamneseData,
  medicationsData,
  examinationData,
  diagnosisData,
] as unknown as Module[]

const phrases = survivalKitData.phrases as Phrase[]

export default function HomePage() {
  return <HomeClient modules={modules} phrases={phrases} phraseOfDay={getPhraseOfDay(phrases)} />
}

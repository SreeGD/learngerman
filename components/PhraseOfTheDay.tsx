import type { Phrase } from '@/types'

interface PhraseOfTheDayProps {
  phrase: Phrase
}

export default function PhraseOfTheDay({ phrase }: PhraseOfTheDayProps) {
  return (
    <div className="bg-white rounded-xl p-4 border-l-4 border-[#1E40AF] shadow-sm">
      <div className="text-xs font-bold text-[#1E40AF] uppercase tracking-widest mb-2">
        ☀️ Phrase of the Day
      </div>
      <p className="font-bold text-[#1E293B] text-xl">{phrase.german}</p>
      <p className="text-sm text-gray-500 italic mt-0.5">{phrase.pronunciation}</p>
      <p className="text-sm text-gray-700 mt-1 font-medium">{phrase.english}</p>
      {phrase.tip && (
        <p className="text-xs text-blue-600 mt-2 bg-blue-50 rounded px-2 py-1">💡 {phrase.tip}</p>
      )}
    </div>
  )
}

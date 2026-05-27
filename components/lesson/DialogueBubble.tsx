import type { DialogueStep } from '@/types'

interface DialogueBubbleProps {
  step: DialogueStep
  isDoctor?: boolean
}

export default function DialogueBubble({ step, isDoctor = false }: DialogueBubbleProps) {
  if (isDoctor) {
    return (
      <div className="flex items-end gap-2 flex-row-reverse">
        <span className="text-2xl flex-shrink-0">{step.speakerEmoji}</span>
        <div className="bg-[#1E40AF] text-white rounded-2xl rounded-br-sm px-4 py-3 max-w-[75%]">
          <p className="font-semibold">{step.german}</p>
          <p className="text-xs opacity-80 mt-0.5 italic">{step.pronunciation}</p>
          <p className="text-xs opacity-90 mt-1">{step.english}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="flex items-end gap-2">
      <span className="text-2xl flex-shrink-0">{step.speakerEmoji}</span>
      <div className="bg-white border border-blue-200 rounded-2xl rounded-bl-sm px-4 py-3 max-w-[75%] shadow-sm">
        <p className="font-semibold text-[#1E293B]">{step.german}</p>
        <p className="text-xs text-gray-400 italic mt-0.5">{step.pronunciation}</p>
        <div className="bg-blue-50 rounded-lg px-3 py-1.5 mt-2">
          <p className="text-xs text-blue-800">
            <span className="font-semibold">💬 {step.speaker} says:</span> {step.english}
          </p>
        </div>
      </div>
    </div>
  )
}

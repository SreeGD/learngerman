interface SceneSetterProps {
  scene: string
}

export default function SceneSetter({ scene }: SceneSetterProps) {
  return (
    <div className="bg-blue-50 border-b border-blue-200 px-4 py-3">
      <div className="text-xs font-bold text-[#1E40AF] uppercase tracking-widest mb-1">
        🏥 The Scene
      </div>
      <p className="text-sm text-[#1E293B]">{scene}</p>
    </div>
  )
}

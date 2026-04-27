import type { ModuleKey, NavModule } from '../../types'
import { ChevronRight } from 'lucide-react'

interface ModuleCardProps {
  module: NavModule
  metric: string
  status: string
  onSelect: (module: ModuleKey) => void
}

export default function ModuleCard({ module, metric, status, onSelect }: ModuleCardProps) {
  const Icon = module.icon

  return (
    <button
      type="button"
      onClick={() => onSelect(module.key)}
      className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.048] p-3 text-left shadow-[0_18px_52px_rgba(0,0,0,0.24)] transition hover:-translate-y-0.5 hover:border-brass-300/35 hover:bg-white/[0.075]"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/14 to-transparent" />
      <div className="flex items-start justify-between gap-3">
        <span
          className="grid h-9 w-9 place-items-center rounded-md border"
          style={{
            color: module.accent,
            borderColor: `${module.accent}45`,
            backgroundColor: `${module.accent}14`,
          }}
        >
          <Icon size={19} strokeWidth={1.9} />
        </span>
        <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-black/28 text-stone-500 transition group-hover:border-brass-300/30 group-hover:text-brass-300">
          <ChevronRight size={14} />
        </span>
      </div>
      <h3 className="mt-3 text-sm font-semibold leading-4 text-stone-50">{module.label}</h3>
      <p className="mt-1 line-clamp-2 text-xs leading-5 text-stone-400">{module.description}</p>
      <div className="mt-3 flex items-end justify-between gap-3">
        <span className="text-sm font-semibold text-stone-50">{metric}</span>
        <span className="text-right text-[11px] leading-4 text-brass-300">{status}</span>
      </div>
    </button>
  )
}

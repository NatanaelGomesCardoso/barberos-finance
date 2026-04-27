import { AlertTriangle, CheckCircle2, Lightbulb } from 'lucide-react'

interface InsightCardProps {
  title: string
  text: string
  tone?: 'warning' | 'success' | 'neutral'
}

export default function InsightCard({ title, text, tone = 'neutral' }: InsightCardProps) {
  const Icon = tone === 'warning' ? AlertTriangle : tone === 'success' ? CheckCircle2 : Lightbulb
  const toneClass =
    tone === 'warning'
      ? 'border-ember-400/25 bg-ember-400/10 text-ember-400'
      : tone === 'success'
        ? 'border-mint-300/25 bg-mint-300/10 text-mint-300'
        : 'border-brass-300/25 bg-brass-300/10 text-brass-300'

  return (
    <article className="rounded-lg border border-white/10 bg-obsidian-900/76 p-3.5 shadow-[inset_0_1px_0_rgba(255,255,255,0.04)]">
      <div className="flex items-start gap-3">
        <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-md border ${toneClass}`}>
          <Icon size={18} />
        </span>
        <div>
          <h3 className="text-sm font-semibold text-stone-50">{title}</h3>
          <p className="mt-1 text-xs leading-5 text-stone-400 sm:text-sm">{text}</p>
        </div>
      </div>
    </article>
  )
}

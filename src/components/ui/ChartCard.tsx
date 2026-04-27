import type { ReactNode } from 'react'
import dataOverlay from '../../assets/premium/barberos-data-overlay-background.webp'

interface ChartCardProps {
  title: string
  description: string
  children: ReactNode
  action?: ReactNode
}

export default function ChartCard({ title, description, children, action }: ChartCardProps) {
  return (
    <section className="relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.07),rgba(255,255,255,0.026))] p-4 shadow-[0_24px_78px_rgba(0,0,0,0.3)]">
      <img
        src={dataOverlay}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.08] mix-blend-screen"
      />
      <span className="pointer-events-none absolute inset-0 bg-gradient-to-br from-obsidian-900/68 via-transparent to-black/30" />
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-300/25 to-transparent" />
      <div className="relative mb-3 flex items-start justify-between gap-4">
        <div className="min-w-0">
          <h2 className="text-base font-semibold text-stone-50">{title}</h2>
          <p className="mt-1 text-xs leading-5 text-stone-400 sm:text-sm">{description}</p>
        </div>
        <div className="shrink-0">{action}</div>
      </div>
      <div className="relative min-h-[220px]">{children}</div>
    </section>
  )
}

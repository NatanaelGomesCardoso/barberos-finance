import { ArrowDownRight, ArrowUpRight, Minus } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { motion, useReducedMotion } from 'framer-motion'
import type { Trend } from '../../types'

interface KpiCardProps {
  title: string
  value: string
  detail: string
  trend: Trend
  icon: LucideIcon
  tone?: 'gold' | 'green' | 'red' | 'blue'
  delta?: string
}

const toneMap = {
  gold: 'border-brass-300/24 bg-brass-300/10 text-brass-300',
  green: 'border-mint-300/24 bg-mint-300/10 text-mint-300',
  red: 'border-ember-400/24 bg-ember-400/10 text-ember-400',
  blue: 'border-sky-300/24 bg-sky-300/10 text-sky-300',
}

export default function KpiCard({
  title,
  value,
  detail,
  trend,
  icon: Icon,
  tone = 'gold',
  delta,
}: KpiCardProps) {
  const TrendIcon = trend === 'up' ? ArrowUpRight : trend === 'down' ? ArrowDownRight : Minus
  const shouldReduceMotion = useReducedMotion()

  return (
    <motion.article
      initial={shouldReduceMotion ? false : { opacity: 0, y: 8 }}
      animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
      whileHover={shouldReduceMotion ? undefined : { y: -2 }}
      transition={{ duration: 0.22, ease: 'easeOut' }}
      className="group relative overflow-hidden rounded-lg border border-white/10 bg-[linear-gradient(145deg,rgba(255,255,255,0.078),rgba(255,255,255,0.028))] p-3 shadow-[0_22px_70px_rgba(0,0,0,0.28)]"
    >
      <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent" />
      <span className="pointer-events-none absolute -right-10 -top-10 h-24 w-24 rounded-full bg-brass-300/8 blur-2xl transition group-hover:bg-brass-300/12" />

      <div className="relative flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-stone-500">
            {title}
          </p>
          <p className="mt-1.5 text-[1.45rem] font-semibold leading-none text-stone-50 xl:text-[1.55rem]">
            {value}
          </p>
        </div>
        <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border ${toneMap[tone]}`}>
          <Icon size={18} strokeWidth={1.9} />
        </span>
      </div>

      <div className="relative mt-2 flex items-end justify-between gap-2">
        <p className="line-clamp-2 text-xs leading-5 text-stone-500">{detail}</p>
        <span className={`inline-flex shrink-0 items-center gap-1 rounded-md px-2 py-1 text-[10px] ${toneMap[tone]}`}>
          <TrendIcon size={13} />
          {delta ?? (trend === 'stable' ? 'Estável' : trend === 'up' ? 'Subindo' : 'Atenção')}
        </span>
      </div>
    </motion.article>
  )
}

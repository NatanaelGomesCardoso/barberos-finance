import type { Dispatch, SetStateAction } from 'react'
import { CalendarClock, Gift, RotateCcw, UsersRound } from 'lucide-react'
import { weeklyScale } from '../../data/demoData'
import { formatCurrency, formatPercent } from '../../utils/formatters'
import InsightCard from '../../components/ui/InsightCard'
import KpiCard from '../../components/ui/KpiCard'
import type { DemoState } from '../../types'

interface ScheduleBonusModuleProps {
  state: DemoState
  setState: Dispatch<SetStateAction<DemoState>>
  resetDemo: () => void
}

const demandTone: Record<string, string> = {
  'Alta demanda': 'border-mint-300/25 bg-mint-300/10 text-mint-300',
  Regular: 'border-brass-300/25 bg-brass-300/10 text-brass-300',
  'Baixa demanda': 'border-ember-400/25 bg-ember-400/10 text-ember-400',
}

export default function ScheduleBonusModule({ state, setState, resetDemo }: ScheduleBonusModuleProps) {
  const totalBonus = state.bonusTargets.reduce((sum, target) => sum + target.bonus, 0)
  const reached = state.bonusTargets.filter((target) => target.current >= target.target).length
  const averageProgress =
    state.bonusTargets.reduce((sum, target) => sum + (target.current / target.target) * 100, 0) /
    state.bonusTargets.length

  const updateTarget = (barber: string, field: 'target' | 'current', value: number) => {
    const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0

    setState((current) => ({
      ...current,
      bonusTargets: current.bonusTargets.map((target) => {
        if (target.barber !== barber) {
          return target
        }

        const next = {
          ...target,
          [field]: safeValue,
        }
        const nextBonus = next.current >= next.target ? Math.max(280, Math.round(next.current * 0.067)) : 0

        return {
          ...next,
          bonus: nextBonus,
          presence: next.current >= next.target * 0.72 ? 'Completo' : 'Ajustar',
        }
      }),
    }))
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-3">
        <KpiCard
          title="Bônus previsto"
          value={formatCurrency(totalBonus)}
          detail="Valor estimado para metas atingidas no período."
          trend={totalBonus > 0 ? 'up' : 'stable'}
          icon={Gift}
          tone="gold"
          delta={`${reached} ativos`}
        />
        <KpiCard
          title="Cobertura da escala"
          value="92%"
          detail="Sábado e horários fortes têm equipe reforçada."
          trend="up"
          icon={CalendarClock}
          tone="green"
          delta="Forte"
        />
        <KpiCard
          title="Progresso médio"
          value={formatPercent(averageProgress)}
          detail="Desempenho médio da equipe contra meta."
          trend={averageProgress > 88 ? 'up' : 'stable'}
          icon={UsersRound}
          tone="blue"
          delta="Equipe"
        />
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.1fr_0.9fr]">
        <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-panel">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-stone-50">Escala semanal</h2>
              <p className="mt-1 text-sm text-stone-400">Cobertura por turno para enxergar demanda, folga e oportunidade.</p>
            </div>
            <span className="w-fit rounded-md border border-mint-300/25 bg-mint-300/10 px-3 py-1 text-xs font-medium text-mint-300">
              Sábado reforçado
            </span>
          </div>

          <div className="mt-5 grid gap-3 md:grid-cols-2">
            {weeklyScale.map((day) => {
              const isSaturday = day.day === 'Sab'

              return (
                <article
                  key={day.day}
                  className={`rounded-lg border p-3.5 ${
                    isSaturday
                      ? 'border-brass-300/28 bg-brass-300/10'
                      : 'border-white/10 bg-obsidian-950/55'
                  }`}
                >
                  <div className="mb-4 flex items-center justify-between gap-3">
                    <h3 className="text-lg font-semibold text-brass-300">{day.day}</h3>
                    <span className="rounded-md bg-white/8 px-2 py-1 text-xs text-stone-400">
                      {isSaturday ? 'Pico' : '3 turnos'}
                    </span>
                  </div>
                  <div className="grid gap-2 text-sm">
                    {[
                      ['Manhã', day.morning],
                      ['Tarde', day.afternoon],
                      ['Noite', day.evening],
                    ].map(([shift, team]) => (
                      <div key={shift} className="rounded-md border border-white/8 bg-black/18 px-3 py-2">
                        <div className="flex justify-between gap-3">
                          <span className="text-stone-500">{shift}</span>
                          <span className="text-right text-stone-100">{team}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </article>
              )
            })}
          </div>
        </section>

        <div className="space-y-4">
          <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-panel">
            <div className="flex items-end justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-stone-50">Metas e bônus</h2>
                <p className="mt-1 text-xs text-stone-500">Ajuste produção e meta para simular incentivos.</p>
              </div>
              <button
                type="button"
                onClick={resetDemo}
                className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-obsidian-950/60 px-2.5 py-1 text-xs text-stone-300 transition hover:border-brass-300/35 hover:text-brass-300"
              >
                <RotateCcw size={13} />
                Restaurar
              </button>
            </div>

            <div className="mt-5 space-y-4">
              {state.bonusTargets.map((target) => {
                const progress = Math.min((target.current / target.target) * 100, 140)
                const reachedTarget = target.current >= target.target

                return (
                  <article key={target.barber} className="rounded-lg border border-white/10 bg-obsidian-950/55 p-3.5">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <h3 className="font-semibold text-stone-50">{target.barber}</h3>
                        <span className={`mt-1 inline-block rounded-md border px-2 py-1 text-[11px] ${demandTone[target.shift] ?? demandTone.Regular}`}>
                          {target.presence} · {target.shift}
                        </span>
                      </div>
                      <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${reachedTarget ? 'bg-mint-300/10 text-mint-300' : 'bg-white/8 text-stone-400'}`}>
                        {target.bonus > 0 ? formatCurrency(target.bonus) : 'Sem bônus'}
                      </span>
                    </div>

                    <div className="mt-4 grid gap-2 sm:grid-cols-2">
                      <label className="block">
                        <span className="mb-1 block text-xs text-stone-500">Produção</span>
                        <input
                          type="number"
                          min={0}
                          step={50}
                          value={target.current}
                          onChange={(event) => updateTarget(target.barber, 'current', Number(event.target.value))}
                          className="h-9 w-full rounded-md border border-white/10 bg-black/25 px-2 text-right text-sm text-stone-100 outline-none focus:border-brass-300/60"
                          aria-label={`Produção de ${target.barber}`}
                        />
                      </label>
                      <label className="block">
                        <span className="mb-1 block text-xs text-stone-500">Meta</span>
                        <input
                          type="number"
                          min={1}
                          step={50}
                          value={target.target}
                          onChange={(event) => updateTarget(target.barber, 'target', Number(event.target.value))}
                          className="h-9 w-full rounded-md border border-white/10 bg-black/25 px-2 text-right text-sm text-stone-100 outline-none focus:border-brass-300/60"
                          aria-label={`Meta de ${target.barber}`}
                        />
                      </label>
                    </div>

                    <div className="mt-3">
                      <div className="mb-2 flex justify-between text-xs text-stone-500">
                        <span>{formatCurrency(target.current)} de {formatCurrency(target.target)}</span>
                        <span>{formatPercent(progress)}</span>
                      </div>
                      <div className="h-2 overflow-hidden rounded-md bg-white/8">
                        <div
                          className={`h-full rounded-md ${reachedTarget ? 'bg-mint-300' : 'bg-brass-300'}`}
                          style={{ width: `${Math.min(progress, 100)}%` }}
                        />
                      </div>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>

          <InsightCard
            title="Recomendação operacional"
            text="Mantenha equipe completa no sábado e mova quem está abaixo da meta para horários de maior procura antes de aumentar custo fixo."
            tone="neutral"
          />
        </div>
      </div>
    </div>
  )
}

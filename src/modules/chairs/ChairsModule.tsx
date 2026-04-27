import type { Dispatch, SetStateAction } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { Armchair, CircleDollarSign, RotateCcw, Target } from 'lucide-react'
import ChartCard from '../../components/ui/ChartCard'
import InsightCard from '../../components/ui/InsightCard'
import KpiCard from '../../components/ui/KpiCard'
import type { DemoState } from '../../types'
import { getBreakEvenGap } from '../../utils/demoCalculations'
import { formatCurrency, formatPercent } from '../../utils/formatters'

interface ChairsModuleProps {
  state: DemoState
  setState: Dispatch<SetStateAction<DemoState>>
  resetDemo: () => void
}

const tooltipStyle = {
  backgroundColor: '#0d100f',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8,
  color: '#f4efe5',
}

export default function ChairsModule({ state, setState, resetDemo }: ChairsModuleProps) {
  const ranked = [...state.chairs].sort((a, b) => b.profit - a.profit)
  const risky = state.chairs.filter((chair) => chair.profit < 0)
  const bestChair = ranked[0]
  const averageOccupancy =
    state.chairs.reduce((sum, chair) => sum + chair.occupancy, 0) / state.chairs.length

  const updateChair = (
    id: string,
    field: 'monthlyCost' | 'revenue' | 'occupancy',
    value: number,
  ) => {
    const safeValue =
      field === 'occupancy'
        ? Math.min(100, Math.max(0, value))
        : Number.isFinite(value)
          ? Math.max(0, value)
          : 0

    setState((current) => ({
      ...current,
      chairs: current.chairs.map((chair) => {
        if (chair.id !== id) {
          return chair
        }

        const next = {
          ...chair,
          [field]: safeValue,
        }

        return {
          ...next,
          profit: next.revenue - next.monthlyCost,
        }
      }),
    }))
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-3">
        <KpiCard
          title="Melhor cadeira"
          value={bestChair.id.replace('Cadeira ', '#')}
          detail={`${bestChair.barber} com ${formatCurrency(bestChair.profit)} de lucro.`}
          trend="up"
          icon={Armchair}
          tone="green"
          delta="Destaque"
        />
        <KpiCard
          title="Ocupação média"
          value={formatPercent(averageOccupancy)}
          detail="Média das cadeiras considerando os ajustes locais."
          trend={averageOccupancy >= 72 ? 'up' : 'stable'}
          icon={Target}
          tone="gold"
          delta="Agenda"
        />
        <KpiCard
          title="Abaixo do equilíbrio"
          value={String(risky.length)}
          detail="Cadeiras que precisam de agenda ou revisão de custo."
          trend={risky.length ? 'down' : 'up'}
          icon={CircleDollarSign}
          tone={risky.length ? 'red' : 'green'}
          delta={risky.length ? 'Risco' : 'OK'}
        />
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        {state.chairs.map((chair) => {
          const gap = getBreakEvenGap(chair.revenue, chair.monthlyCost)
          const isRisk = gap < 0

          return (
            <article
              key={chair.id}
              className={`rounded-lg border p-3.5 shadow-panel ${
                isRisk
                  ? 'border-ember-400/30 bg-ember-400/10'
                  : 'border-white/10 bg-white/[0.055]'
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h2 className="truncate text-base font-semibold text-stone-50">{chair.id}</h2>
                  <p className="text-xs text-stone-400">{chair.barber}</p>
                </div>
                <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${isRisk ? 'bg-ember-400/15 text-ember-400' : 'bg-mint-300/10 text-mint-300'}`}>
                  {isRisk ? 'Abaixo' : 'Saudável'}
                </span>
              </div>

              <div className="mt-4 space-y-3">
                <label className="block">
                  <span className="mb-1 flex justify-between text-xs text-stone-500">
                    Receita média
                    <strong className="text-stone-200">{formatCurrency(chair.revenue)}</strong>
                  </span>
                  <input
                    type="range"
                    min={1800}
                    max={12500}
                    step={50}
                    value={chair.revenue}
                    onChange={(event) => updateChair(chair.id, 'revenue', Number(event.target.value))}
                    className="w-full"
                    aria-label={`Receita de ${chair.id}`}
                  />
                </label>

                <label className="block">
                  <span className="mb-1 flex justify-between text-xs text-stone-500">
                    Custo estimado
                    <strong className="text-stone-200">{formatCurrency(chair.monthlyCost)}</strong>
                  </span>
                  <input
                    type="range"
                    min={2200}
                    max={5200}
                    step={25}
                    value={chair.monthlyCost}
                    onChange={(event) => updateChair(chair.id, 'monthlyCost', Number(event.target.value))}
                    className="w-full"
                    aria-label={`Custo de ${chair.id}`}
                  />
                </label>

                <label className="block">
                  <span className="mb-1 flex justify-between text-xs text-stone-500">
                    Ocupação
                    <strong className="text-stone-200">{formatPercent(chair.occupancy)}</strong>
                  </span>
                  <input
                    type="range"
                    min={0}
                    max={100}
                    step={1}
                    value={chair.occupancy}
                    onChange={(event) => updateChair(chair.id, 'occupancy', Number(event.target.value))}
                    className="w-full"
                    aria-label={`Ocupação de ${chair.id}`}
                  />
                </label>
              </div>

              <div className="mt-4 rounded-lg border border-white/10 bg-obsidian-950/50 p-3">
                <p className="text-xs text-stone-500">Resultado da cadeira</p>
                <p className={isRisk ? 'mt-1 text-xl font-semibold text-ember-400' : 'mt-1 text-xl font-semibold text-mint-300'}>
                  {formatCurrency(chair.profit)}
                </p>
              </div>
            </article>
          )
        })}
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.35fr_0.8fr]">
        <ChartCard
          title="Receita contra custo por cadeira"
          description="Comparativo direto entre faturamento, custo e ponto de equilíbrio."
          action={
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-obsidian-950/60 px-2.5 py-1 text-xs text-stone-300 transition hover:border-brass-300/35 hover:text-brass-300"
            >
              <RotateCcw size={13} />
              Restaurar
            </button>
          }
        >
          <ResponsiveContainer width="100%" height={288}>
            <BarChart data={state.chairs} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="id" stroke="#8a8175" tickLine={false} axisLine={false} />
              <YAxis
                stroke="#8a8175"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => `${Number(value) / 1000}k`}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Bar dataKey="revenue" name="Receita" fill="#d9a441" radius={[6, 6, 0, 0]} />
              <Bar dataKey="monthlyCost" name="Custo" fill="#6f747c" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        <div className="space-y-3">
          <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-panel">
            <h2 className="text-base font-semibold text-stone-50">Ranking visual</h2>
            <div className="mt-4 space-y-3">
              {ranked.map((chair, index) => (
                <div key={chair.id} className="rounded-lg border border-white/10 bg-obsidian-950/50 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <span className="text-sm font-medium text-stone-100">
                      {index + 1}. {chair.id}
                    </span>
                    <span className={chair.profit < 0 ? 'text-sm font-semibold text-ember-400' : 'text-sm font-semibold text-mint-300'}>
                      {formatCurrency(chair.profit)}
                    </span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white/8">
                    <div
                      className={chair.profit < 0 ? 'h-full rounded-full bg-ember-400' : 'h-full rounded-full bg-brass-300'}
                      style={{ width: `${Math.min(100, Math.max(8, chair.occupancy))}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </section>

          <InsightCard
            title={risky.length ? `${risky[0].id} em atenção` : 'Cadeiras acima do equilíbrio'}
            text={
              risky.length
                ? `${risky[0].id} está abaixo do ponto de equilíbrio. A prioridade é ocupar horários fortes ou revisar custo alocado.`
                : 'Todas as cadeiras estão cobrindo o custo estimado no cenário atual.'
            }
            tone={risky.length ? 'warning' : 'success'}
          />
        </div>
      </section>
    </div>
  )
}

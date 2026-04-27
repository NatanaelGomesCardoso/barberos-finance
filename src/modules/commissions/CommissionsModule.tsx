import type { Dispatch, SetStateAction } from 'react'
import { Bar, BarChart, CartesianGrid, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts'
import { BadgeDollarSign, Banknote, RotateCcw, Users } from 'lucide-react'
import ChartCard from '../../components/ui/ChartCard'
import InsightCard from '../../components/ui/InsightCard'
import KpiCard from '../../components/ui/KpiCard'
import type { CommissionRecord, DemoState } from '../../types'
import { getCommissionProjection } from '../../utils/demoCalculations'
import { formatCurrency, formatPercent } from '../../utils/formatters'

interface CommissionsModuleProps {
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

export default function CommissionsModule({ state, setState, resetDemo }: CommissionsModuleProps) {
  const totalRevenue = state.commissions.reduce((sum, person) => sum + person.revenue, 0)
  const totalCommission = state.commissions.reduce((sum, person) => sum + person.commission, 0)
  const totalServices = state.commissions.reduce((sum, person) => sum + person.services, 0)
  const averageRate = totalRevenue > 0 ? (totalCommission / totalRevenue) * 100 : 0

  const updateCommission = (
    barber: string,
    field: 'services' | 'revenue' | 'commissionRate',
    value: number,
  ) => {
    const safeValue =
      field === 'commissionRate'
        ? Math.min(70, Math.max(15, value))
        : Number.isFinite(value)
          ? Math.max(0, value)
          : 0

    setState((current) => ({
      ...current,
      commissions: current.commissions.map((person) =>
        person.barber === barber
          ? getCommissionProjection({
              ...person,
              [field]: safeValue,
            } as CommissionRecord)
          : person,
      ),
    }))
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-3">
        <KpiCard
          title="Repasse previsto"
          value={formatCurrency(totalCommission)}
          detail="Valor estimado para separar antes do fechamento."
          trend="stable"
          icon={BadgeDollarSign}
          tone="gold"
          delta={formatPercent(averageRate)}
        />
        <KpiCard
          title="Produção total"
          value={formatCurrency(totalRevenue)}
          detail="Faturamento da equipe dentro da simulação."
          trend="up"
          icon={Banknote}
          tone="green"
          delta="+8,7%"
        />
        <KpiCard
          title="Serviços"
          value={String(totalServices)}
          detail="Volume operacional associado às comissões."
          trend="up"
          icon={Users}
          tone="blue"
          delta="Equipe"
        />
      </section>

      <div className="grid gap-4 xl:grid-cols-[1.2fr_0.88fr]">
        <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-panel">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <h2 className="text-base font-semibold text-stone-50">Comissionamento do mês</h2>
              <p className="mt-1 text-sm text-stone-400">Ajuste produção ou taxa e acompanhe o repasse previsto.</p>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex w-fit items-center gap-1.5 rounded-md border border-white/10 bg-obsidian-950/60 px-2.5 py-1 text-xs text-stone-300 transition hover:border-brass-300/35 hover:text-brass-300"
            >
              <RotateCcw size={13} />
              Restaurar
            </button>
          </div>

          <div className="mt-5 overflow-x-auto">
            <table className="w-full min-w-[760px] border-separate border-spacing-y-2 text-sm">
              <thead className="text-left text-xs text-stone-500">
                <tr>
                  <th className="px-3 font-medium">Barbeiro</th>
                  <th className="px-3 font-medium">Serviços</th>
                  <th className="px-3 font-medium">Produção</th>
                  <th className="px-3 font-medium">Taxa</th>
                  <th className="px-3 font-medium">Repasse</th>
                  <th className="px-3 font-medium">Estado</th>
                </tr>
              </thead>
              <tbody>
                {state.commissions.map((barber) => (
                  <tr key={barber.barber} className="bg-obsidian-950/55">
                    <td className="rounded-l-lg border-y border-l border-white/10 px-3 py-3 font-medium text-stone-100">
                      {barber.barber}
                    </td>
                    <td className="border-y border-white/10 px-3 py-3 text-stone-300">
                      <input
                        type="number"
                        min={0}
                        value={barber.services}
                        onChange={(event) => updateCommission(barber.barber, 'services', Number(event.target.value))}
                        className="h-9 w-20 rounded-md border border-white/10 bg-black/25 px-2 text-right outline-none focus:border-brass-300/60"
                        aria-label={`Serviços de ${barber.barber}`}
                      />
                    </td>
                    <td className="border-y border-white/10 px-3 py-3 text-stone-300">
                      <input
                        type="number"
                        min={0}
                        step={50}
                        value={barber.revenue}
                        onChange={(event) => updateCommission(barber.barber, 'revenue', Number(event.target.value))}
                        className="h-9 w-28 rounded-md border border-white/10 bg-black/25 px-2 text-right outline-none focus:border-brass-300/60"
                        aria-label={`Produção de ${barber.barber}`}
                      />
                    </td>
                    <td className="border-y border-white/10 px-3 py-3 text-stone-300">
                      <div className="flex items-center gap-2">
                        <input
                          type="range"
                          min={15}
                          max={70}
                          step={1}
                          value={barber.commissionRate}
                          onChange={(event) => updateCommission(barber.barber, 'commissionRate', Number(event.target.value))}
                          className="w-24"
                          aria-label={`Taxa de comissão de ${barber.barber}`}
                        />
                        <span className="w-10 text-right">{formatPercent(barber.commissionRate)}</span>
                      </div>
                    </td>
                    <td className="border-y border-white/10 px-3 py-3 font-semibold text-brass-300">{formatCurrency(barber.commission)}</td>
                    <td className="rounded-r-lg border-y border-r border-white/10 px-3 py-3">
                      <span className={`rounded-md px-2.5 py-1 text-xs font-medium ${barber.status === 'A pagar' ? 'bg-mint-300/10 text-mint-300' : 'bg-ember-400/10 text-ember-400'}`}>
                        {barber.status}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <div className="space-y-4">
          <ChartCard title="Produção individual" description="Faturamento e repasse recalculados localmente.">
            <ResponsiveContainer width="100%" height={284}>
              <BarChart data={state.commissions} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
                <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
                <XAxis dataKey="barber" stroke="#8a8175" tickLine={false} axisLine={false} />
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
                <Bar dataKey="revenue" name="Produção" fill="#d9a441" radius={[6, 6, 0, 0]} />
                <Bar dataKey="commission" name="Repasse" fill="#9be7be" radius={[6, 6, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </ChartCard>

          <InsightCard
            title="Repasse previsível"
            text="Quando taxa ou produção muda, o módulo recalcula o valor a separar e destaca quem precisa revisar meta."
            tone="success"
          />
        </div>
      </div>
    </div>
  )
}

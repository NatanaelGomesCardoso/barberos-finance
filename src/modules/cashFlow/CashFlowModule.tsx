import type { Dispatch, SetStateAction } from 'react'
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import { ArrowDownRight, ArrowUpRight, RotateCcw, ShieldCheck } from 'lucide-react'
import ChartCard from '../../components/ui/ChartCard'
import InsightCard from '../../components/ui/InsightCard'
import KpiCard from '../../components/ui/KpiCard'
import type { DemoState } from '../../types'
import { getCashProjection } from '../../utils/demoCalculations'
import { formatCompactCurrency, formatCurrency } from '../../utils/formatters'

interface CashFlowModuleProps {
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

function getCashStatus(projected: number) {
  if (projected < 9000) {
    return { label: 'Risco', tone: 'red' as const, text: 'reduzir compras e proteger repasses' }
  }

  if (projected < 14000) {
    return { label: 'Atenção', tone: 'gold' as const, text: 'monitorar terceira semana e compras' }
  }

  return { label: 'Caixa saudável', tone: 'green' as const, text: 'saldo permite reserva operacional' }
}

export default function CashFlowModule({ state, setState, resetDemo }: CashFlowModuleProps) {
  const projection = getCashProjection(state.dailyCash)
  const totalEntries = state.dailyCash.reduce((sum, point) => sum + point.entries, 0)
  const totalExits = state.dailyCash.reduce((sum, point) => sum + point.exits, 0)
  const projected = projection[projection.length - 1]
  const status = getCashStatus(projected.balance)

  const updateCash = (day: string, field: 'entries' | 'exits', value: number) => {
    const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0

    setState((current) => ({
      ...current,
      dailyCash: current.dailyCash.map((point) =>
        point.day === day
          ? {
              ...point,
              [field]: safeValue,
            }
          : point,
      ),
    }))
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-3">
        <KpiCard
          title="Entradas simuladas"
          value={formatCurrency(totalEntries)}
          detail="Receita operacional acumulada no período."
          trend="up"
          icon={ArrowUpRight}
          tone="green"
          delta="Entrada"
        />
        <KpiCard
          title="Saídas simuladas"
          value={formatCurrency(totalExits)}
          detail="Compras, taxas, repasses e manutenção."
          trend="down"
          icon={ArrowDownRight}
          tone="red"
          delta="Saída"
        />
        <KpiCard
          title="Leitura de caixa"
          value={status.label}
          detail={`Projeção indica ${status.text}.`}
          trend={status.tone === 'red' ? 'down' : status.tone === 'green' ? 'up' : 'stable'}
          icon={ShieldCheck}
          tone={status.tone}
          delta="Projeção"
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.35fr_0.85fr]">
        <ChartCard
          title="Saldo projetado"
          description="Linha de caixa recalculada conforme entradas e saídas mudam."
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
          <ResponsiveContainer width="100%" height={302}>
            <AreaChart data={projection} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="cashProjection" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="5%" stopColor="#9be7be" stopOpacity={0.42} />
                  <stop offset="95%" stopColor="#9be7be" stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="label" stroke="#8a8175" tickLine={false} axisLine={false} />
              <YAxis
                stroke="#8a8175"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Area
                type="monotone"
                dataKey="balance"
                name="Saldo"
                stroke="#9be7be"
                strokeWidth={3}
                fill="url(#cashProjection)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Entradas e saídas" description="Edite os valores por dia para testar o fechamento.">
          <ResponsiveContainer width="100%" height={302}>
            <BarChart data={state.dailyCash} margin={{ top: 10, right: 10, left: 0, bottom: 0 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.08)" vertical={false} />
              <XAxis dataKey="day" stroke="#8a8175" tickLine={false} axisLine={false} />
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
              <Bar dataKey="entries" name="Entradas" fill="#9be7be" radius={[6, 6, 0, 0]} />
              <Bar dataKey="exits" name="Saídas" fill="#ff8d73" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_0.9fr]">
        <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-panel">
          <h2 className="text-base font-semibold text-stone-50">Lançamentos simulados</h2>
          <p className="mt-1 text-sm text-stone-400">Valores ficam salvos localmente no navegador.</p>
          <div className="mt-4 grid gap-3 md:grid-cols-2 xl:grid-cols-3">
            {state.dailyCash.map((point) => (
              <article key={point.day} className="rounded-lg border border-white/10 bg-obsidian-950/55 p-3">
                <h3 className="font-semibold text-brass-300">{point.day}</h3>
                <div className="mt-3 grid gap-2">
                  <label className="block">
                    <span className="mb-1 block text-xs text-stone-500">Entradas</span>
                    <input
                      type="number"
                      min={0}
                      step={20}
                      value={point.entries}
                      onChange={(event) => updateCash(point.day, 'entries', Number(event.target.value))}
                      className="h-9 w-full rounded-md border border-white/10 bg-black/25 px-2 text-right text-sm text-stone-100 outline-none focus:border-brass-300/60"
                      aria-label={`Entradas de ${point.day}`}
                    />
                  </label>
                  <label className="block">
                    <span className="mb-1 block text-xs text-stone-500">Saídas</span>
                    <input
                      type="number"
                      min={0}
                      step={20}
                      value={point.exits}
                      onChange={(event) => updateCash(point.day, 'exits', Number(event.target.value))}
                      className="h-9 w-full rounded-md border border-white/10 bg-black/25 px-2 text-right text-sm text-stone-100 outline-none focus:border-brass-300/60"
                      aria-label={`Saídas de ${point.day}`}
                    />
                  </label>
                </div>
              </article>
            ))}
          </div>
        </section>

        <div className="space-y-3">
          <InsightCard
            title={status.label}
            text={`Com os lançamentos atuais, o fechamento fica em ${formatCurrency(projected.balance)}. Use a simulação para antecipar compra, repasse e reserva.`}
            tone={status.tone === 'red' ? 'warning' : status.tone === 'green' ? 'success' : 'neutral'}
          />
          <InsightCard
            title="Reserva operacional"
            text="A leitura separa caixa disponível de pressão futura. Em produto real, conciliação e fechamento precisam ficar no backend."
            tone="neutral"
          />
        </div>
      </section>
    </div>
  )
}

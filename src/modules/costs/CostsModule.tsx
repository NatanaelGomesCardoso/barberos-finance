import type { Dispatch, SetStateAction } from 'react'
import { Cell, Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts'
import { Banknote, ReceiptText, RotateCcw, TrendingDown } from 'lucide-react'
import ChartCard from '../../components/ui/ChartCard'
import InsightCard from '../../components/ui/InsightCard'
import KpiCard from '../../components/ui/KpiCard'
import type { CostItem, DemoState } from '../../types'
import { formatCurrency, formatPercent } from '../../utils/formatters'

interface CostsModuleProps {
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

const colors = ['#d9a441', '#ff8d73', '#9be7be']

function CostList({
  title,
  items,
  group,
  onChange,
}: {
  title: string
  items: CostItem[]
  group: 'fixo' | 'variavel'
  onChange: (name: string, value: number) => void
}) {
  const total = items.reduce((sum, item) => sum + item.value, 0)

  return (
    <section className="rounded-lg border border-white/10 bg-white/[0.055] p-4 shadow-panel">
      <div className="flex items-end justify-between gap-3">
        <div>
          <h2 className="text-base font-semibold text-stone-50">{title}</h2>
          <p className="mt-1 text-xs text-stone-500">Ajuste os valores e veja o impacto imediato.</p>
        </div>
        <span className="rounded-md border border-white/10 bg-obsidian-950/62 px-2.5 py-1 text-xs text-stone-300">
          {formatCurrency(total)}
        </span>
      </div>

      <div className="mt-4 space-y-3">
        {items.map((item) => {
          const share = total > 0 ? (item.value / total) * 100 : 0

          return (
            <article key={item.name} className="rounded-lg border border-white/10 bg-obsidian-950/48 p-3">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-medium text-stone-100">{item.name}</h3>
                  <p className="mt-1 text-xs text-stone-500">{item.cadence}</p>
                </div>
                <p className="text-right text-sm font-semibold text-brass-300">{formatCurrency(item.value)}</p>
              </div>

              <div className="mt-3 grid gap-2 sm:grid-cols-[1fr_104px]">
                <input
                  type="range"
                  min={group === 'fixo' ? 120 : 80}
                  max={group === 'fixo' ? 7200 : 6400}
                  step={10}
                  value={item.value}
                  onChange={(event) => onChange(item.name, Number(event.target.value))}
                  aria-label={`Ajustar ${item.name}`}
                  className="w-full"
                />
                <input
                  type="number"
                  min={0}
                  step={10}
                  value={item.value}
                  onChange={(event) => onChange(item.name, Number(event.target.value))}
                  className="h-9 w-full rounded-md border border-white/10 bg-black/25 px-2 text-right text-sm text-stone-100 outline-none transition focus:border-brass-300/60"
                  aria-label={`Valor de ${item.name}`}
                />
              </div>

              <div className="mt-3 h-1.5 overflow-hidden rounded-md bg-white/8">
                <div className="h-full rounded-md bg-brass-300" style={{ width: `${share}%` }} />
              </div>
            </article>
          )
        })}
      </div>
    </section>
  )
}

export default function CostsModule({ state, setState, resetDemo }: CostsModuleProps) {
  const fixedTotal = state.fixedCosts.reduce((sum, item) => sum + item.value, 0)
  const variableTotal = state.variableCosts.reduce((sum, item) => sum + item.value, 0)
  const total = fixedTotal + variableTotal
  const variableImpact = total > 0 ? (variableTotal / total) * 100 : 0
  const chartData = [
    { name: 'Fixos', value: fixedTotal },
    { name: 'Variáveis', value: variableTotal },
    {
      name: 'Repasses',
      value: state.commissions.reduce((sum, person) => sum + person.commission, 0),
    },
  ]

  const updateCost = (group: 'fixedCosts' | 'variableCosts', name: string, value: number) => {
    const safeValue = Number.isFinite(value) ? Math.max(0, value) : 0

    setState((current) => ({
      ...current,
      [group]: current[group].map((item) =>
        item.name === name
          ? {
              ...item,
              value: safeValue,
            }
          : item,
      ),
    }))
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-3">
        <KpiCard
          title="Total fixo"
          value={formatCurrency(fixedTotal)}
          detail="Base mínima para manter a operação aberta."
          trend="stable"
          icon={ReceiptText}
          tone="gold"
          delta="Base"
        />
        <KpiCard
          title="Total variável"
          value={formatCurrency(variableTotal)}
          detail="Custo que acompanha movimento, cartão e produção."
          trend="up"
          icon={Banknote}
          tone="red"
          delta={formatPercent(variableImpact)}
        />
        <KpiCard
          title="Leitura do mês"
          value={variableImpact > 58 ? 'Atenção' : 'Controle'}
          detail="Variável alto pede revisão de compras e repasses."
          trend={variableImpact > 58 ? 'down' : 'up'}
          icon={TrendingDown}
          tone={variableImpact > 58 ? 'red' : 'green'}
          delta="Impacto"
        />
      </section>

      <div className="grid gap-4 xl:grid-cols-[1fr_1fr_0.95fr]">
        <CostList
          title="Custos fixos"
          items={state.fixedCosts}
          group="fixo"
          onChange={(name, value) => updateCost('fixedCosts', name, value)}
        />
        <CostList
          title="Custos variáveis"
          items={state.variableCosts}
          group="variavel"
          onChange={(name, value) => updateCost('variableCosts', name, value)}
        />

        <div className="space-y-4">
          <ChartCard
            title="Composição de custos"
            description="Leitura consolidada da pressão sobre margem."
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
            <ResponsiveContainer width="100%" height={218}>
              <PieChart>
                <Pie
                  data={chartData}
                  dataKey="value"
                  nameKey="name"
                  innerRadius={58}
                  outerRadius={88}
                  paddingAngle={3}
                >
                  {chartData.map((entry, index) => (
                    <Cell key={entry.name} fill={colors[index]} />
                  ))}
                </Pie>
                <Tooltip
                  contentStyle={tooltipStyle}
                  formatter={(value) => formatCurrency(Number(value))}
                />
              </PieChart>
            </ResponsiveContainer>
            <div className="grid gap-2 sm:grid-cols-3 xl:grid-cols-1">
              {chartData.map((item, index) => (
                <div key={item.name} className="rounded-md border border-white/10 bg-obsidian-950/50 p-3">
                  <span className="flex items-center gap-2 text-xs text-stone-500">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: colors[index] }} />
                    {item.name}
                  </span>
                  <p className="mt-1 font-semibold text-stone-50">{formatCurrency(item.value)}</p>
                </div>
              ))}
            </div>
          </ChartCard>

          <InsightCard
            title={variableImpact > 58 ? 'Variável pressionando margem' : 'Custo sob controle'}
            text={
              variableImpact > 58
                ? 'Ajuste produtos e taxas antes de mexer em preço. O efeito aparece nos KPIs imediatamente.'
                : 'O mix atual mantém o custo proporcional sob controle para a simulação do mês.'
            }
            tone={variableImpact > 58 ? 'warning' : 'success'}
          />
        </div>
      </div>
    </div>
  )
}

import { useMemo, useState } from 'react'
import {
  AlertTriangle,
  ArrowRight,
  CalendarCheck,
  CheckCircle2,
  CircleDollarSign,
  ReceiptText,
  TrendingUp,
  WalletCards,
} from 'lucide-react'
import {
  Bar,
  Cell,
  ComposedChart,
  CartesianGrid,
  Line,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts'
import ChartCard from '../components/ui/ChartCard'
import KpiCard from '../components/ui/KpiCard'
import ModuleCard from '../components/ui/ModuleCard'
import { modules, periodScenarios, recommendations, unitScenarios } from '../data/demoData'
import type { DemoFilters, DemoState, ModuleKey } from '../types'
import { getCashProjection } from '../utils/demoCalculations'
import { formatCompactCurrency, formatCurrency, formatPercent } from '../utils/formatters'

interface DashboardViewProps {
  filters: DemoFilters
  state: DemoState
  summary: {
    revenue: number
    fixed: number
    variable: number
    barberPayout: number
    costs: number
    operationalResult: number
    margin: number
    averageOccupancy: number
    projectedCash: number
    appointments: number
  }
  onSelectModule: (module: ModuleKey) => void
}

const tooltipStyle = {
  backgroundColor: '#0d100f',
  border: '1px solid rgba(255,255,255,0.12)',
  borderRadius: 8,
  color: '#f4efe5',
}

const costColors = ['#d9a441', '#79818c', '#3f4752']
type CashMode = 'diario' | 'semanal' | 'mensal'

export default function DashboardView({ filters, state, summary, onSelectModule }: DashboardViewProps) {
  const [cashMode, setCashMode] = useState<CashMode>('diario')
  const businessModules = modules.filter(
    (module) => module.key !== 'overview' && module.key !== 'management',
  )
  const cashProjection = useMemo(() => getCashProjection(state.dailyCash), [state.dailyCash])
  const rankedChairs = useMemo(
    () => [...state.chairs].sort((a, b) => b.revenue - a.revenue),
    [state.chairs],
  )
  const costComposition = [
    { name: 'Fixos', value: summary.fixed },
    { name: 'Variáveis', value: summary.variable },
    { name: 'Repasses', value: summary.barberPayout },
  ]
  const totalCostComposition = costComposition.reduce((sum, item) => sum + item.value, 0)
  const activeUnit = unitScenarios.find((unit) => unit.id === filters.unit) ?? unitScenarios[0]
  const activePeriod =
    periodScenarios.find((period) => period.id === filters.period) ?? periodScenarios[0]
  const healthScore = Math.round(
    Math.min(100, Math.max(0, summary.margin * 0.9 + summary.averageOccupancy * 0.35 + summary.projectedCash / 700)),
  )
  const chartData = useMemo(() => {
    if (cashMode === 'mensal') {
      return [
        {
          label: 'Fechamento',
          entradas: state.dailyCash.reduce((sum, point) => sum + point.entries, 0),
          saidas: state.dailyCash.reduce((sum, point) => sum + point.exits, 0),
          saldo: summary.projectedCash,
        },
      ]
    }

    if (cashMode === 'semanal') {
      const firstHalf = state.dailyCash.slice(0, 3)
      const secondHalf = state.dailyCash.slice(3)

      return [
        {
          label: 'Sem 1',
          entradas: firstHalf.reduce((sum, point) => sum + point.entries, 0),
          saidas: firstHalf.reduce((sum, point) => sum + point.exits, 0),
          saldo: cashProjection[2]?.balance ?? 0,
        },
        {
          label: 'Sem 2',
          entradas: secondHalf.reduce((sum, point) => sum + point.entries, 0),
          saidas: secondHalf.reduce((sum, point) => sum + point.exits, 0),
          saldo: summary.projectedCash,
        },
      ]
    }

    return cashProjection.map((point) => ({
      label: point.label,
      entradas: point.entries,
      saidas: point.exits,
      saldo: point.balance,
    }))
  }, [cashMode, cashProjection, state.dailyCash, summary.projectedCash])

  const moduleMetrics: Partial<Record<ModuleKey, { metric: string; status: string }>> = {
    costs: { metric: formatCompactCurrency(summary.costs), status: 'Pressão mapeada' },
    chairs: { metric: `${state.chairs.length} cadeiras`, status: 'Equilíbrio ativo' },
    commissions: { metric: formatCompactCurrency(summary.barberPayout), status: 'Repasse previsto' },
    scheduleBonus: { metric: '2 bônus', status: 'Escala assistida' },
    cashFlow: { metric: formatCompactCurrency(summary.projectedCash), status: 'Caixa projetado' },
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          title="Receita total"
          value={formatCurrency(summary.revenue)}
          detail="Receita combinada das cadeiras no cenário salvo."
          trend="up"
          icon={WalletCards}
          tone="gold"
          delta="+12,4%"
        />
        <KpiCard
          title="Lucro bruto"
          value={formatCurrency(summary.revenue - summary.variable)}
          detail="Resultado antes da base fixa mensal."
          trend="up"
          icon={ReceiptText}
          tone="gold"
          delta="+10,1%"
        />
        <KpiCard
          title="Lucro líquido"
          value={formatCurrency(summary.operationalResult)}
          detail="Margem operacional depois dos custos."
          trend={summary.operationalResult > 0 ? 'up' : 'down'}
          icon={TrendingUp}
          tone={summary.operationalResult > 0 ? 'gold' : 'red'}
          delta={formatPercent(summary.margin)}
        />
        <KpiCard
          title="Caixa projetado"
          value={formatCurrency(summary.projectedCash)}
          detail="Saldo provável até o fechamento do período."
          trend={summary.projectedCash > 12000 ? 'up' : 'stable'}
          icon={CircleDollarSign}
          tone="gold"
          delta={summary.projectedCash > 12000 ? 'Saudável' : 'Atenção'}
        />
        <KpiCard
          title="Atendimentos"
          value={String(summary.appointments)}
          detail="Serviços registrados na simulação de produção."
          trend="up"
          icon={CalendarCheck}
          tone="gold"
          delta="+6,2%"
        />
      </section>

      <section className="executive-panel p-3.5">
        <div className="relative z-10 grid gap-3 lg:grid-cols-[1.08fr_0.78fr_0.78fr_0.78fr]">
          <div className="flex items-center gap-3 rounded-lg border border-brass-300/18 bg-brass-300/8 px-3 py-2.5">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-full border border-brass-300/30 bg-black/32 text-lg font-semibold text-brass-300">
              {healthScore}
            </div>
            <div className="min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.12em] text-brass-300">
                Pulso BarberOS
              </p>
              <p className="mt-0.5 text-sm text-stone-300">
                {activeUnit.shortLabel} · {activePeriod.shortLabel} · decisão em modo executivo.
              </p>
            </div>
          </div>

          {[
            ['Margem', formatPercent(summary.margin), 'costs' as ModuleKey],
            ['Ocupação', formatPercent(summary.averageOccupancy), 'chairs' as ModuleKey],
            ['Caixa', formatCompactCurrency(summary.projectedCash), 'cashFlow' as ModuleKey],
          ].map(([label, value, module]) => (
            <button
              key={label}
              type="button"
              onClick={() => onSelectModule(module as ModuleKey)}
              className="group rounded-lg border border-white/10 bg-black/28 px-3 py-2.5 text-left transition hover:border-brass-300/35 hover:bg-white/[0.055]"
            >
              <span className="block text-[11px] uppercase tracking-[0.08em] text-stone-500">{label}</span>
              <span className="mt-1 flex items-center justify-between gap-2 text-lg font-semibold text-stone-50">
                {value}
                <ArrowRight size={15} className="text-stone-500 transition group-hover:translate-x-0.5 group-hover:text-brass-300" />
              </span>
            </button>
          ))}
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1.55fr_0.95fr]">
        <ChartCard
          title="Receita e fluxo de caixa"
          description="Entradas, saídas e saldo projetado em uma leitura executiva."
          action={
            <div className="flex rounded-md border border-white/10 bg-obsidian-950/70 p-0.5 text-[11px] text-stone-400">
              {[
                ['diario', 'Diário'],
                ['semanal', 'Semanal'],
                ['mensal', 'Mensal'],
              ].map(([mode, label]) => (
                <button
                  key={mode}
                  type="button"
                  onClick={() => setCashMode(mode as CashMode)}
                  className={`rounded px-2 py-1 transition ${
                    cashMode === mode ? 'bg-white/10 text-stone-100' : 'hover:text-stone-100'
                  }`}
                >
                  {label}
                </button>
              ))}
            </div>
          }
        >
          <ResponsiveContainer width="100%" height={244}>
            <ComposedChart data={chartData} margin={{ top: 8, right: 34, left: 0, bottom: 0 }}>
              <defs>
                <linearGradient id="barberGold" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="#f4d48b" stopOpacity={0.95} />
                  <stop offset="100%" stopColor="#8a5c12" stopOpacity={0.72} />
                </linearGradient>
                <linearGradient id="barberSilver" x1="0" x2="0" y1="0" y2="1">
                <stop offset="0%" stopColor="#c6c2b8" stopOpacity={0.78} />
                <stop offset="100%" stopColor="#5f6670" stopOpacity={0.48} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" vertical={false} />
              <XAxis dataKey="label" stroke="#8a8175" tickLine={false} axisLine={false} />
              <YAxis
                yAxisId="money"
                stroke="#8a8175"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
              />
              <YAxis
                yAxisId="saldo"
                orientation="right"
                stroke="#d9a441"
                tickLine={false}
                axisLine={false}
                tickFormatter={(value) => formatCompactCurrency(Number(value))}
              />
              <Tooltip
                contentStyle={tooltipStyle}
                formatter={(value) => formatCurrency(Number(value))}
              />
              <Bar yAxisId="money" dataKey="entradas" name="Entradas" fill="url(#barberGold)" radius={[5, 5, 0, 0]} />
              <Bar yAxisId="money" dataKey="saidas" name="Saídas" fill="url(#barberSilver)" radius={[5, 5, 0, 0]} />
              <Line
                yAxisId="saldo"
                type="monotone"
                dataKey="saldo"
                name="Saldo"
                stroke="#d9a441"
                strokeDasharray="4 4"
                strokeWidth={2}
                dot={{ r: 3, fill: '#d9a441', strokeWidth: 0 }}
              />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        <ChartCard title="Composição de custos" description="Quanto cada bloco consome da operação.">
          <div className="grid items-center gap-3 sm:grid-cols-[0.82fr_1fr] xl:grid-cols-[0.78fr_1fr]">
            <div className="relative">
              <ResponsiveContainer width="100%" height={172}>
                <PieChart>
                  <Pie
                    data={costComposition}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={52}
                    outerRadius={78}
                    paddingAngle={3}
                  >
                    {costComposition.map((entry, index) => (
                      <Cell key={entry.name} fill={costColors[index]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={tooltipStyle}
                    formatter={(value) => formatCurrency(Number(value))}
                  />
                </PieChart>
              </ResponsiveContainer>
              <div className="pointer-events-none absolute inset-0 grid place-items-center text-center">
                <span>
                  <span className="block text-lg font-semibold text-stone-50">
                    {formatCompactCurrency(totalCostComposition)}
                  </span>
                  <span className="block text-[10px] uppercase tracking-[0.08em] text-stone-500">
                    custos
                  </span>
                </span>
              </div>
            </div>

            <div className="space-y-2">
              <div className="rounded-lg border border-white/10 bg-black/28 p-3">
                <p className="text-2xl font-semibold text-stone-50">{formatCurrency(totalCostComposition)}</p>
                <p className="mt-1 text-xs text-stone-500">Custos e repasses mapeados</p>
              </div>
              {costComposition.map((item, index) => (
                <div key={item.name} className="grid grid-cols-[1fr_auto_34px] items-center gap-3 text-xs text-stone-400">
                  <span className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full" style={{ backgroundColor: costColors[index] }} />
                    {item.name}
                  </span>
                  <span className="font-medium text-stone-100">{formatCurrency(item.value)}</span>
                  <span>{formatPercent((item.value / totalCostComposition) * 100)}</span>
                </div>
              ))}
            </div>
          </div>
        </ChartCard>
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_0.95fr_1.25fr]">
        <section className="executive-panel p-4">
          <div className="relative z-10 mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-stone-50">Top cadeiras por receita</h2>
              <p className="text-xs text-stone-500">Ranking para decisão de agenda.</p>
            </div>
            <button
              type="button"
              onClick={() => onSelectModule('chairs')}
              className="text-xs font-medium text-brass-300 hover:text-brass-200"
            >
              Ver tudo
            </button>
          </div>
          <div className="relative z-10 space-y-2.5">
            {rankedChairs.map((chair, index) => (
              <button
                key={chair.id}
                type="button"
                onClick={() => onSelectModule('chairs')}
                className="grid w-full grid-cols-[22px_30px_1fr_auto] items-center gap-3 rounded-lg border border-white/8 bg-black/30 px-3 py-2 text-left transition hover:border-brass-300/30 hover:bg-white/[0.055]"
              >
                <span className="text-sm font-semibold text-brass-300">{index + 1}</span>
                <span className="grid h-7 w-7 place-items-center rounded-full border border-white/10 bg-white/8 text-[10px] font-semibold text-stone-300">
                  {chair.barber
                    .split(' ')
                    .map((part) => part[0])
                    .join('')
                    .slice(0, 2)}
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium text-stone-100">{chair.barber}</span>
                  <span className="mt-1 block h-1.5 overflow-hidden rounded-full bg-white/8">
                    <span
                      className="block h-full rounded-full bg-brass-300"
                      style={{ width: `${Math.max(12, chair.occupancy)}%` }}
                    />
                  </span>
                </span>
                <span className="text-right text-xs text-stone-300">
                  <span className="block font-semibold text-stone-50">{formatCurrency(chair.revenue)}</span>
                  {formatPercent(chair.occupancy)}
                </span>
              </button>
            ))}
          </div>
        </section>

        <section className="executive-panel p-4">
          <div className="relative z-10 mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-stone-50">Alertas e recomendações</h2>
              <p className="text-xs text-stone-500">Prioridades do fechamento.</p>
            </div>
            <span className="text-xs text-brass-300">Ao vivo</span>
          </div>
          <div className="relative z-10 space-y-2">
            {recommendations.map((recommendation, index) => {
              const Icon = index === 1 ? AlertTriangle : index === 2 ? CircleDollarSign : CheckCircle2
              const tone =
                index === 1
                  ? 'text-ember-400 border-ember-400/20 bg-ember-400/10'
                  : index === 2
                    ? 'text-sky-300 border-sky-300/20 bg-sky-300/10'
                    : 'text-mint-300 border-mint-300/20 bg-mint-300/10'

              return (
                <button
                  key={recommendation}
                  type="button"
                  onClick={() => onSelectModule(index === 1 ? 'chairs' : index === 2 ? 'cashFlow' : 'scheduleBonus')}
                  className="group flex w-full items-center gap-3 rounded-lg border border-white/8 bg-black/30 p-3 text-left transition hover:border-white/18 hover:bg-white/[0.05]"
                >
                  <span className={`grid h-8 w-8 shrink-0 place-items-center rounded-full border ${tone}`}>
                    <Icon size={17} />
                  </span>
                  <span className="min-w-0 flex-1 text-xs leading-5 text-stone-400">{recommendation}</span>
                  <ArrowRight size={15} className="shrink-0 text-stone-500 transition group-hover:translate-x-0.5 group-hover:text-brass-300" />
                </button>
              )
            })}
          </div>
        </section>

        <section className="executive-panel p-4">
          <div className="relative z-10 mb-3">
            <h2 className="text-base font-semibold text-stone-50">Módulos financeiros</h2>
            <p className="text-xs text-stone-500">Atalhos para operar a simulação.</p>
          </div>
          <div className="relative z-10 grid gap-2 sm:grid-cols-2">
            {businessModules.map((module) => {
              const metric = moduleMetrics[module.key]

              return (
                <ModuleCard
                  key={module.key}
                  module={module}
                  metric={metric?.metric ?? 'Ativo'}
                  status={metric?.status ?? 'Em análise'}
                  onSelect={onSelectModule}
                />
              )
            })}
          </div>
        </section>
      </section>
    </div>
  )
}

import {
  BadgeDollarSign,
  Banknote,
  CalendarClock,
  CircleDollarSign,
  Landmark,
  ReceiptText,
  RotateCcw,
} from 'lucide-react'
import type { Dispatch, SetStateAction } from 'react'
import KpiCard from '../components/ui/KpiCard'
import ModuleCard from '../components/ui/ModuleCard'
import { modules, periodScenarios, unitScenarios } from '../data/demoData'
import type { DemoFilters, DemoState, ModuleKey } from '../types'
import { getCommissionProjection } from '../utils/demoCalculations'
import { formatCompactCurrency, formatCurrency, formatPercent } from '../utils/formatters'

interface ManagementViewProps {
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
  setState: Dispatch<SetStateAction<DemoState>>
  onSelectModule: (module: ModuleKey) => void
  resetDemo: () => void
}

export default function ManagementView({
  filters,
  state,
  summary,
  setState,
  onSelectModule,
  resetDemo,
}: ManagementViewProps) {
  const businessModules = modules.filter(
    (module) => module.key !== 'overview' && module.key !== 'management',
  )
  const riskyChair = state.chairs.find((chair) => chair.profit < 0)
  const bonusActive = state.bonusTargets.filter((target) => target.bonus > 0).length
  const chairInFocus = state.chairs.find((chair) => chair.id === 'Cadeira 03') ?? state.chairs[0]
  const productCost = state.variableCosts.find((item) => item.name === 'Produtos de atendimento')
  const rafaelCommission = state.commissions.find((person) => person.barber === 'Rafael')
  const saturdayCash = state.dailyCash.find((point) => point.day === 'Sab')
  const activeUnit = unitScenarios.find((unit) => unit.id === filters.unit) ?? unitScenarios[0]
  const activePeriod =
    periodScenarios.find((period) => period.id === filters.period) ?? periodScenarios[0]
  const moduleMetrics: Partial<Record<ModuleKey, { metric: string; status: string }>> = {
    costs: { metric: formatCompactCurrency(summary.costs), status: 'Editar custos' },
    chairs: {
      metric: riskyChair ? riskyChair.id.replace('Cadeira ', '#') : 'OK',
      status: riskyChair ? 'Abaixo do equilíbrio' : 'Todas saudáveis',
    },
    commissions: { metric: formatCompactCurrency(summary.barberPayout), status: 'Editar repasses' },
    scheduleBonus: { metric: `${bonusActive} bônus`, status: 'Editar metas' },
    cashFlow: { metric: formatCompactCurrency(summary.projectedCash), status: 'Editar caixa' },
  }

  const updateProductCost = (value: number) => {
    setState((current) => ({
      ...current,
      variableCosts: current.variableCosts.map((item) =>
        item.name === 'Produtos de atendimento'
          ? {
              ...item,
              value: Math.max(0, value),
            }
          : item,
      ),
    }))
  }

  const updateChairRevenue = (value: number) => {
    setState((current) => ({
      ...current,
      chairs: current.chairs.map((chair) => {
        if (chair.id !== chairInFocus.id) {
          return chair
        }

        const revenue = Math.max(0, value)

        return {
          ...chair,
          revenue,
          profit: revenue - chair.monthlyCost,
        }
      }),
    }))
  }

  const updateCommissionRate = (value: number) => {
    setState((current) => ({
      ...current,
      commissions: current.commissions.map((person) =>
        person.barber === 'Rafael'
          ? getCommissionProjection({
              ...person,
              commissionRate: Math.min(70, Math.max(15, value)),
            })
          : person,
      ),
    }))
  }

  const updateSaturdayEntries = (value: number) => {
    setState((current) => ({
      ...current,
      dailyCash: current.dailyCash.map((point) =>
        point.day === 'Sab'
          ? {
              ...point,
              entries: Math.max(0, value),
            }
          : point,
      ),
    }))
  }

  return (
    <div className="space-y-4">
      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-5">
        <KpiCard
          title="Receita base"
          value={formatCurrency(summary.revenue)}
          detail="Indicador recalculado a partir das alterações da gestão."
          trend="up"
          icon={Banknote}
          tone="gold"
          delta="Painel"
        />
        <KpiCard
          title="Custos controláveis"
          value={formatCurrency(summary.costs)}
          detail="Soma de fixos e variáveis editáveis localmente."
          trend="stable"
          icon={ReceiptText}
          tone="gold"
          delta="Gestão"
        />
        <KpiCard
          title="Margem"
          value={formatPercent(summary.margin)}
          detail="Efeito direto das mudanças nos módulos operacionais."
          trend={summary.margin > 35 ? 'up' : 'down'}
          icon={Landmark}
          tone={summary.margin > 35 ? 'green' : 'red'}
          delta="Resultado"
        />
        <KpiCard
          title="Repasse"
          value={formatCurrency(summary.barberPayout)}
          detail="Previsão de comissionamento da equipe."
          trend="stable"
          icon={BadgeDollarSign}
          tone="green"
          delta="Equipe"
        />
        <KpiCard
          title="Caixa"
          value={formatCurrency(summary.projectedCash)}
          detail="Fechamento projetado após os lançamentos."
          trend={summary.projectedCash > 12000 ? 'up' : 'down'}
          icon={CircleDollarSign}
          tone={summary.projectedCash > 12000 ? 'green' : 'red'}
          delta="Fechamento"
        />
      </section>

      <section className="grid gap-4 xl:grid-cols-[0.95fr_1.35fr]">
        <section className="executive-panel p-4">
          <div className="relative z-10 flex items-start justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-stone-50">Área de gestão</h2>
              <p className="mt-1 text-sm leading-5 text-stone-400">
                Cenário ativo: {activeUnit.label}, {activePeriod.label}. As alterações são salvas no
                navegador e recalculam os indicadores imediatamente.
              </p>
            </div>
            <button
              type="button"
              onClick={resetDemo}
              className="inline-flex shrink-0 items-center gap-1.5 rounded-md border border-white/10 bg-obsidian-950/60 px-2.5 py-1 text-xs text-stone-300 transition hover:border-brass-300/35 hover:text-brass-300"
            >
              <RotateCcw size={13} />
              Restaurar
            </button>
          </div>

          <div className="relative z-10 mt-5 grid gap-3 sm:grid-cols-2 xl:grid-cols-1">
            {[
              ['Custos', 'Ajuste fixos, variáveis e composição operacional.', 'costs'],
              ['Cadeiras', 'Simule receita, ocupação e ponto de equilíbrio.', 'chairs'],
              ['Equipe', 'Atualize comissão, produção, metas e bônus.', 'commissions'],
              ['Caixa', 'Edite entradas, saídas e projeção mensal.', 'cashFlow'],
            ].map(([title, text, module]) => (
              <button
                key={title}
                type="button"
                onClick={() => onSelectModule(module as ModuleKey)}
                className="rounded-lg border border-white/10 bg-black/32 p-3 text-left transition hover:border-brass-300/35 hover:bg-white/[0.065]"
              >
                <span className="text-sm font-semibold text-stone-50">{title}</span>
                <span className="mt-1 block text-xs leading-5 text-stone-400">{text}</span>
              </button>
            ))}
          </div>
        </section>

        <section className="executive-panel p-4">
          <div className="relative z-10 mb-3 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-stone-50">Módulos editáveis</h2>
              <p className="text-xs text-stone-500">Abra um módulo para alterar os dados da simulação.</p>
            </div>
            <CalendarClock size={18} className="text-brass-300" />
          </div>

          <div className="relative z-10 grid gap-2 sm:grid-cols-2 xl:grid-cols-3">
            {businessModules.map((module) => {
              const metric = moduleMetrics[module.key]

              return (
                <ModuleCard
                  key={module.key}
                  module={module}
                  metric={metric?.metric ?? 'Ativo'}
                  status={metric?.status ?? 'Editar'}
                  onSelect={onSelectModule}
                />
              )
            })}
          </div>
        </section>
      </section>

      <section className="executive-panel p-4">
        <div className="relative z-10 mb-4">
          <h2 className="text-base font-semibold text-stone-50">Ajustes rápidos</h2>
          <p className="mt-1 text-sm text-stone-400">
            Altere pontos-chave sem sair da central e veja o Dashboard recalcular.
          </p>
        </div>

        <div className="relative z-10 grid gap-3 md:grid-cols-2 xl:grid-cols-4">
          <label className="rounded-lg border border-white/10 bg-black/34 p-3">
            <span className="flex justify-between gap-3 text-xs text-stone-500">
              Produtos
              <strong className="text-stone-100">{formatCurrency(productCost?.value ?? 0)}</strong>
            </span>
            <input
              type="range"
              min={500}
              max={4200}
              step={50}
              value={productCost?.value ?? 0}
              onChange={(event) => updateProductCost(Number(event.target.value))}
              className="mt-3 w-full"
              aria-label="Ajustar custo de produtos"
            />
          </label>

          <label className="rounded-lg border border-white/10 bg-black/34 p-3">
            <span className="flex justify-between gap-3 text-xs text-stone-500">
              {chairInFocus.id}
              <strong className="text-stone-100">{formatCurrency(chairInFocus.revenue)}</strong>
            </span>
            <input
              type="range"
              min={1800}
              max={9800}
              step={50}
              value={chairInFocus.revenue}
              onChange={(event) => updateChairRevenue(Number(event.target.value))}
              className="mt-3 w-full"
              aria-label={`Ajustar receita da ${chairInFocus.id}`}
            />
          </label>

          <label className="rounded-lg border border-white/10 bg-black/34 p-3">
            <span className="flex justify-between gap-3 text-xs text-stone-500">
              Comissão Rafael
              <strong className="text-stone-100">{formatPercent(rafaelCommission?.commissionRate ?? 0)}</strong>
            </span>
            <input
              type="range"
              min={25}
              max={55}
              step={1}
              value={rafaelCommission?.commissionRate ?? 0}
              onChange={(event) => updateCommissionRate(Number(event.target.value))}
              className="mt-3 w-full"
              aria-label="Ajustar comissão de Rafael"
            />
          </label>

          <label className="rounded-lg border border-white/10 bg-black/34 p-3">
            <span className="flex justify-between gap-3 text-xs text-stone-500">
              Sábado caixa
              <strong className="text-stone-100">{formatCurrency(saturdayCash?.entries ?? 0)}</strong>
            </span>
            <input
              type="range"
              min={1800}
              max={7200}
              step={50}
              value={saturdayCash?.entries ?? 0}
              onChange={(event) => updateSaturdayEntries(Number(event.target.value))}
              className="mt-3 w-full"
              aria-label="Ajustar entradas de sábado"
            />
          </label>
        </div>
      </section>
    </div>
  )
}

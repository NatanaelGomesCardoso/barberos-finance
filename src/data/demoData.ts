import {
  BadgeDollarSign,
  BarChart3,
  CalendarClock,
  CircleDollarSign,
  Landmark,
  LayoutDashboard,
  SlidersHorizontal,
} from 'lucide-react'
import type {
  BonusTarget,
  ChairResult,
  CommissionRecord,
  CostItem,
  DemoFilters,
  DemoPeriodScenario,
  DailyCash,
  DemoState,
  DemoUnitScenario,
  NavModule,
  WeeklyScaleDay,
} from '../types'

export const defaultDemoFilters: DemoFilters = {
  unit: 'classic',
  period: 'abril-2026',
}

export const unitScenarios: DemoUnitScenario[] = [
  {
    id: 'classic',
    label: 'Classic Cut Centro',
    shortLabel: 'Centro',
    revenueMultiplier: 1,
    costMultiplier: 1,
    occupancyDelta: 0,
    servicesMultiplier: 1,
    targetMultiplier: 1,
  },
  {
    id: 'prime',
    label: 'BarberOS Prime',
    shortLabel: 'Prime',
    revenueMultiplier: 1.22,
    costMultiplier: 1.14,
    occupancyDelta: 8,
    servicesMultiplier: 1.1,
    targetMultiplier: 1.16,
  },
  {
    id: 'aracaju',
    label: 'Unidade Aracaju',
    shortLabel: 'Aracaju',
    revenueMultiplier: 0.9,
    costMultiplier: 0.86,
    occupancyDelta: -4,
    servicesMultiplier: 0.94,
    targetMultiplier: 0.9,
  },
]

export const periodScenarios: DemoPeriodScenario[] = [
  {
    id: 'abril-2026',
    label: 'Abril 2026',
    shortLabel: 'Abril',
    revenueMultiplier: 1,
    costMultiplier: 1,
    occupancyDelta: 0,
    servicesMultiplier: 1,
    cashMultiplier: 1,
  },
  {
    id: 'maio-2026',
    label: 'Maio 2026',
    shortLabel: 'Maio',
    revenueMultiplier: 1.08,
    costMultiplier: 1.03,
    occupancyDelta: 3,
    servicesMultiplier: 1.06,
    cashMultiplier: 1.09,
  },
  {
    id: 'semana-atual',
    label: 'Semana atual',
    shortLabel: 'Semana',
    revenueMultiplier: 0.32,
    costMultiplier: 0.31,
    occupancyDelta: 5,
    servicesMultiplier: 0.34,
    cashMultiplier: 0.36,
  },
]

export const modules: NavModule[] = [
  {
    key: 'overview',
    label: 'Painel geral',
    shortLabel: 'Painel',
    description: 'Visão executiva do mês, alertas e atalhos para os módulos.',
    icon: LayoutDashboard,
    accent: '#f4d48b',
  },
  {
    key: 'management',
    label: 'Central de gestão',
    shortLabel: 'Gestão',
    description: 'Área operacional para ajustar a simulação e recalcular o painel.',
    icon: SlidersHorizontal,
    accent: '#f4d48b',
  },
  {
    key: 'costs',
    label: 'Custo fixo e variável',
    shortLabel: 'Custos',
    description: 'Composição dos custos e leitura do impacto operacional.',
    icon: BarChart3,
    accent: '#ff8d73',
  },
  {
    key: 'chairs',
    label: 'Custo por cadeira',
    shortLabel: 'Cadeiras',
    description: 'Rentabilidade, ocupação e equilíbrio de cada cadeira.',
    icon: Landmark,
    accent: '#9be7be',
  },
  {
    key: 'commissions',
    label: 'Comissionamento',
    shortLabel: 'Comissões',
    description: 'Produção individual, repasses e valores a pagar.',
    icon: BadgeDollarSign,
    accent: '#d9a441',
  },
  {
    key: 'scheduleBonus',
    label: 'Bonificação e escala',
    shortLabel: 'Escala',
    description: 'Metas, turnos e bônus por desempenho.',
    icon: CalendarClock,
    accent: '#c5a3ff',
  },
  {
    key: 'cashFlow',
    label: 'Fluxo de caixa',
    shortLabel: 'Caixa',
    description: 'Entradas, saídas, saldo e projeção mensal.',
    icon: CircleDollarSign,
    accent: '#7cc7ff',
  },
]

export const fixedCosts: CostItem[] = [
  { name: 'Aluguel do ponto', value: 4200, cadence: 'Mensal', weight: 38 },
  { name: 'Internet e telefonia', value: 390, cadence: 'Mensal', weight: 4 },
  { name: 'Energia base', value: 760, cadence: 'Mensal', weight: 7 },
  { name: 'Sistema de gestão', value: 280, cadence: 'Mensal', weight: 3 },
  { name: 'Limpeza e manutenção', value: 690, cadence: 'Mensal', weight: 6 },
]

export const variableCosts: CostItem[] = [
  { name: 'Produtos de atendimento', value: 1850, cadence: 'Por movimento', weight: 17 },
  { name: 'Comissões variáveis', value: 4580, cadence: 'Por produção', weight: 42 },
  { name: 'Taxa de cartão', value: 930, cadence: 'Por venda', weight: 9 },
  { name: 'Energia variável', value: 520, cadence: 'Por uso', weight: 5 },
]

export const costComposition = [
  { name: 'Fixos', value: 6320, fill: '#d9a441' },
  { name: 'Variaveis', value: 7880, fill: '#ff8d73' },
  { name: 'Repasses', value: 4580, fill: '#9be7be' },
]

export const chairResults: ChairResult[] = [
  { id: 'Cadeira 01', barber: 'Rafael', monthlyCost: 3550, revenue: 9240, profit: 5690, occupancy: 88 },
  { id: 'Cadeira 02', barber: 'Diego', monthlyCost: 3450, revenue: 8120, profit: 4670, occupancy: 79 },
  { id: 'Cadeira 03', barber: 'Marcos', monthlyCost: 3380, revenue: 3020, profit: -360, occupancy: 43 },
  { id: 'Cadeira 04', barber: 'Caio', monthlyCost: 3520, revenue: 7310, profit: 3790, occupancy: 71 },
]

export const commissions: CommissionRecord[] = [
  { barber: 'Rafael', services: 148, revenue: 9240, commissionRate: 42, commission: 3881, payout: 5359, status: 'A pagar' },
  { barber: 'Diego', services: 129, revenue: 8120, commissionRate: 40, commission: 3248, payout: 4872, status: 'A pagar' },
  { barber: 'Marcos', services: 61, revenue: 3020, commissionRate: 38, commission: 1148, payout: 1872, status: 'Revisar meta' },
  { barber: 'Caio', services: 118, revenue: 7310, commissionRate: 40, commission: 2924, payout: 4386, status: 'A pagar' },
]

export const weeklyScale: WeeklyScaleDay[] = [
  { day: 'Seg', morning: 'Rafael / Diego', afternoon: 'Caio', evening: 'Marcos' },
  { day: 'Ter', morning: 'Diego / Caio', afternoon: 'Rafael', evening: 'Marcos' },
  { day: 'Qua', morning: 'Rafael / Marcos', afternoon: 'Diego', evening: 'Caio' },
  { day: 'Qui', morning: 'Caio / Marcos', afternoon: 'Rafael', evening: 'Diego' },
  { day: 'Sex', morning: 'Rafael / Diego', afternoon: 'Caio', evening: 'Marcos' },
  { day: 'Sab', morning: 'Equipe completa', afternoon: 'Equipe completa', evening: 'Rafael / Caio' },
]

export const bonusTargets: BonusTarget[] = [
  { barber: 'Rafael', target: 8800, current: 9240, bonus: 620, presence: 'Completo', shift: 'Alta demanda' },
  { barber: 'Diego', target: 8200, current: 8120, bonus: 0, presence: 'Completo', shift: 'Regular' },
  { barber: 'Marcos', target: 6500, current: 3020, bonus: 0, presence: 'Ajustar', shift: 'Baixa demanda' },
  { barber: 'Caio', target: 7200, current: 7310, bonus: 380, presence: 'Completo', shift: 'Alta demanda' },
]

export const cashFlow = [
  { label: 'Sem 1', entries: 9800, exits: 6200, balance: 3600 },
  { label: 'Sem 2', entries: 11200, exits: 7100, balance: 7700 },
  { label: 'Sem 3', entries: 10450, exits: 9600, balance: 8550 },
  { label: 'Sem 4', entries: 12800, exits: 7300, balance: 14050 },
  { label: 'Projeção', entries: 9600, exits: 5200, balance: 18450 },
]

export const dailyCash: DailyCash[] = [
  { day: 'Seg', entries: 1580, exits: 920 },
  { day: 'Ter', entries: 1840, exits: 740 },
  { day: 'Qua', entries: 1760, exits: 1280 },
  { day: 'Qui', entries: 2120, exits: 890 },
  { day: 'Sex', entries: 2960, exits: 1340 },
  { day: 'Sab', entries: 4180, exits: 1720 },
]

export const recommendations = [
  'Reforçar agenda de quinta e sexta para elevar a ocupação média acima de 82%.',
  'Revisar a Cadeira 03 antes do próximo fechamento: receita abaixo do ponto de equilíbrio.',
  'Separar compra de produtos da semana de maior movimento para proteger o caixa.',
]

export const initialDemoState: DemoState = {
  fixedCosts,
  variableCosts,
  chairs: chairResults,
  commissions,
  bonusTargets,
  dailyCash,
}

function roundMoney(value: number) {
  return Math.round(value / 10) * 10
}

function clampPercent(value: number) {
  return Math.min(100, Math.max(0, Math.round(value)))
}

function projectCommission(record: CommissionRecord) {
  const commission = Math.round((record.revenue * record.commissionRate) / 100)

  return {
    ...record,
    commission,
    payout: record.revenue - commission,
    status: record.revenue < 4200 || record.services < 76 ? 'Revisar meta' : 'A pagar',
  }
}

function getUnitScenario(id: DemoFilters['unit']) {
  return unitScenarios.find((scenario) => scenario.id === id) ?? unitScenarios[0]
}

function getPeriodScenario(id: DemoFilters['period']) {
  return periodScenarios.find((scenario) => scenario.id === id) ?? periodScenarios[0]
}

export function createDemoStateForFilters(filters: DemoFilters): DemoState {
  const unit = getUnitScenario(filters.unit)
  const period = getPeriodScenario(filters.period)
  const revenueScale = unit.revenueMultiplier * period.revenueMultiplier
  const costScale = unit.costMultiplier * period.costMultiplier
  const servicesScale = unit.servicesMultiplier * period.servicesMultiplier

  const nextChairs = chairResults.map((chair) => {
    const revenue = roundMoney(chair.revenue * revenueScale)
    const monthlyCost = roundMoney(chair.monthlyCost * costScale)

    return {
      ...chair,
      revenue,
      monthlyCost,
      occupancy: clampPercent(chair.occupancy + unit.occupancyDelta + period.occupancyDelta),
      profit: revenue - monthlyCost,
    }
  })

  const nextCommissions = commissions.map((person) => {
    const chairRevenue = nextChairs.find((chair) => chair.barber === person.barber)?.revenue

    return projectCommission({
      ...person,
      services: Math.max(0, Math.round(person.services * servicesScale)),
      revenue: chairRevenue ?? roundMoney(person.revenue * revenueScale),
    })
  })

  const nextBonusTargets = bonusTargets.map((target) => {
    const current = nextChairs.find((chair) => chair.barber === target.barber)?.revenue ?? roundMoney(target.current * revenueScale)
    const nextTarget = Math.max(1, roundMoney(target.target * unit.targetMultiplier))
    const bonus = current >= nextTarget ? Math.max(280, Math.round(current * 0.067)) : 0

    return {
      ...target,
      target: nextTarget,
      current,
      bonus,
      presence: current >= nextTarget * 0.72 ? 'Completo' : 'Ajustar',
      shift: current >= nextTarget ? 'Alta demanda' : current >= nextTarget * 0.72 ? 'Regular' : 'Baixa demanda',
    }
  })

  return {
    fixedCosts: fixedCosts.map((item) => ({ ...item, value: roundMoney(item.value * costScale) })),
    variableCosts: variableCosts.map((item) => ({ ...item, value: roundMoney(item.value * costScale * period.cashMultiplier) })),
    chairs: nextChairs,
    commissions: nextCommissions,
    bonusTargets: nextBonusTargets,
    dailyCash: dailyCash.map((point) => ({
      day: point.day,
      entries: roundMoney(point.entries * revenueScale * period.cashMultiplier),
      exits: roundMoney(point.exits * costScale * period.cashMultiplier),
    })),
  }
}

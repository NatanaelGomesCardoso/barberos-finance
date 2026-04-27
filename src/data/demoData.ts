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
  DailyCash,
  DemoState,
  NavModule,
  WeeklyScaleDay,
} from '../types'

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

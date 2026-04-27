import type { LucideIcon } from 'lucide-react'

export type ModuleKey =
  | 'overview'
  | 'management'
  | 'costs'
  | 'chairs'
  | 'commissions'
  | 'scheduleBonus'
  | 'cashFlow'

export type Trend = 'up' | 'down' | 'stable'

export type UnitKey = 'classic' | 'prime' | 'aracaju'

export type PeriodKey = 'abril-2026' | 'maio-2026' | 'semana-atual'

export interface DemoFilters {
  unit: UnitKey
  period: PeriodKey
}

export interface DemoUnitScenario {
  id: UnitKey
  label: string
  shortLabel: string
  revenueMultiplier: number
  costMultiplier: number
  occupancyDelta: number
  servicesMultiplier: number
  targetMultiplier: number
}

export interface DemoPeriodScenario {
  id: PeriodKey
  label: string
  shortLabel: string
  revenueMultiplier: number
  costMultiplier: number
  occupancyDelta: number
  servicesMultiplier: number
  cashMultiplier: number
}

export interface NavModule {
  key: ModuleKey
  label: string
  shortLabel: string
  description: string
  icon: LucideIcon
  accent: string
}

export interface CostItem {
  name: string
  value: number
  cadence: string
  weight: number
}

export interface ChairResult {
  id: string
  barber: string
  monthlyCost: number
  revenue: number
  profit: number
  occupancy: number
}

export interface CommissionRecord {
  barber: string
  services: number
  revenue: number
  commissionRate: number
  commission: number
  payout: number
  status: string
}

export interface WeeklyScaleDay {
  day: string
  morning: string
  afternoon: string
  evening: string
}

export interface BonusTarget {
  barber: string
  target: number
  current: number
  bonus: number
  presence: string
  shift: string
}

export interface DailyCash {
  day: string
  entries: number
  exits: number
}

export interface CashFlowPoint extends DailyCash {
  label: string
  balance: number
}

export interface DemoState {
  fixedCosts: CostItem[]
  variableCosts: CostItem[]
  chairs: ChairResult[]
  commissions: CommissionRecord[]
  bonusTargets: BonusTarget[]
  dailyCash: DailyCash[]
}

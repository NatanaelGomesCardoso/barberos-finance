import { cashFlow, chairResults, commissions, dailyCash, fixedCosts, variableCosts } from '../data/demoData'
import type { CashFlowPoint, CommissionRecord, DailyCash, DemoState } from '../types'

const openingCash = 10500

// Calculos apenas demonstrativos. Em uma versao real, regras financeiras,
// permissoes e conciliacao devem ficar no servidor.
export function getDemoFinancialSummary(state?: DemoState) {
  const currentChairs = state?.chairs ?? chairResults
  const currentFixedCosts = state?.fixedCosts ?? fixedCosts
  const currentVariableCosts = state?.variableCosts ?? variableCosts
  const currentCommissions = state?.commissions ?? commissions
  const currentCashProjection = getCashProjection(state?.dailyCash ?? dailyCash)

  const revenue = currentChairs.reduce((sum, chair) => sum + chair.revenue, 0)
  const fixed = currentFixedCosts.reduce((sum, cost) => sum + cost.value, 0)
  const variable = currentVariableCosts.reduce((sum, cost) => sum + cost.value, 0)
  const barberPayout = currentCommissions.reduce((sum, person) => sum + person.commission, 0)
  const costs = fixed + variable
  const operationalResult = revenue - costs
  const averageOccupancy =
    currentChairs.reduce((sum, chair) => sum + chair.occupancy, 0) / currentChairs.length
  const projectedCash =
    currentCashProjection[currentCashProjection.length - 1]?.balance ??
    cashFlow[cashFlow.length - 1]?.balance ??
    0
  const appointments = currentCommissions.reduce((sum, person) => sum + person.services, 0)

  return {
    revenue,
    fixed,
    variable,
    barberPayout,
    costs,
    operationalResult,
    margin: (operationalResult / revenue) * 100,
    averageOccupancy,
    projectedCash,
    appointments,
  }
}

export function getBreakEvenGap(revenue: number, monthlyCost: number) {
  return revenue - monthlyCost
}

export function getCashProjection(points: DailyCash[]): CashFlowPoint[] {
  let balance = openingCash

  return points.map((point) => {
    balance += point.entries - point.exits

    return {
      ...point,
      label: point.day,
      balance,
    }
  })
}

export function getCommissionProjection(record: CommissionRecord) {
  const commission = Math.round((record.revenue * record.commissionRate) / 100)

  return {
    ...record,
    commission,
    payout: record.revenue - commission,
    status: record.revenue < 4200 || record.services < 76 ? 'Revisar meta' : 'A pagar',
  }
}

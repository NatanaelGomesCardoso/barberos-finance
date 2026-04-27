import { useEffect, useState } from 'react'
import { initialDemoState } from '../data/demoData'
import type { DemoState } from '../types'
import { getCommissionProjection } from '../utils/demoCalculations'

const storageKey = 'barberos-finance-demo-v2'

function cloneInitialState(): DemoState {
  return {
    fixedCosts: initialDemoState.fixedCosts.map((item) => ({ ...item })),
    variableCosts: initialDemoState.variableCosts.map((item) => ({ ...item })),
    chairs: initialDemoState.chairs.map((chair) => ({ ...chair })),
    commissions: initialDemoState.commissions.map((person) => getCommissionProjection({ ...person })),
    bonusTargets: initialDemoState.bonusTargets.map((target) => ({ ...target })),
    dailyCash: initialDemoState.dailyCash.map((point) => ({ ...point })),
  }
}

function readState(): DemoState {
  if (typeof window === 'undefined') {
    return cloneInitialState()
  }

  try {
    const saved = window.localStorage.getItem(storageKey)
    if (!saved) {
      return cloneInitialState()
    }

    const parsed = JSON.parse(saved) as Partial<DemoState>
    const initial = cloneInitialState()

    return {
      fixedCosts: parsed.fixedCosts?.length ? parsed.fixedCosts : initial.fixedCosts,
      variableCosts: parsed.variableCosts?.length ? parsed.variableCosts : initial.variableCosts,
      chairs: parsed.chairs?.length ? parsed.chairs : initial.chairs,
      commissions: parsed.commissions?.length
        ? parsed.commissions.map((person) => getCommissionProjection(person))
        : initial.commissions,
      bonusTargets: parsed.bonusTargets?.length ? parsed.bonusTargets : initial.bonusTargets,
      dailyCash: parsed.dailyCash?.length ? parsed.dailyCash : initial.dailyCash,
    }
  } catch {
    return cloneInitialState()
  }
}

export function useDemoStore() {
  const [state, setState] = useState<DemoState>(() => readState())

  useEffect(() => {
    window.localStorage.setItem(storageKey, JSON.stringify(state))
  }, [state])

  return {
    state,
    setState,
    resetDemo: () => setState(cloneInitialState()),
  }
}

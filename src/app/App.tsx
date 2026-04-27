import { lazy, Suspense, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import AppShell from '../components/layout/AppShell'
import { createDemoStateForFilters, defaultDemoFilters, modules } from '../data/demoData'
import { getDemoFinancialSummary } from '../utils/demoCalculations'
import type { DemoFilters, ModuleKey } from '../types'
import { useDemoStore } from '../state/useDemoStore'

const DashboardView = lazy(() => import('../pages/DashboardView'))
const ManagementView = lazy(() => import('../pages/ManagementView'))
const CostsModule = lazy(() => import('../modules/costs/CostsModule'))
const ChairsModule = lazy(() => import('../modules/chairs/ChairsModule'))
const CommissionsModule = lazy(() => import('../modules/commissions/CommissionsModule'))
const ScheduleBonusModule = lazy(() => import('../modules/scheduleBonus/ScheduleBonusModule'))
const CashFlowModule = lazy(() => import('../modules/cashFlow/CashFlowModule'))
const filtersStorageKey = 'barberos-finance-filters-v1'

function readFilters(): DemoFilters {
  if (typeof window === 'undefined') {
    return defaultDemoFilters
  }

  try {
    const saved = window.localStorage.getItem(filtersStorageKey)

    return saved ? { ...defaultDemoFilters, ...JSON.parse(saved) } : defaultDemoFilters
  } catch {
    return defaultDemoFilters
  }
}

function formatSyncTime(date: Date) {
  return date.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  })
}

function App() {
  const [activeModule, setActiveModule] = useState<ModuleKey>('overview')
  const [filters, setFilters] = useState<DemoFilters>(() => readFilters())
  const [lastSyncLabel, setLastSyncLabel] = useState(() => formatSyncTime(new Date()))
  const { state, setState } = useDemoStore()
  const summary = useMemo(() => getDemoFinancialSummary(state), [state])
  const resetCurrentScenario = (nextFilters = filters) => {
    setState(createDemoStateForFilters(nextFilters))
    setLastSyncLabel(formatSyncTime(new Date()))
  }

  const updateFilters = (nextFilters: DemoFilters) => {
    setFilters(nextFilters)
    window.localStorage.setItem(filtersStorageKey, JSON.stringify(nextFilters))
    resetCurrentScenario(nextFilters)
  }

  const clearFocusAndScenario = () => {
    updateFilters(defaultDemoFilters)
    setActiveModule('overview')
  }

  const content = {
    overview: (
      <DashboardView
        filters={filters}
        state={state}
        summary={summary}
        onSelectModule={setActiveModule}
      />
    ),
    management: (
      <ManagementView
        filters={filters}
        state={state}
        summary={summary}
        setState={setState}
        onSelectModule={setActiveModule}
        resetDemo={resetCurrentScenario}
      />
    ),
    costs: <CostsModule state={state} setState={setState} resetDemo={resetCurrentScenario} />,
    chairs: <ChairsModule state={state} setState={setState} resetDemo={resetCurrentScenario} />,
    commissions: <CommissionsModule state={state} setState={setState} resetDemo={resetCurrentScenario} />,
    scheduleBonus: <ScheduleBonusModule state={state} setState={setState} resetDemo={resetCurrentScenario} />,
    cashFlow: <CashFlowModule state={state} setState={setState} resetDemo={resetCurrentScenario} />,
  } satisfies Record<ModuleKey, ReactNode>

  const active = modules.find((module) => module.key === activeModule) ?? modules[0]

  return (
    <AppShell
      activeModule={activeModule}
      activeTitle={active.label}
      activeDescription={active.description}
      filters={filters}
      lastSyncLabel={lastSyncLabel}
      modules={modules}
      onChangeFilters={updateFilters}
      onRefreshScenario={() => resetCurrentScenario()}
      onClearScenario={clearFocusAndScenario}
      onSelectModule={setActiveModule}
      onOpenDashboard={() => setActiveModule('overview')}
      onOpenManagement={() => setActiveModule('management')}
    >
      <Suspense
        fallback={
          <div className="grid gap-3 md:grid-cols-3">
            <div className="h-32 animate-pulse rounded-lg border border-white/10 bg-white/[0.05]" />
            <div className="h-32 animate-pulse rounded-lg border border-white/10 bg-white/[0.05]" />
            <div className="h-32 animate-pulse rounded-lg border border-white/10 bg-white/[0.05]" />
          </div>
        }
      >
        {content[activeModule]}
      </Suspense>
    </AppShell>
  )
}

export default App

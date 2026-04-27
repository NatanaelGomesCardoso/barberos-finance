import { lazy, Suspense, useMemo, useState } from 'react'
import type { ReactNode } from 'react'
import AppShell from '../components/layout/AppShell'
import { modules } from '../data/demoData'
import { getDemoFinancialSummary } from '../utils/demoCalculations'
import type { ModuleKey } from '../types'
import { useDemoStore } from '../state/useDemoStore'

const DashboardView = lazy(() => import('../pages/DashboardView'))
const ManagementView = lazy(() => import('../pages/ManagementView'))
const CostsModule = lazy(() => import('../modules/costs/CostsModule'))
const ChairsModule = lazy(() => import('../modules/chairs/ChairsModule'))
const CommissionsModule = lazy(() => import('../modules/commissions/CommissionsModule'))
const ScheduleBonusModule = lazy(() => import('../modules/scheduleBonus/ScheduleBonusModule'))
const CashFlowModule = lazy(() => import('../modules/cashFlow/CashFlowModule'))

function App() {
  const [activeModule, setActiveModule] = useState<ModuleKey>('overview')
  const { state, setState, resetDemo } = useDemoStore()
  const summary = useMemo(() => getDemoFinancialSummary(state), [state])

  const content = {
    overview: <DashboardView state={state} summary={summary} onSelectModule={setActiveModule} />,
    management: (
      <ManagementView
        state={state}
        summary={summary}
        setState={setState}
        onSelectModule={setActiveModule}
        resetDemo={resetDemo}
      />
    ),
    costs: <CostsModule state={state} setState={setState} resetDemo={resetDemo} />,
    chairs: <ChairsModule state={state} setState={setState} resetDemo={resetDemo} />,
    commissions: <CommissionsModule state={state} setState={setState} resetDemo={resetDemo} />,
    scheduleBonus: <ScheduleBonusModule state={state} setState={setState} resetDemo={resetDemo} />,
    cashFlow: <CashFlowModule state={state} setState={setState} resetDemo={resetDemo} />,
  } satisfies Record<ModuleKey, ReactNode>

  const active = modules.find((module) => module.key === activeModule) ?? modules[0]

  return (
    <AppShell
      activeModule={activeModule}
      activeTitle={active.label}
      activeDescription={active.description}
      modules={modules}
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

import { useState } from 'react'
import { motion, useReducedMotion } from 'framer-motion'
import {
  CalendarDays,
  ChevronRight,
  LayoutDashboard,
  PanelLeftClose,
  PanelLeftOpen,
  SlidersHorizontal,
  Sparkles,
  TimerReset,
  X,
} from 'lucide-react'
import type { ReactNode } from 'react'
import type { DemoFilters, ModuleKey, NavModule } from '../../types'
import { periodScenarios, unitScenarios } from '../../data/demoData'
import appBackground from '../../assets/premium/barberos-app-background-grid.webp'
import goldEmblem from '../../assets/premium/barberos-gold-emblem-alpha.webp'
import heroBanner from '../../assets/premium/barberos-hero-banner-ambient.webp'
import sidebarAmbient from '../../assets/premium/barberos-sidebar-ambient-scene.webp'

interface AppShellProps {
  activeModule: ModuleKey
  activeTitle: string
  activeDescription: string
  filters: DemoFilters
  lastSyncLabel: string
  modules: NavModule[]
  onChangeFilters: (filters: DemoFilters) => void
  onRefreshScenario: () => void
  onClearScenario: () => void
  onSelectModule: (module: ModuleKey) => void
  onOpenDashboard: () => void
  onOpenManagement: () => void
  children: ReactNode
}

export default function AppShell({
  activeModule,
  activeTitle,
  activeDescription,
  filters,
  lastSyncLabel,
  modules,
  onChangeFilters,
  onRefreshScenario,
  onClearScenario,
  onSelectModule,
  onOpenDashboard,
  onOpenManagement,
  children,
}: AppShellProps) {
  const [isSidebarCompact, setIsSidebarCompact] = useState(false)
  const shouldReduceMotion = useReducedMotion()
  const businessModules = modules.filter(
    (module) => module.key !== 'overview' && module.key !== 'management',
  )
  const isDashboard = activeModule === 'overview'
  const isManagement = activeModule === 'management'

  return (
    <div
      className="min-h-screen text-stone-100"
      style={{
        backgroundImage: `linear-gradient(135deg, rgba(7, 8, 7, 0.94), rgba(8, 10, 9, 0.86) 42%, rgba(7, 8, 7, 0.96)), url(${appBackground})`,
        backgroundAttachment: 'fixed',
        backgroundPosition: 'center',
        backgroundSize: 'cover',
      }}
    >
      <div className="mx-auto flex min-h-screen w-full max-w-[1368px] flex-col lg:flex-row">
        <aside
          className={`relative isolate overflow-hidden border-b border-white/10 bg-obsidian-950/92 px-4 py-3 shadow-[18px_0_60px_rgba(0,0,0,0.34)] backdrop-blur-xl transition-[width] duration-300 lg:sticky lg:top-0 lg:h-screen lg:border-b-0 lg:border-r lg:px-3 lg:py-4 ${
            isSidebarCompact ? 'lg:w-[88px]' : 'lg:w-[204px] xl:w-[214px]'
          }`}
        >
          <div className="pointer-events-none absolute inset-0 -z-20 hidden bg-[linear-gradient(180deg,rgba(13,16,15,0.98),rgba(7,8,7,0.92)_38%,rgba(7,8,7,0.48)_100%)] lg:block" />
          <div className="pointer-events-none absolute inset-x-0 bottom-0 -z-10 hidden h-[360px] lg:block" aria-hidden="true">
            <img
              src={sidebarAmbient}
              alt=""
              className="h-full w-full object-cover object-bottom opacity-[0.72] [mask-image:linear-gradient(to_top,black_0%,black_58%,transparent_100%)]"
              loading="eager"
            />
            <span className="absolute inset-0 bg-gradient-to-t from-black/28 via-obsidian-950/40 to-obsidian-950" />
            <span className="absolute inset-0 bg-gradient-to-r from-black/5 via-transparent to-black/70" />
          </div>
          <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 hidden w-full bg-[radial-gradient(circle_at_16%_82%,rgba(217,164,65,0.22),transparent_13rem)] lg:block" />
          <div className="flex items-center justify-between gap-3 lg:block">
            <button
              type="button"
              onClick={() => onSelectModule('overview')}
              className={`relative z-10 flex min-w-0 items-center gap-3 rounded-lg text-left transition hover:opacity-90 ${
                isSidebarCompact ? 'lg:justify-center' : ''
              }`}
              aria-label="Abrir painel geral"
            >
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-brass-400/35 bg-black/45 shadow-brass">
                <img src={goldEmblem} alt="" className="h-7 w-7 object-contain" aria-hidden="true" />
              </span>
              <span className={`min-w-0 ${isSidebarCompact ? 'lg:hidden' : ''}`}>
                <span className="block text-sm font-semibold uppercase leading-4 tracking-[0.02em] text-stone-50">
                  BarberOS
                </span>
                <span className="block text-[11px] font-semibold uppercase tracking-[0.18em] text-brass-300">
                  Finance
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenManagement}
              className={`relative z-10 hidden items-center gap-2 rounded-lg border border-brass-300/20 bg-brass-300/10 px-3 py-2 text-[11px] font-medium text-brass-200 transition hover:border-brass-300/40 hover:bg-brass-300/14 sm:flex lg:mt-5 lg:flex ${
                isSidebarCompact ? 'lg:mx-auto lg:w-10 lg:justify-center lg:px-0' : ''
              }`}
              aria-label="Abrir operação simulada"
            >
              <Sparkles size={15} />
              <span className={isSidebarCompact ? 'lg:hidden' : ''}>Operação simulada</span>
            </button>
          </div>

          <div className={`relative z-10 mt-4 grid grid-cols-2 gap-2 lg:mt-6 ${isSidebarCompact ? 'lg:grid-cols-1' : ''}`}>
            <button
              type="button"
              onClick={onOpenDashboard}
              className={`rounded-lg border px-3 py-2 text-left transition ${
                isDashboard
                  ? 'border-brass-300/46 bg-brass-300/13 text-stone-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                  : 'border-white/8 bg-white/[0.032] text-stone-400 hover:border-white/18 hover:text-stone-100'
              } ${isSidebarCompact ? 'lg:grid lg:h-11 lg:place-items-center lg:px-0' : ''}`}
            >
              <LayoutDashboard className={`hidden ${isSidebarCompact ? 'lg:block' : ''}`} size={17} />
              <span className={`block text-sm font-semibold ${isSidebarCompact ? 'lg:hidden' : ''}`}>Dashboard</span>
              <span className={`block text-[11px] text-stone-500 ${isSidebarCompact ? 'lg:hidden' : ''}`}>Visualização</span>
            </button>
            <button
              type="button"
              onClick={onOpenManagement}
              className={`rounded-lg border px-3 py-2 text-left transition ${
                isManagement
                  ? 'border-brass-300/46 bg-brass-300/13 text-stone-50 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]'
                  : 'border-white/8 bg-white/[0.032] text-stone-400 hover:border-white/18 hover:text-stone-100'
              } ${isSidebarCompact ? 'lg:grid lg:h-11 lg:place-items-center lg:px-0' : ''}`}
            >
              <SlidersHorizontal className={`hidden ${isSidebarCompact ? 'lg:block' : ''}`} size={17} />
              <span className={`block text-sm font-semibold ${isSidebarCompact ? 'lg:hidden' : ''}`}>Gestão</span>
              <span className={`block text-[11px] text-stone-500 ${isSidebarCompact ? 'lg:hidden' : ''}`}>Editar dados</span>
            </button>
          </div>

          <nav className="relative z-10 mt-3 flex max-w-full gap-2 overflow-x-auto pb-1 lg:mt-4 lg:flex-col lg:overflow-visible lg:pb-0">
            {businessModules.map((module) => {
              const Icon = module.icon
              const isActive = activeModule === module.key

              return (
                <button
                  key={module.key}
                  type="button"
                  onClick={() => onSelectModule(module.key)}
                  className={`group flex min-w-[160px] items-center justify-between gap-3 rounded-lg border px-3 py-2.5 text-left transition lg:min-w-0 ${
                    isActive
                      ? 'border-brass-300/42 bg-brass-300/12 text-stone-50 shadow-[0_14px_36px_rgba(0,0,0,0.28)]'
                      : 'border-white/8 bg-black/24 text-stone-400 hover:border-white/18 hover:bg-white/[0.055] hover:text-stone-100'
                  } ${isSidebarCompact ? 'lg:justify-center lg:px-0' : ''}`}
                  title={module.label}
                >
                  <span className={`flex min-w-0 items-center gap-3 ${isSidebarCompact ? 'lg:min-w-0' : ''}`}>
                    <span
                      className="grid h-9 w-9 shrink-0 place-items-center rounded-md border"
                      style={{
                        color: module.accent,
                        borderColor: `${module.accent}42`,
                        backgroundColor: `${module.accent}14`,
                      }}
                    >
                      <Icon size={18} strokeWidth={1.9} />
                    </span>
                    <span className={`min-w-0 lg:max-w-[118px] ${isSidebarCompact ? 'lg:hidden' : ''}`}>
                      <span className="block truncate text-sm font-semibold lg:hidden">
                        {module.shortLabel}
                      </span>
                      <span className="hidden text-sm font-semibold leading-4 lg:line-clamp-2">
                        {module.shortLabel}
                      </span>
                      <span className="hidden truncate text-xs text-stone-500 lg:block">
                        {module.description}
                      </span>
                    </span>
                  </span>
                  <ChevronRight
                    className={`hidden shrink-0 transition lg:block ${
                      isSidebarCompact ? 'lg:hidden' : ''
                    } ${isActive ? 'translate-x-0 opacity-100' : '-translate-x-1 opacity-0 group-hover:translate-x-0 group-hover:opacity-60'}`}
                    size={16}
                  />
                </button>
              )
            })}
          </nav>

          <div className="relative z-10 mt-6 hidden lg:block lg:min-h-[122px] xl:min-h-[150px]">
            <button
              type="button"
              onClick={() => setIsSidebarCompact((current) => !current)}
              className="absolute bottom-0 left-1/2 grid h-8 w-8 -translate-x-1/2 place-items-center rounded-full border border-white/10 bg-black/40 text-stone-400 shadow-[0_10px_28px_rgba(0,0,0,0.35)] backdrop-blur transition hover:border-brass-300/35 hover:text-brass-300"
              aria-label={isSidebarCompact ? 'Expandir sidebar' : 'Compactar sidebar'}
            >
              {isSidebarCompact ? <PanelLeftOpen size={16} /> : <PanelLeftClose size={16} />}
            </button>
          </div>
        </aside>

        <main className="min-w-0 flex-1 px-3 py-4 sm:px-5 lg:px-4 lg:py-4 xl:px-5">
          <header className="relative mb-4 flex flex-col gap-3 overflow-hidden rounded-lg border border-white/10 bg-obsidian-900/76 p-3.5 shadow-panel backdrop-blur-xl xl:flex-row xl:items-center xl:justify-between">
            <img
              src={heroBanner}
              alt=""
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-[0.26]"
            />
            <span className="pointer-events-none absolute inset-0 bg-[linear-gradient(90deg,rgba(13,16,15,0.94),rgba(13,16,15,0.72)_54%,rgba(13,16,15,0.86))]" />
            <span className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-brass-300/35 to-transparent" />

            <div className="relative min-w-0">
              <p className="text-[11px] font-semibold uppercase tracking-[0.08em] text-brass-300">
                Gestão estratégica para barbearias que querem crescer com controle.
              </p>
              <h1 className="mt-1 text-2xl font-semibold leading-tight text-stone-50 sm:text-[2rem]">
                {activeTitle}
              </h1>
              <p className="mt-1 max-w-3xl text-sm leading-5 text-stone-400">
                {activeDescription}
              </p>
            </div>

            <div className="relative grid gap-2 sm:grid-cols-[1fr_1fr_auto] xl:w-[548px]">
              <label className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-black/42 px-3 py-2 text-xs text-stone-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur">
                <SlidersHorizontal size={15} className="shrink-0 text-brass-300" />
                <select
                  value={filters.unit}
                  onChange={(event) =>
                    onChangeFilters({
                      ...filters,
                      unit: event.target.value as DemoFilters['unit'],
                    })
                  }
                  className="min-w-0 flex-1 bg-transparent text-stone-200 outline-none"
                  aria-label="Unidade"
                >
                  {unitScenarios.map((unit) => (
                    <option key={unit.id} value={unit.id}>
                      {unit.label}
                    </option>
                  ))}
                </select>
              </label>

              <label className="flex min-w-0 items-center gap-2 rounded-lg border border-white/10 bg-black/42 px-3 py-2 text-xs text-stone-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur">
                <CalendarDays size={15} className="shrink-0 text-brass-300" />
                <select
                  value={filters.period}
                  onChange={(event) =>
                    onChangeFilters({
                      ...filters,
                      period: event.target.value as DemoFilters['period'],
                    })
                  }
                  className="min-w-0 flex-1 bg-transparent text-stone-200 outline-none"
                  aria-label="Período"
                >
                  {periodScenarios.map((period) => (
                    <option key={period.id} value={period.id}>
                      {period.label}
                    </option>
                  ))}
                </select>
              </label>

              <div className="flex items-center justify-between gap-2 rounded-lg border border-white/10 bg-black/42 px-3 py-2 text-xs text-stone-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)] backdrop-blur">
                <TimerReset size={15} className="text-brass-300" />
                <button
                  type="button"
                  onClick={onRefreshScenario}
                  className="min-w-0 flex-1 truncate text-left transition hover:text-stone-100"
                >
                  {shouldReduceMotion ? 'Movimento reduzido' : `Recarregar ${lastSyncLabel}`}
                </button>
                <button
                  type="button"
                  onClick={onClearScenario}
                  className="grid h-6 w-6 place-items-center rounded-full bg-white/8 text-stone-400 transition hover:text-stone-100"
                  aria-label="Limpar cenário e foco"
                >
                  <X size={13} />
                </button>
              </div>
            </div>
          </header>

          <motion.div
            key={activeModule}
            initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
            animate={shouldReduceMotion ? undefined : { opacity: 1, y: 0 }}
            transition={{ duration: 0.28, ease: 'easeOut' }}
          >
            {children}
          </motion.div>
        </main>
      </div>
    </div>
  )
}

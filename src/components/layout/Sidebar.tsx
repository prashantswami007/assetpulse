import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  Layers,
  Cog,
  BarChart3,
  Wrench,
  FileBarChart,
  Orbit,
  Settings,
  ChevronsLeft,
  ChevronsRight,
  Activity,
} from 'lucide-react';
import { useUIStore } from '@/store/uiStore';
import { cn } from '@/lib/utils';
import { Tooltip, TooltipContent, TooltipTrigger, TooltipProvider } from '@/components/ui/tooltip';

interface NavItem {
  label: string;
  to: string;
  icon: React.ComponentType<{ className?: string }>;
}

const NAV_ITEMS: NavItem[] = [
  { label: 'Dashboard', to: '/', icon: LayoutDashboard },
  { label: 'Fleet Overview', to: '/fleet', icon: Layers },
  { label: 'Assets', to: '/assets', icon: Cog },
  { label: 'Analytics', to: '/analytics', icon: BarChart3 },
  { label: 'Maintenance', to: '/maintenance', icon: Wrench },
  { label: 'Reports', to: '/reports', icon: FileBarChart },
  { label: 'Digital Twin', to: '/digital-twin', icon: Orbit },
];

export function Sidebar() {
  const collapsed = useUIStore((s) => s.sidebarCollapsed);
  const toggle = useUIStore((s) => s.toggleSidebar);
  const mobileOpen = useUIStore((s) => s.mobileSidebarOpen);
  const closeMobile = useUIStore((s) => s.closeMobileSidebar);

  return (
    <TooltipProvider delayDuration={200}>
      {mobileOpen && (
        <div
          onClick={closeMobile}
          className="fixed inset-0 z-40 bg-navy-950/50 backdrop-blur-[1px] lg:hidden"
        />
      )}
      <aside
        className={cn(
          'no-print fixed inset-y-0 left-0 z-50 flex h-screen w-[248px] shrink-0 flex-col border-r border-border bg-navy-950 transition-transform duration-200 ease-out',
          'lg:sticky lg:top-0 lg:z-auto lg:translate-x-0 lg:transition-[width]',
          mobileOpen ? 'translate-x-0' : '-translate-x-full',
          collapsed ? 'lg:w-[76px]' : 'lg:w-[248px]'
        )}
      >
        {/* Brand mark */}
        <div className={cn('flex h-16 items-center border-b border-white/10 px-4', collapsed && 'lg:justify-center lg:px-0')}>
          <div className="flex items-center gap-2.5 overflow-hidden">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-brand-500">
              <Activity className="h-4.5 w-4.5 text-white" strokeWidth={2.4} />
            </div>
            <div className={cn('leading-tight', collapsed && 'lg:hidden')}>
              <p className="text-[13.5px] font-semibold text-white tracking-tight">AssetPulse</p>
              <p className="text-[10.5px] text-slate-400 -mt-0.5">by L&amp;T CarbonLite</p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 overflow-y-auto scrollbar-thin py-3">
          <ul className="flex flex-col gap-0.5 px-3">
            {NAV_ITEMS.map((item) => (
              <li key={item.to}>
                {collapsed ? (
                  <Tooltip>
                    <TooltipTrigger asChild>
                      <NavLink
                        to={item.to}
                        end={item.to === '/'}
                        onClick={closeMobile}
                        className={({ isActive }) =>
                          cn(
                            'flex h-10 items-center gap-3 rounded-[8px] px-3 text-sm font-medium text-slate-400 transition-colors lg:mx-auto lg:w-10 lg:justify-center lg:px-0',
                            isActive
                              ? 'bg-brand-500 text-white'
                              : 'hover:bg-white/5 hover:text-white'
                          )
                        }
                      >
                        <item.icon className="h-[18px] w-[18px] shrink-0" />
                        <span className="lg:hidden">{item.label}</span>
                      </NavLink>
                    </TooltipTrigger>
                    <TooltipContent side="right" className="hidden lg:block">{item.label}</TooltipContent>
                  </Tooltip>
                ) : (
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    onClick={closeMobile}
                    className={({ isActive }) =>
                      cn(
                        'flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium transition-colors',
                        isActive
                          ? 'bg-brand-500 text-white shadow-sm'
                          : 'text-slate-400 hover:bg-white/5 hover:text-white'
                      )
                    }
                  >
                    <item.icon className="h-[18px] w-[18px] shrink-0" />
                    <span className="truncate">{item.label}</span>
                  </NavLink>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className="border-t border-white/10 p-3">
          {collapsed ? (
            <Tooltip>
              <TooltipTrigger asChild>
                <NavLink
                  to="/settings"
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    cn(
                      'flex h-10 items-center gap-3 rounded-[8px] px-3 text-sm font-medium text-slate-400 transition-colors lg:mx-auto lg:w-10 lg:justify-center lg:px-0',
                      isActive ? 'bg-brand-500 text-white' : 'hover:bg-white/5 hover:text-white'
                    )
                  }
                >
                  <Settings className="h-[18px] w-[18px] shrink-0" />
                  <span className="lg:hidden">Settings</span>
                </NavLink>
              </TooltipTrigger>
              <TooltipContent side="right" className="hidden lg:block">Settings</TooltipContent>
            </Tooltip>
          ) : (
            <NavLink
              to="/settings"
              onClick={closeMobile}
              className={({ isActive }) =>
                cn(
                  'flex items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium transition-colors',
                  isActive ? 'bg-brand-500 text-white shadow-sm' : 'text-slate-400 hover:bg-white/5 hover:text-white'
                )
              }
            >
              <Settings className="h-[18px] w-[18px] shrink-0" />
              <span>Settings</span>
            </NavLink>
          )}

          <button
            onClick={toggle}
            className={cn(
              'mt-2 hidden w-full items-center gap-3 rounded-[8px] px-3 py-2.5 text-sm font-medium text-slate-400 transition-colors hover:bg-white/5 hover:text-white lg:flex',
              collapsed && 'justify-center px-0'
            )}
          >
            {collapsed ? <ChevronsRight className="h-[18px] w-[18px]" /> : <ChevronsLeft className="h-[18px] w-[18px]" />}
            {!collapsed && <span>Collapse</span>}
          </button>
        </div>
      </aside>
    </TooltipProvider>
  );
}

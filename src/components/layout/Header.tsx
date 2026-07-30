import { Bell, ChevronDown, Factory, Clock3, RefreshCcw, LogOut, UserCog, HelpCircle, Menu } from 'lucide-react';
import { useClock } from '@/hooks/useClock';
import { useAlerts, usePlantContext } from '@/hooks/useAssets';
import { useUIStore } from '@/store/uiStore';
import { timeAgo } from '@/lib/utils';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { Badge } from '@/components/ui/badge';
import { Separator } from '@/components/ui/separator';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import ltLogo from '@/assets/lt-logo.png';

const severityDot: Record<string, string> = {
  critical: 'bg-critical-500',
  warning: 'bg-amber-500',
  info: 'bg-brand-500',
  resolved: 'bg-success-500',
};

export function Header() {
  const now = useClock();
  const { data: plant } = usePlantContext();
  const { data: alerts } = useAlerts();
  const toggleMobileSidebar = useUIStore((s) => s.toggleMobileSidebar);

  const activeAlerts = (alerts ?? []).filter((a) => a.severity !== 'resolved');

  const timeStr = now.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  });
  const dateStr = now.toLocaleDateString('en-IN', {
    weekday: 'short',
    day: '2-digit',
    month: 'short',
  });

  return (
    <header className="no-print sticky top-0 z-40 flex h-16 items-center gap-4 border-b border-border bg-white px-5">
      <button
        onClick={toggleMobileSidebar}
        className="flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-muted transition-colors hover:bg-surface-100 lg:hidden"
        aria-label="Toggle navigation"
      >
        <Menu className="h-[18px] w-[18px]" />
      </button>

      {/* Logo + platform identity */}
      <div className="flex items-center gap-3 min-w-0">
        <img src={ltLogo} alt="L&T" className="h-8 w-8 shrink-0 rounded-full" />
        <div className="hidden md:block leading-tight min-w-0">
          <p className="text-[13px] font-semibold text-ink tracking-tight truncate">
            L&amp;T CarbonLite Solutions
          </p>
          <p className="text-[11px] text-ink-soft truncate">Digital Asset Performance Management Platform</p>
        </div>
      </div>

      <Separator orientation="vertical" className="hidden lg:block h-8" />

      {/* Plant / shift context */}
      <div className="hidden lg:flex items-center gap-4 min-w-0">
        <div className="flex items-center gap-2 min-w-0">
          <Factory className="h-4 w-4 text-ink-soft shrink-0" />
          <div className="leading-tight min-w-0">
            <p className="text-xs font-medium text-ink truncate max-w-[220px]">
              {plant?.plantName ?? 'Loading plant\u2026'}
            </p>
            <p className="text-[11px] text-ink-soft">{plant?.shift} &middot; {plant?.shiftWindow}</p>
          </div>
        </div>
      </div>

      <div className="flex-1" />

      {/* Clock */}
      <div className="hidden sm:flex items-center gap-2 rounded-[8px] border border-border bg-surface px-3 py-1.5">
        <Clock3 className="h-3.5 w-3.5 text-ink-soft" />
        <span className="font-tabular text-sm font-medium text-ink">{timeStr}</span>
        <span className="text-[11px] text-ink-soft">{dateStr}</span>
      </div>

      {/* Sync status */}
      <div className="hidden xl:flex items-center gap-1.5 text-[11px] text-ink-soft">
        <RefreshCcw className="h-3 w-3" />
        <span>Synced {plant ? timeAgo(new Date(plant.lastSyncIso)) : '\u2026'}</span>
      </div>

      {/* Notifications */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="relative flex h-9 w-9 items-center justify-center rounded-[8px] text-ink-muted transition-colors hover:bg-surface-100">
            <Bell className="h-[18px] w-[18px]" />
            {activeAlerts.length > 0 && (
              <span className="absolute right-1.5 top-1.5 flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-critical-500 opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-critical-500" />
              </span>
            )}
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[340px]">
          <DropdownMenuLabel className="flex items-center justify-between">
            <span>Alert Center</span>
            <Badge variant="critical">{activeAlerts.length} active</Badge>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <div className="max-h-[320px] overflow-y-auto scrollbar-thin flex flex-col gap-0.5">
            {(alerts ?? []).slice(0, 6).map((alert) => (
              <div key={alert.id} className="flex gap-2.5 rounded-md px-2.5 py-2 hover:bg-surface-100">
                <span className={`mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full ${severityDot[alert.severity]}`} />
                <div className="min-w-0">
                  <p className="text-xs font-medium text-ink leading-snug">{alert.assetTag}</p>
                  <p className="text-[11.5px] text-ink-soft leading-snug">{alert.message}</p>
                  <p className="text-[10.5px] text-ink-soft/70 mt-0.5">{timeAgo(new Date(alert.timestamp))}</p>
                </div>
              </div>
            ))}
          </div>
        </DropdownMenuContent>
      </DropdownMenu>

      {/* Engineer profile */}
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <button className="flex items-center gap-2 rounded-[8px] pl-1 pr-2 py-1 hover:bg-surface-100 transition-colors">
            <Avatar className="h-7 w-7">
              <AvatarFallback>
                {plant?.engineerName
                  ?.split(' ')
                  .map((n) => n[0])
                  .join('') ?? 'AK'}
              </AvatarFallback>
            </Avatar>
            <div className="hidden sm:block text-left leading-tight">
              <p className="text-xs font-medium text-ink">{plant?.engineerName ?? 'Engineer'}</p>
              <p className="text-[10.5px] text-ink-soft">{plant?.engineerRole}</p>
            </div>
            <ChevronDown className="h-3.5 w-3.5 text-ink-soft hidden sm:block" />
          </button>
        </DropdownMenuTrigger>
        <DropdownMenuContent align="end" className="w-[220px]">
          <DropdownMenuLabel>{plant?.engineerName ?? 'Engineer'}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem>
            <UserCog className="h-4 w-4" /> Account settings
          </DropdownMenuItem>
          <DropdownMenuItem>
            <HelpCircle className="h-4 w-4" /> Help &amp; documentation
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem className="text-critical-600">
            <LogOut className="h-4 w-4" /> Sign out
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </header>
  );
}

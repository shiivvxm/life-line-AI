import { Link, useLocation } from "@tanstack/react-router";
import { Activity, Ambulance, Building2, HeartPulse, Radio, Shield, Users, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface NavItem {
  to: string;
  label: string;
  icon: LucideIcon;
}

const NAV: NavItem[] = [
  { to: "/command", label: "Control Center", icon: Shield },
  { to: "/citizen", label: "Citizen SOS", icon: HeartPulse },
  { to: "/ambulance", label: "Ambulance", icon: Ambulance },
  { to: "/hospital", label: "Hospital", icon: Building2 },
  { to: "/volunteer", label: "Volunteers", icon: Users },
  { to: "/tracking", label: "Live Tracking", icon: Radio },
  { to: "/analytics", label: "Analytics", icon: Activity },
];

export function AppShell({ children, title, subtitle, actions }: { children: ReactNode; title: string; subtitle?: string; actions?: ReactNode }) {
  const location = useLocation();
  return (
    <div className="min-h-screen text-foreground bg-background">
      <aside className="fixed inset-y-0 left-0 z-30 hidden w-64 flex-col border-r border-border/60 bg-secondary/80 backdrop-blur-md lg:flex">
        <Link to="/" className="flex items-center gap-2 px-6 py-5 border-b border-border/60">
          <div className="grid h-9 w-9 place-items-center rounded-lg bg-gradient-emergency glow-emergency">
            <HeartPulse className="h-5 w-5 text-primary-foreground" />
          </div>
          <div className="leading-tight">
            <div className="font-bold tracking-tight text-foreground">LifeLine AI</div>
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-semibold">Every Second Counts</div>
          </div>
        </Link>
        <nav className="flex-1 overflow-y-auto p-3">
          {NAV.map((n) => {
            const active = location.pathname === n.to;
            return (
              <Link key={n.to} to={n.to} className={cn(
                "mb-1 flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm transition-colors",
                active ? "bg-primary/10 text-primary border border-primary/20 font-semibold" : "text-muted-foreground hover:bg-muted/40 hover:text-foreground"
              )}>
                <n.icon className="h-4 w-4 shrink-0" />
                <span className="truncate">{n.label}</span>
                {active && <span className="ml-auto h-2 w-2 rounded-full bg-primary pulse-emergency" />}
              </Link>
            );
          })}
        </nav>
        <div className="p-4 border-t border-border/60 text-xs text-muted-foreground">
          <div className="flex items-center gap-2 font-medium">
            <span className="h-2 w-2 rounded-full bg-success animate-pulse" />
            System online · 99.98%
          </div>
        </div>
      </aside>

      <div className="lg:pl-64">
        <header className="sticky top-0 z-20 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-4 border-b border-border/60 bg-white/80 backdrop-blur-md px-4 py-4 sm:px-8">
          <div className="min-w-0">
            <h1 className="truncate text-xl font-bold tracking-tight sm:text-2xl text-foreground">{title}</h1>
            {subtitle && <p className="truncate text-sm text-muted-foreground">{subtitle}</p>}
          </div>
          <div className="flex shrink-0 items-center gap-2">{actions}</div>
        </header>
        <main className="p-4 sm:p-8 fade-up bg-background">{children}</main>
      </div>
    </div>
  );
}

export function StatCard({ label, value, hint, icon: Icon, accent = "default" }: {
  label: string; value: string | number; hint?: string; icon?: LucideIcon;
  accent?: "default" | "emergency" | "medical" | "success" | "warning";
}) {
  const accentMap = {
    default: "from-secondary to-secondary/50 border-border",
    emergency: "from-primary/10 to-primary/2 border-primary/10",
    medical: "from-medical/10 to-medical/2 border-medical/10",
    success: "from-success/10 to-success/2 border-success/10",
    warning: "from-warning/10 to-warning/2 border-warning/10",
  } as const;
  return (
    <div className={cn("relative overflow-hidden rounded-2xl border bg-white p-5 shadow-sm hover:shadow-md transition-shadow", accentMap[accent])}>
      <div className="flex items-start justify-between">
        <div className="min-w-0">
          <p className="text-xs uppercase tracking-wider text-muted-foreground font-semibold">{label}</p>
          <p className="mt-2 text-3xl font-bold tabular-nums tracking-tight text-foreground">{value}</p>
          {hint && <p className="mt-1 text-xs text-muted-foreground">{hint}</p>}
        </div>
        {Icon && <Icon className={cn("h-5 w-5", 
          accent === "emergency" ? "text-primary" :
          accent === "medical" ? "text-medical" :
          accent === "success" ? "text-success" :
          accent === "warning" ? "text-warning" : "text-muted-foreground"
        )} />}
      </div>
    </div>
  );
}

export function SectionCard({ title, description, children, actions }: { title: string; description?: string; children: ReactNode; actions?: ReactNode }) {
  return (
    <section className="rounded-2xl border border-border/80 bg-white p-5 shadow-sm">
      <div className="mb-4 grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3">
        <div className="min-w-0">
          <h2 className="truncate text-base font-bold text-foreground">{title}</h2>
          {description && <p className="truncate text-xs text-muted-foreground font-medium">{description}</p>}
        </div>
        {actions && <div className="shrink-0">{actions}</div>}
      </div>
      {children}
    </section>
  );
}

export function SeverityBadge({ severity }: { severity: "critical" | "high" | "medium" | "low" }) {
  const map = {
    critical: "bg-primary/10 text-primary border-primary/20",
    high: "bg-warning/10 text-warning border-warning/20",
    medium: "bg-medical/10 text-medical border-medical/20",
    low: "bg-success/10 text-success border-success/20",
  } as const;
  return <span className={cn("inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] uppercase tracking-wider font-semibold", map[severity])}>
    <span className="h-1.5 w-1.5 rounded-full bg-current" />{severity}
  </span>;
}

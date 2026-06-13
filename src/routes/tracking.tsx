import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { Ambulance, Building2, CheckCircle2, HeartPulse, Radio, Siren, Zap } from "lucide-react";
import { AppShell, SectionCard } from "@/components/app-shell";
import { LiveMap } from "@/components/live-map";

export const Route = createFileRoute("/tracking")({
  head: () => ({ meta: [{ title: "Live Tracking · LifeLine AI" }] }),
  component: Tracking,
});

const STEPS = [
  { icon: HeartPulse, title: "Incident created", desc: "Citizen SOS · EMG-1003 · Sector 9", t: "00:00" },
  { icon: Siren, title: "Ambulance assigned", desc: "AMB-104 · AI score 96 · ETA 4m 12s", t: "00:08" },
  { icon: Zap, title: "Green corridor activated", desc: "6 traffic signals synchronized", t: "00:24" },
  { icon: Ambulance, title: "Ambulance en-route", desc: "Avg speed 64 km/h · live telemetry", t: "00:52" },
  { icon: Building2, title: "Hospital alerted", desc: "Apollo · ER bay 3 · cardiac team standby", t: "02:14" },
  { icon: CheckCircle2, title: "Patient admitted", desc: "Handover completed · vitals stable", t: "09:47" },
];

function Tracking() {
  const [active, setActive] = useState(2);
  useEffect(() => { const id = setInterval(() => setActive(a => Math.min(STEPS.length - 1, a + 1)), 2400); return () => clearInterval(id); }, []);

  return (
    <AppShell title="Real-Time Tracking" subtitle="End-to-end visibility from incident to admission" actions={
      <span className="rounded-full border border-accent/40 bg-accent/10 px-3 py-1 text-xs text-accent"><Radio className="inline h-3 w-3 mr-1" /> EMG-1003</span>
    }>
      <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
        <SectionCard title="Mission map" description="Citizen → Ambulance → Signals → Hospital">
          <LiveMap className="h-[500px]" showCorridor
            route={{ from: [12, 80], via: [[30, 65], [50, 50], [68, 35]], to: [85, 15] }}
            markers={[
              { id: "c", type: "emergency", x: 12, y: 80, label: "Citizen", active: true },
              { id: "a", type: "ambulance", x: [20,30,45,60,72,82][active] ?? 82, y: [75,68,55,42,28,18][active] ?? 18, label: "AMB-104", active: true },
              { id: "s1", type: "signal", x: 30, y: 65 },
              { id: "s2", type: "signal", x: 50, y: 50 },
              { id: "s3", type: "signal", x: 68, y: 35 },
              { id: "h", type: "hospital", x: 85, y: 15, label: "Apollo", active: active >= 4 },
            ]}
          />
        </SectionCard>

        <SectionCard title="Mission timeline" description="Each step is logged with timestamp for audit">
          <ol className="relative space-y-4 pl-8">
            <div className="absolute left-3 top-2 bottom-2 w-px bg-border" />
            {STEPS.map((s, i) => {
              const done = i <= active;
              const cur = i === active;
              return (
                <li key={s.title} className="relative">
                  <div className={`absolute -left-8 top-0 grid h-6 w-6 place-items-center rounded-full border-2 ${done ? "border-success bg-success/20 text-success" : "border-border bg-card text-muted-foreground"} ${cur ? "pulse-emergency" : ""}`}>
                    <s.icon className="h-3 w-3" />
                  </div>
                  <div className={`rounded-xl border p-3 ${done ? "border-success/30 bg-success/5" : "border-border/60 bg-background/40"}`}>
                    <div className="flex items-center justify-between">
                      <div className="text-sm font-semibold">{s.title}</div>
                      <div className="font-mono text-[10px] text-muted-foreground">T+{s.t}</div>
                    </div>
                    <div className="mt-0.5 text-xs text-muted-foreground">{s.desc}</div>
                  </div>
                </li>
              );
            })}
          </ol>
        </SectionCard>
      </div>
    </AppShell>
  );
}

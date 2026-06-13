import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { 
  Activity, Ambulance, Brain, Building2, HeartPulse, Shield, 
  Siren, Timer, Users, Zap, CheckCircle2, AlertTriangle, 
  Wifi, ShieldAlert, ChevronRight, BarChart3 
} from "lucide-react";
import { AppShell, SectionCard, SeverityBadge, StatCard } from "@/components/app-shell";
import { LiveMap, type MapMarker } from "@/components/live-map";

export const Route = createFileRoute("/command")({
  head: () => ({ 
    meta: [
      { title: "Metropolitan Command Center · LifeLine AI" },
      { name: "description", content: "Metropolitan grid management control console for municipal emergency services." }
    ] 
  }),
  component: CommandCenter,
});

interface ActiveIncident {
  id: string;
  type: string;
  severity: "critical" | "high" | "medium" | "low";
  location: string;
  victims: number;
  reportedAt: string;
  status: "active" | "dispatched" | "en-route" | "arrived" | "resolved";
  assignedUnit?: string;
  eta?: string;
}

function CommandCenter() {
  const [pulse, setPulse] = useState(0);
  const [incidents, setIncidents] = useState<ActiveIncident[]>([
    { id: "EMG-1258", type: "Cardiac Distress", severity: "critical", location: "Sector 62, Noida", victims: 1, reportedAt: "2 min ago", status: "en-route", assignedUnit: "AMB-1083", eta: "4m" },
    { id: "EMG-1262", type: "Road Traffic Accident", severity: "high", location: "NH-24 near Hindon Bridge", victims: 2, reportedAt: "5 min ago", status: "dispatched", assignedUnit: "AMB-1094", eta: "8m" },
    { id: "EMG-1268", type: "Acute Neuro Stroke", severity: "critical", location: "Indirapuram Market", victims: 1, reportedAt: "8 min ago", status: "active" },
    { id: "EMG-1271", type: "Severe Burn Injury", severity: "high", location: "Vasundhara Sector 4", victims: 1, reportedAt: "12 min ago", status: "active" },
    { id: "EMG-1250", type: "Construction Trauma Fall", severity: "critical", location: "Sector 71, Noida", victims: 1, reportedAt: "18 min ago", status: "arrived", assignedUnit: "AMB-1022", eta: "0m" },
    { id: "EMG-1244", type: "Respiratory Arrest", severity: "medium", location: "Vaishali Grid", victims: 1, reportedAt: "24 min ago", status: "resolved", assignedUnit: "AMB-1044" }
  ]);

  const [ambulances, setAmbulances] = useState([
    { id: "AMB-1083", callsign: "Unit A-1083 (ALS)", driver: "Vivaan Sharma", status: "on-mission", speed: 64, zone: "Sector 62" },
    { id: "AMB-1094", callsign: "Unit B-1094 (ALS)", driver: "Rohan Gupta", status: "dispatched", speed: 45, zone: "Hindon Bridge" },
    { id: "AMB-1102", callsign: "Unit C-1102 (BLS)", driver: "Karan Verma", status: "available", speed: 0, zone: "Indirapuram" },
    { id: "AMB-1057", callsign: "Unit A-1057 (ALS)", driver: "Amit Nair", status: "available", speed: 0, zone: "Vasundhara" },
    { id: "AMB-1022", callsign: "Unit D-1022 (ALS)", driver: "Sanjay Singh", status: "on-mission", speed: 5, zone: "Sector 71" }
  ]);

  const [hospitals, setHospitals] = useState([
    { id: "HSP-10", name: "City Care Hospital", erFree: 12, icuFree: 8, distance: "3.4 km", rating: 4.8 },
    { id: "HSP-11", name: "Yashoda Specialty", erFree: 6, icuFree: 3, distance: "4.8 km", rating: 4.6 },
    { id: "HSP-12", name: "Apollo Trauma Center", erFree: 9, icuFree: 5, distance: "5.1 km", rating: 4.9 },
    { id: "HSP-13", name: "Max Multi-Specialty", erFree: 8, icuFree: 2, distance: "6.2 km", rating: 4.7 }
  ]);

  const [volunteers, setVolunteers] = useState([
    { id: "VOL-202", name: "Aarav Sharma", skill: "CPR Certified", distance: "0.8 km", status: "responding" },
    { id: "VOL-208", name: "Ananya Patel", skill: "EMT-Basic", distance: "1.2 km", status: "responding" },
    { id: "VOL-211", name: "Kavya Nair", skill: "Registered Nurse", distance: "1.9 km", status: "available" }
  ]);

  const [heatmapZones] = useState([
    { name: "NH-24 Hindon Bridge", risk: 92, incidents: 48 },
    { name: "GT Road Crossing", risk: 87, incidents: 41 },
    { name: "Sector 62 Intersection", risk: 78, incidents: 33 },
    { name: "Mohan Nagar Flyover", risk: 71, incidents: 28 },
    { name: "Vaishali Metro Area", risk: 64, incidents: 22 }
  ]);

  // Dispatch Recommendation Simulation
  const [recommendations] = useState([
    { unit: "AMB-1083", score: 96, eta: "4m 12s", factor: "Closest ALS fleet, telemetry synced", picked: true },
    { unit: "AMB-1102", score: 82, eta: "5m 41s", factor: "BLS unit, requires clinical paramedic support" },
    { unit: "AMB-1057", score: 74, eta: "6m 58s", factor: "Located in Vasundhara, delayed by traffic bottleneck" }
  ]);

  useEffect(() => { 
    const i = setInterval(() => setPulse(p => p + 1), 4000); 
    return () => clearInterval(i); 
  }, []);

  const markers: MapMarker[] = [
    { id: "EMG-1258", type: "emergency", x: 15, y: 80, active: true, label: "EMG-1258" },
    { id: "EMG-1262", type: "emergency", x: 45, y: 40, active: true, label: "EMG-1262" },
    { id: "AMB-1083", type: "ambulance", x: 30, y: 65, active: true, label: "AMB-1083" },
    { id: "AMB-1094", type: "ambulance", x: 50, y: 48, active: true, label: "AMB-1094" },
    { id: "HSP-10", type: "hospital", x: 80, y: 20, label: "City Care Hosp" },
    { id: "HSP-11", type: "hospital", x: 75, y: 70, label: "Yashoda Hosp" },
  ];

  return (
    <AppShell 
      title="Metropolitan Command Console" 
      subtitle="National Smart Cities Emergency Integration Grid · Delhi NCR Sector" 
      actions={
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
          <span className="rounded-full border border-red-200 bg-red-50 px-3 py-1 text-xs font-bold text-[#E63946]">
            {incidents.filter(e => e.status !== "resolved").length} Active Grid Incidents
          </span>
        </div>
      }
    >
      {/* CITY STATS SUMMARY */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Active Grid Incidents" value={incidents.filter(x => x.status !== "resolved").length} hint="+4 in past hour" icon={Siren} accent="emergency" />
        <StatCard label="Average Response Time" value="6m 52s" hint="↓ 34% vs city baseline" icon={Timer} accent="success" />
        <StatCard label="Fleet Units Available" value={`${ambulances.filter(a => a.status === "available").length} / ${ambulances.length}`} hint="ALS & BLS fleets synced" icon={Ambulance} accent="medical" />
        <StatCard label="Hospital ER Capacity" value={hospitals.reduce((s, h) => s + h.erFree, 0)} hint="Beds open across 4 hubs" icon={Building2} accent="warning" />
      </div>

      <div className="mt-6 grid gap-6 xl:grid-cols-[1.6fr_1fr]">
        {/* LIVE CITYMAP OVERLAY */}
        <SectionCard 
          title="Metropolitan Emergency Grid" 
          description="GPS overlays tracking active incidents, ambulances, and synchronized signals" 
          actions={
            <span className="text-[10px] uppercase font-bold text-gray-400 flex items-center gap-1">
              <Wifi className="h-3.5 w-3.5 text-green-500 animate-pulse" /> Active grid stream · Auto sync
            </span>
          }
        >
          <LiveMap className="h-[480px]" markers={markers} route={{ from: [15, 80], via: [[30, 65], [55, 50]], to: [80, 20] }} />
        </SectionCard>

        {/* ACTIVE INCIDENTS GRID */}
        <div className="space-y-6">
          <SectionCard 
            title="Live Incident Feed" 
            description="Emergency triggers sorted by triage priority"
          >
            <div className="space-y-2 max-h-[440px] overflow-y-auto pr-1">
              {incidents.slice(0, 5).map(e => (
                <div key={e.id} className="grid grid-cols-[minmax(0,1fr)_auto] items-center gap-3 rounded-2xl border border-gray-100 bg-white p-3 shadow-sm">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-gray-900">{e.id}</span>
                      <SeverityBadge severity={e.severity} />
                    </div>
                    <div className="mt-1 truncate text-xs font-bold text-gray-800">{e.type}</div>
                    <div className="text-[10px] text-gray-500 mt-0.5">{e.location} · {e.reportedAt}</div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="text-[10px] uppercase font-bold text-blue-600 block">{e.status}</span>
                    {e.assignedUnit && (
                      <span className="text-[9px] text-gray-400 font-semibold block mt-0.5">
                        {e.assignedUnit} {e.eta ? `(ETA ${e.eta})` : ""}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* AI RISK FORECAST / ACCIDENT HEATMAP */}
          <SectionCard 
            title="AI Accident Risk Heatmap" 
            description="Forecasting road corridor accidents (6-hour window)"
          >
            <div className="space-y-3">
              {heatmapZones.map(z => (
                <div key={z.name} className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between text-xs font-bold text-gray-700">
                    <span className="truncate">{z.name}</span>
                    <span className="font-mono text-[#E63946]">{z.risk}% Risk</span>
                  </div>
                  <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
                    <div className="h-full bg-gradient-emergency" style={{ width: `${z.risk}%` }} />
                  </div>
                  <span className="text-[9px] text-gray-400 font-semibold mt-1 block">
                    {z.incidents} collisions recorded in past 30 days
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-3">
        {/* FLEET UTILIZATION */}
        <SectionCard 
          title="Ambulance Fleet Status" 
          description={`${ambulances.length} operator terminals synced`}
        >
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {ambulances.map(a => (
              <div key={a.id} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                <div className={`grid h-8 w-8 shrink-0 place-items-center rounded-lg ${
                  a.status === "on-mission" ? "bg-red-50 text-[#E63946]" : 
                  a.status === "dispatched" ? "bg-amber-50 text-amber-600" : "bg-green-50 text-green-600"
                }`}>
                  <Ambulance className="h-4.5 w-4.5" />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-bold text-gray-800">{a.callsign}</div>
                  <div className="truncate text-[10px] text-gray-500 font-semibold">{a.driver} · {a.zone}</div>
                </div>
                <span className="shrink-0 text-xs font-mono font-bold text-gray-700">
                  {a.speed > 0 ? `${a.speed} km/h` : "Stationary"}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* HOSPITAL CAPACITY LINK */}
        <SectionCard 
          title="Hospital Trauma Hubs" 
          description="Live surgical & bed capacities"
        >
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {hospitals.map(h => (
              <div key={h.id} className="rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="truncate text-xs font-bold text-gray-850">{h.name}</span>
                  <span className="text-[10px] text-gray-400 font-semibold">{h.distance}</span>
                </div>
                <div className="mt-2 grid grid-cols-3 gap-1.5 text-center">
                  <div className="bg-blue-50/50 p-1 rounded border border-blue-50 text-[10px] font-extrabold text-blue-600">
                    ER · {h.erFree}
                  </div>
                  <div className="bg-amber-50/50 p-1 rounded border border-amber-50 text-[10px] font-extrabold text-amber-600">
                    ICU · {h.icuFree}
                  </div>
                  <div className="bg-green-50/50 p-1 rounded border border-green-50 text-[10px] font-extrabold text-green-600">
                    {h.rating} ★
                  </div>
                </div>
              </div>
            ))}
          </div>
        </SectionCard>

        {/* VOLUNTEER RESPONDERS GRID */}
        <SectionCard 
          title="Volunteer Network Activity" 
          description="Certified bystanders responding nearby"
        >
          <div className="space-y-2.5 max-h-72 overflow-y-auto pr-1">
            {volunteers.map(v => (
              <div key={v.id} className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-2.5 shadow-sm">
                <div className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-purple-50 text-purple-600 font-extrabold text-xs">
                  {v.name[0]}
                </div>
                <div className="min-w-0 flex-1">
                  <div className="truncate text-xs font-bold text-gray-800">{v.name}</div>
                  <div className="truncate text-[10px] text-gray-500 font-semibold">{v.skill} · {v.distance} away</div>
                </div>
                <span className={`shrink-0 rounded-full border px-2 py-0.5 text-[9px] font-extrabold uppercase ${
                  v.status === "responding" ? "bg-red-50 text-[#E63946] border-red-100" : "bg-green-50 text-green-600 border-green-100"
                }`}>
                  {v.status}
                </span>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        {/* AI DISPATCH RECOMMENDATIONS */}
        <SectionCard 
          title="AI Dispatch Intelligence" 
          description={`Multi-factor scoring algorithm audit · Pulse #${pulse}`}
        >
          <div className="space-y-3">
            <div className="rounded-xl border border-[#E63946]/20 bg-[#E63946]/5 p-3.5">
              <div className="text-[9px] uppercase font-bold text-[#E63946] tracking-wider">Active Recommendation Trigger</div>
              <div className="mt-1 text-xs font-extrabold text-gray-800">EMG-1258 (Cardiac) @ Sector 62, Noida</div>
            </div>
            
            {recommendations.map(c => (
              <div key={c.unit} className={`rounded-xl border p-3 ${
                c.picked ? "border-green-300 bg-green-50/50" : "border-gray-100 bg-white"
              } shadow-sm`}>
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-gray-850">{c.unit}</span>
                  <span className={`text-xs font-mono font-bold ${c.picked ? "text-green-600" : "text-gray-500"}`}>
                    Score {c.score}%
                  </span>
                </div>
                <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-gray-100">
                  <div className={`h-full ${c.picked ? "bg-green-500" : "bg-gray-400"}`} style={{ width: `${c.score}%` }} />
                </div>
                <div className="mt-2 text-[10px] text-gray-500 font-medium leading-relaxed">
                  {c.factor} · <strong>ETA {c.eta}</strong>
                </div>
                {c.picked && (
                  <span className="inline-block mt-2 text-[9px] font-extrabold text-green-600 uppercase">
                    ✓ Dispatch Recommendation Lock
                  </span>
                )}
              </div>
            ))}
          </div>
        </SectionCard>

        {/* GREEN CORRIDOR SYNC PANEL */}
        <SectionCard 
          title="Green Corridor Signal Overrides" 
          description="Synchronizing city road junctions along Active Transit Corridor 4"
        >
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div key={n} className="rounded-xl border border-green-200 bg-green-50/30 p-3.5 text-center shadow-sm">
                <Zap className="mx-auto h-5 w-5 text-green-500 animate-pulse" />
                <div className="mt-2 text-xs font-bold text-gray-850">Junction Signal {n}</div>
                <div className="mt-1.5 inline-block rounded-full bg-green-100 border border-green-200 px-2 py-0.5 text-[9px] font-extrabold text-green-700">
                  OVERRIDE GREEN
                </div>
              </div>
            ))}
          </div>
          
          <div className="mt-4 rounded-xl border border-blue-200 bg-blue-50/30 p-3.5 space-y-1">
            <div className="flex items-center gap-1.5 text-blue-600 font-bold text-xs">
              <Zap className="h-4.5 w-4.5" /> AI SIGNAL DECONGESTION CODE
            </div>
            <p className="text-xs text-gray-650 leading-relaxed">
              NH-24 Corridor bypass overrides activated. estimated emergency transit delay reduced by 3m 42s.
            </p>
          </div>
        </SectionCard>
      </div>

      {/* SYSTEM HEALTH AND API LATENCY */}
      <div className="mt-6">
        <SectionCard title="Command Grid System Diagnostics" description="Operational latency and uptime health logs">
          <div className="grid gap-3 sm:grid-cols-4 text-center">
            <div className="p-3 border border-gray-100 bg-white rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-gray-400">GPS Ping Latency</span>
              <div className="text-lg font-extrabold text-gray-800 mt-1">12 ms</div>
              <span className="text-[9px] text-green-600 font-bold">✓ Within optimal range</span>
            </div>
            <div className="p-3 border border-gray-100 bg-white rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-gray-400">API Gateway Sync</span>
              <div className="text-lg font-extrabold text-gray-800 mt-1">99.98%</div>
              <span className="text-[9px] text-green-600 font-bold">✓ No packet drop detected</span>
            </div>
            <div className="p-3 border border-gray-100 bg-white rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-gray-400">Junction Override Link</span>
              <div className="text-lg font-extrabold text-gray-800 mt-1">Online</div>
              <span className="text-[9px] text-green-600 font-bold">✓ 384 signals paired</span>
            </div>
            <div className="p-3 border border-gray-100 bg-white rounded-xl shadow-sm">
              <span className="text-[10px] uppercase font-bold text-gray-400">Database Uptime</span>
              <div className="text-lg font-extrabold text-gray-800 mt-1">99.998%</div>
              <span className="text-[9px] text-green-600 font-bold">✓ Distributed edge cluster active</span>
            </div>
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

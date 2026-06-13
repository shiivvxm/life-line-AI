import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { 
  Bed, BedDouble, Building2, CheckCircle2, Clock, HeartPulse, X, 
  Users, Activity, Thermometer, ShieldAlert, BarChart3, AlertCircle, MapPin
} from "lucide-react";
import { AppShell, SectionCard, SeverityBadge, StatCard } from "@/components/app-shell";

export const Route = createFileRoute("/hospital")({
  head: () => ({ meta: [{ title: "Hospital Emergency Console · LifeLine AI" }] }),
  component: HospitalDash,
});

interface IncomingPatient {
  id: string;
  type: string;
  severity: "critical" | "high" | "medium" | "low";
  ambulanceId: string;
  victims: number;
  location: string;
  eta: number;
  vitals: { hr: number; spo2: number; bp: string; gcs: number };
}

function HospitalDash() {
  const [beds, setBeds] = useState({ icu: 8, er: 12, ward: 32 });
  const [incoming, setIncoming] = useState<IncomingPatient[]>([
    {
      id: "EMG-1258",
      type: "Cardiac Distress",
      severity: "critical",
      ambulanceId: "AMB-1083",
      victims: 1,
      location: "Sector 62 Crossing, Noida",
      eta: 4,
      vitals: { hr: 94, spo2: 91, bp: "145/95", gcs: 14 }
    },
    {
      id: "EMG-1262",
      type: "Road Traffic Accident",
      severity: "high",
      ambulanceId: "AMB-1094",
      victims: 2,
      location: "NH-24 near Hindon Bridge",
      eta: 8,
      vitals: { hr: 112, spo2: 95, bp: "110/70", gcs: 12 }
    },
    {
      id: "EMG-1268",
      type: "Acute Neuro Stroke",
      severity: "critical",
      ambulanceId: "AMB-1102",
      victims: 1,
      location: "Indirapuram Market",
      eta: 11,
      vitals: { hr: 78, spo2: 96, bp: "165/100", gcs: 15 }
    },
    {
      id: "EMG-1271",
      type: "Severe Burn Injury",
      severity: "high",
      ambulanceId: "AMB-1057",
      victims: 1,
      location: "Vasundhara Sector 4",
      eta: 15,
      vitals: { hr: 120, spo2: 97, bp: "130/80", gcs: 15 }
    }
  ]);

  const [recentArrivals, setRecentArrivals] = useState([
    { id: "EMG-1244", type: "Respiratory Distress", ambulanceId: "AMB-1044", time: "12 min ago", status: "admitted" },
    { id: "EMG-1239", type: "Multiple Trauma Fractures", ambulanceId: "AMB-1021", time: "28 min ago", status: "admitted" },
    { id: "EMG-1231", type: "Pediatric Asthma Attack", ambulanceId: "AMB-1108", time: "45 min ago", status: "stabilized" }
  ]);

  const [resources, setResources] = useState({
    ventilators: { total: 16, used: 12 },
    oxygen: 88, // percentage
    bloodUnits: { oNeg: 14, aPos: 28 },
    nursesOnDuty: 18,
    doctorsOnDuty: 6
  });

  const handleAccept = (id: string) => {
    setIncoming(prev => prev.filter(p => p.id !== id));
    // Add to recent arrivals simulation
    const p = incoming.find(x => x.id === id);
    if (p) {
      setRecentArrivals(prev => [
        { id: p.id, type: p.type, ambulanceId: p.ambulanceId, time: "Just now", status: "admitted" },
        ...prev
      ]);
      // Decrement bed capacity based on severity
      if (p.severity === "critical") {
        setBeds(b => ({ ...b, icu: Math.max(0, b.icu - 1) }));
      } else {
        setBeds(b => ({ ...b, er: Math.max(0, b.er - 1) }));
      }
    }
  };

  const handleDivert = (id: string) => {
    setIncoming(prev => prev.filter(p => p.id !== id));
  };

  return (
    <AppShell 
      title="City Care Hospital · Emergency Console" 
      subtitle="Smart Trauma Hub & ER Resource Allocation" 
      actions={
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-600">Accepting Trauma Cases</span>
        </div>
      }
    >
      {/* 4 STATS CARDS */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Incoming Patients" value={incoming.length} hint="Ambulances en-route" icon={HeartPulse} accent="emergency" />
        <StatCard label="ICU Beds Free" value={`${beds.icu} / 20`} hint="Critical capacity" icon={BedDouble} accent="warning" />
        <StatCard label="ER Bays Available" value={`${beds.er} / 24`} hint="Resuscitation bays" icon={Bed} accent="medical" />
        <StatCard label="Total Ward Capacity" value={`${beds.ward} / 180`} hint="General admission" icon={Building2} accent="success" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-6">
          {/* INCOMING PATIENTS MODULE */}
          <SectionCard 
            title="Emergency Queue & Telemetry" 
            description="AI route ETA predictions and real-time patient vital streams"
          >
            {incoming.length === 0 ? (
              <div className="text-center py-8 bg-gray-50 border border-dashed border-gray-250 rounded-2xl">
                <CheckCircle2 className="h-8 w-8 text-green-500 mx-auto mb-2" />
                <p className="text-sm font-semibold text-gray-700">No active incoming ambulance cases</p>
                <p className="text-xs text-gray-500">System is synced with city dispatch center.</p>
              </div>
            ) : (
              <div className="space-y-4">
                {incoming.map((e) => (
                  <div key={e.id} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm hover:shadow transition-shadow">
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-50 pb-3 mb-3">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="text-sm font-extrabold text-gray-900">{e.id}</span>
                          <SeverityBadge severity={e.severity} />
                          <span className="text-xs font-semibold text-gray-500 bg-gray-100 px-2 py-0.5 rounded">
                            {e.ambulanceId}
                          </span>
                        </div>
                        <p className="text-xs font-semibold text-gray-700 mt-1">
                          {e.type} · {e.victims} victim{e.victims > 1 ? "s" : ""}
                        </p>
                        <p className="text-[11px] text-gray-500 flex items-center gap-1 mt-0.5">
                          <MapPin className="h-3 w-3" /> {e.location}
                        </p>
                      </div>
                      
                      <div className="flex items-center gap-3 self-end sm:self-center">
                        <div className="text-right">
                          <div className="flex items-center gap-1 justify-end text-sm font-extrabold text-amber-600">
                            <Clock className="h-4 w-4" /> ETA {e.eta}m
                          </div>
                          <span className="text-[10px] text-gray-400 font-medium">Corridor lanes green</span>
                        </div>
                        <div className="flex gap-1">
                          <button 
                            onClick={() => handleAccept(e.id)}
                            className="inline-flex items-center justify-center rounded-lg bg-green-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-green-700 transition-colors shadow-sm active:scale-95"
                          >
                            Accept
                          </button>
                          <button 
                            onClick={() => handleDivert(e.id)}
                            className="inline-flex items-center justify-center rounded-lg border border-red-200 bg-red-50 text-[#E63946] px-3 py-1.5 text-xs font-bold hover:bg-red-100 transition-colors active:scale-95"
                          >
                            Divert
                          </button>
                        </div>
                      </div>
                    </div>

                    {/* Vitals Telemetry Panel */}
                    <div className="grid grid-cols-4 gap-2 bg-gray-50 p-2.5 rounded-xl text-center">
                      <div>
                        <div className="text-[9px] uppercase font-bold text-gray-400">Heart Rate</div>
                        <div className="font-mono text-xs font-bold text-gray-800 flex items-center justify-center gap-0.5">
                          <Activity className="h-3.5 w-3.5 text-red-500 animate-pulse" /> {e.vitals.hr} bpm
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-bold text-gray-400">Oxygen SpO₂</div>
                        <div className="font-mono text-xs font-bold text-gray-800">
                          {e.vitals.spo2}%
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-bold text-gray-400">Blood Pressure</div>
                        <div className="font-mono text-xs font-bold text-gray-800">
                          {e.vitals.bp}
                        </div>
                      </div>
                      <div>
                        <div className="text-[9px] uppercase font-bold text-gray-400">Coma Score (GCS)</div>
                        <div className="font-mono text-xs font-bold text-gray-800 flex items-center justify-center gap-0.5">
                          <Thermometer className="h-3.5 w-3.5 text-blue-500" /> {e.vitals.gcs} / 15
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </SectionCard>

          {/* RECENT AMBULANCE ARRIVALS */}
          <SectionCard 
            title="Recent Handovers" 
            description="Historical arrivals and patient check-in records (last 2h)"
          >
            <div className="space-y-2">
              {recentArrivals.map((r) => (
                <div key={r.id} className="flex items-center justify-between p-3 border border-gray-100 bg-white rounded-xl shadow-sm">
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-extrabold text-gray-800">{r.id}</span>
                      <span className="text-[10px] text-gray-500 font-semibold bg-gray-50 px-1.5 py-0.5 rounded border border-gray-100">
                        {r.ambulanceId}
                      </span>
                    </div>
                    <div className="text-xs text-gray-600 mt-1 font-medium">{r.type}</div>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 font-bold block">{r.time}</span>
                    <span className="inline-block mt-1 rounded-full bg-green-50 px-2 py-0.5 text-[9px] font-extrabold text-green-600 uppercase">
                      {r.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>

        <div className="space-y-6">
          {/* CAPACITY MANAGEMENT CONTROLS */}
          <SectionCard 
            title="Capacity Sync Dashboard" 
            description="Sync live bed counts with metropolitan dispatch system"
          >
            {([
              ["icu", "ICU Trauma Beds", "warning"],
              ["er", "ER Emergency Bays", "medical"],
              ["ward", "General Ward Beds", "success"],
            ] as const).map(([k, label, colorKey]) => (
              <div key={k} className="mb-4 last:mb-0">
                <div className="mb-1 flex items-center justify-between text-xs font-bold text-gray-700">
                  <span>{label}</span>
                  <span className="font-mono bg-gray-100 px-2 py-0.5 rounded text-gray-800">{beds[k]} available</span>
                </div>
                <div className="flex items-center gap-2">
                  <button 
                    onClick={() => setBeds(b => ({ ...b, [k]: Math.max(0, b[k] - 1) }))} 
                    className="h-8 w-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-bold active:scale-95"
                  >
                    −
                  </button>
                  
                  {/* Progress bar */}
                  <div className="h-2 flex-1 overflow-hidden rounded-full bg-gray-100 border border-gray-50">
                    <div 
                      className={`h-full ${
                        colorKey === "warning" ? "bg-amber-500" : 
                        colorKey === "medical" ? "bg-blue-600" : "bg-green-500"
                      }`} 
                      style={{ width: `${Math.min(100, (beds[k] / (k === "ward" ? 50 : 24)) * 100)}%` }} 
                    />
                  </div>
                  
                  <button 
                    onClick={() => setBeds(b => ({ ...b, [k]: b[k] + 1 }))} 
                    className="h-8 w-8 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 text-sm font-bold active:scale-95"
                  >
                    +
                  </button>
                </div>
              </div>
            ))}
          </SectionCard>

          {/* STAFF ON-DUTY STATUS */}
          <SectionCard 
            title="On-Call Emergency Staff" 
            description="Doctors, nurses, and coordinators active on grid"
          >
            <div className="space-y-2.5">
              {[
                { name: "Dr. Karan Verma", role: "Trauma Surgeon", status: "In Surgery", badge: "bg-red-50 text-[#E63946] border-red-100" },
                { name: "Dr. Meera Iyer", role: "ER Cardiologist", status: "On Duty", badge: "bg-green-50 text-green-600 border-green-100" },
                { name: "Dr. Rakesh Verma", role: "Triage Director", status: "On Duty", badge: "bg-green-50 text-green-600 border-green-100" },
                { name: "S. Nurse Ananya Nair", role: "Lead Trauma Coordinator", status: "On Duty", badge: "bg-green-50 text-green-600 border-green-100" }
              ].map((staff) => (
                <div key={staff.name} className="flex items-center justify-between p-2.5 rounded-xl border border-gray-50 bg-gray-50/50">
                  <div>
                    <div className="text-xs font-bold text-gray-800">{staff.name}</div>
                    <div className="text-[10px] text-gray-500 font-semibold mt-0.5">{staff.role}</div>
                  </div>
                  <span className={`rounded-full border px-2.5 py-0.5 text-[9px] font-extrabold uppercase ${staff.badge}`}>
                    {staff.status}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* RESOURCE UTILIZATION */}
          <SectionCard 
            title="Surgical & Vitals Resources" 
            description="Stock levels and equipment utilization trackers"
          >
            <div className="space-y-3 text-xs">
              <div>
                <div className="flex justify-between text-gray-700 font-bold mb-1">
                  <span>Ventilators (Total: 16)</span>
                  <span>{resources.ventilators.used} / {resources.ventilators.total} active</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full bg-blue-600" style={{ width: `${(resources.ventilators.used / resources.ventilators.total) * 100}%` }} />
                </div>
              </div>

              <div>
                <div className="flex justify-between text-gray-700 font-bold mb-1">
                  <span>Oxygen Supply Pressure</span>
                  <span>{resources.oxygen}% Capacity</span>
                </div>
                <div className="h-2 w-full rounded-full bg-gray-100 overflow-hidden">
                  <div className="h-full bg-green-500" style={{ width: `${resources.oxygen}%` }} />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 pt-1">
                <div className="p-2 border border-gray-100 rounded-xl bg-white text-center">
                  <span className="text-[9px] uppercase font-bold text-gray-400">O- Blood stock</span>
                  <div className="text-sm font-extrabold text-[#E63946] mt-0.5">{resources.bloodUnits.oNeg} units</div>
                </div>
                <div className="p-2 border border-gray-100 rounded-xl bg-white text-center">
                  <span className="text-[9px] uppercase font-bold text-gray-400">A+ Blood stock</span>
                  <div className="text-sm font-extrabold text-blue-600 mt-0.5">{resources.bloodUnits.aPos} units</div>
                </div>
              </div>
            </div>
          </SectionCard>

          {/* CLINICAL PERFORMANCE STATS */}
          <SectionCard 
            title="Trauma Console Metrics" 
            description="Hospital response KPIs updated weekly"
          >
            <div className="space-y-3">
              <div className="flex justify-between items-center text-xs font-semibold text-gray-600 border-b border-gray-50 pb-2">
                <span>Avg Handover Time</span>
                <span className="font-extrabold text-gray-900 text-sm">5.8 min</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold text-gray-600 border-b border-gray-50 pb-2">
                <span>Triage Bed Occupancy</span>
                <span className="font-extrabold text-gray-900 text-sm">86%</span>
              </div>
              <div className="flex justify-between items-center text-xs font-semibold text-gray-600">
                <span>Weekly Admissions YTD</span>
                <span className="font-extrabold text-gray-900 text-sm">142 cases</span>
              </div>
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}

import { createFileRoute } from "@tanstack/react-router";
import { useState, useEffect } from "react";
import { 
  Ambulance, CheckCircle2, HeartPulse, Navigation, Timer, Zap, 
  MapPin, AlertTriangle, AlertCircle, RefreshCw, Clipboard, Map 
} from "lucide-react";
import { AppShell, SectionCard, SeverityBadge, StatCard } from "@/components/app-shell";
import { LiveMap } from "@/components/live-map";

export const Route = createFileRoute("/ambulance")({
  head: () => ({ meta: [{ title: "Ambulance Driver Cockpit · LifeLine AI" }] }),
  component: AmbulanceCockpit,
});

function AmbulanceCockpit() {
  const [started, setStarted] = useState(false);
  const [vitals, setVitals] = useState({ bp: "145/95", spo2: 91, hr: 94 });
  const [eta, setEta] = useState(4);
  const [distance, setDistance] = useState(1.8);
  const [checklist, setChecklist] = useState([
    { id: 1, text: "Acknowledge Dispatch Alert", done: true },
    { id: 2, text: "Navigate to Patient Location", done: true },
    { id: 3, text: "Patient Stabilized & Secured", done: false },
    { id: 4, text: "En-Route to City Care Hospital", done: false },
    { id: 5, text: "Complete ER Trauma Handover", done: false },
  ]);

  // Vitals variance simulator
  useEffect(() => {
    if (!started) return;
    const interval = setInterval(() => {
      setVitals(v => ({
        hr: Math.round(v.hr + (Math.random() > 0.5 ? 1 : -1)),
        spo2: Math.min(100, Math.max(80, v.spo2 + (Math.random() > 0.7 ? 1 : Math.random() > 0.7 ? -1 : 0))),
        bp: v.bp
      }));
      setDistance(d => Math.max(0, +(d - 0.1).toFixed(1)));
      setEta(e => Math.max(1, e - 1));
    }, 8000);
    return () => clearInterval(interval);
  }, [started]);

  const toggleChecklist = (id: number) => {
    setChecklist(prev => prev.map(c => c.id === id ? { ...c, done: !c.done } : c));
    if (id === 3) {
      setStarted(true);
    }
  };

  const setVitalsState = (state: "stable" | "critical" | "conscious" | "unconscious") => {
    if (state === "stable") {
      setVitals({ bp: "120/80", spo2: 98, hr: 72 });
    } else if (state === "critical") {
      setVitals({ bp: "90/60", spo2: 84, hr: 125 });
    } else if (state === "conscious") {
      setVitals({ bp: "130/85", spo2: 96, hr: 80 });
    } else if (state === "unconscious") {
      setVitals({ bp: "100/70", spo2: 89, hr: 105 });
    }
  };

  return (
    <AppShell 
      title="Ambulance Cockpit · Unit A-1083" 
      subtitle="EMT Operator: Vivaan Sharma · Advanced Life Support (ALS) Fleet" 
      actions={
        <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-bold text-amber-600 animate-pulse">
          Mission Active: Incident EMG-1258
        </span>
      }
    >
      {/* HUD HEADER CARDS */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Current Call ID" value="EMG-1258" hint="Cardiac distress reported" icon={HeartPulse} accent="emergency" />
        <StatCard label="Distance to Target" value={`${distance} km`} hint="Estimated transit path" icon={MapPin} accent="warning" />
        <StatCard label="Live Navigation ETA" value={started ? `${eta} min` : "Calculating..."} hint="Corridor lanes active" icon={Navigation} accent="medical" />
        <StatCard label="Traffic Override" value="Synced" hint="6 Green Corridors active" icon={Zap} accent="success" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
        {/* MAP HUD & ROUTING */}
        <div className="space-y-6">
          <SectionCard 
            title="Driver Navigation HUD" 
            description="Dynamic routing: Sector 62 Crossing → City Care Hospital" 
            actions={
              <button 
                onClick={() => {
                  setChecklist(prev => prev.map(c => c.id <= 3 ? { ...c, done: true } : c));
                  setStarted(true);
                }} 
                className={`rounded-lg px-3 py-1.5 text-xs font-bold transition-all shadow-sm active:scale-95 ${
                  started ? "bg-green-50 text-green-600 border border-green-200" : "bg-[#E63946] text-white hover:bg-[#C32F3A]"
                }`}
              >
                {started ? "✓ Corridor Telemetry Active" : "Start Route Sync"}
              </button>
            }
          >
            {/* Live routing map mock */}
            <LiveMap className="h-[420px]" showCorridor
              route={{ from: [15, 80], via: [[35, 65], [55, 50]], to: [80, 20] }}
              markers={[
                { id: "pat", type: "emergency", x: 15, y: 80, label: "Patient Spot", active: true },
                { id: "us", type: "ambulance", x: started ? 55 : 32, y: started ? 50 : 68, label: "A-1083 (You)", active: true },
                { id: "h", type: "hospital", x: 80, y: 20, label: "City Care Hosp" },
                { id: "s1", type: "signal", x: 28, y: 72 },
                { id: "s2", type: "signal", x: 48, y: 56 },
                { id: "s3", type: "signal", x: 66, y: 38 },
              ]}
            />
            
            {/* Turn-by-Turn Alerts */}
            <div className="mt-4 space-y-2 text-sm">
              <div className="flex items-center gap-3 rounded-xl border border-blue-100 bg-blue-50/50 p-3">
                <Navigation className="h-5 w-5 text-blue-600 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-gray-800 block">Continue on NH-24 Bypass Corridor</span>
                  <span className="text-xs text-gray-500">Signal #3 cleared. Auto-green corridor holding signal for 120 seconds.</span>
                </div>
                <span className="text-xs font-extrabold text-blue-600 shrink-0 bg-white px-2 py-1 rounded border border-blue-100">800 meters</span>
              </div>
              <div className="flex items-center gap-3 rounded-xl border border-gray-100 bg-white p-3">
                <Navigation className="h-5 w-5 text-gray-400 rotate-90 shrink-0" />
                <div className="flex-1 min-w-0">
                  <span className="font-bold text-gray-700 block">Prepare turn right onto Hospital Link Road</span>
                  <span className="text-xs text-gray-400">Green corridor activated on link crossing.</span>
                </div>
                <span className="text-xs font-bold text-gray-400 shrink-0">1.2 km</span>
              </div>
            </div>
          </SectionCard>
        </div>

        {/* VITALS & MISSION CONTROLS */}
        <div className="space-y-6">
          {/* VITALS CAPTURE WIDGET */}
          <SectionCard 
            title="Patient Clinical Vitals" 
            description="ALS live telemetry link (Streaming to Hospital ER)"
          >
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="rounded-xl border border-gray-100 bg-[#F8F9FB] p-3">
                <div className="text-[9px] uppercase font-bold text-gray-400">Heart Rate</div>
                <div className="mt-1 text-2xl font-bold font-mono text-[#E63946] flex items-center justify-center gap-0.5 animate-pulse">
                  <HeartPulse className="h-4.5 w-4.5" /> {vitals.hr}
                </div>
                <div className="text-[9px] text-gray-400 mt-0.5">bpm</div>
              </div>

              <div className="rounded-xl border border-gray-100 bg-[#F8F9FB] p-3">
                <div className="text-[9px] uppercase font-bold text-gray-400">SpO₂ Level</div>
                <div className="mt-1 text-2xl font-bold font-mono text-blue-600">
                  {vitals.spo2}
                </div>
                <div className="text-[9px] text-gray-400 mt-0.5">%</div>
              </div>

              <div className="rounded-xl border border-gray-100 bg-[#F8F9FB] p-3">
                <div className="text-[9px] uppercase font-bold text-gray-400">BP Vitals</div>
                <div className="mt-1 text-2xl font-bold font-mono text-green-600">
                  {vitals.bp}
                </div>
                <div className="text-[9px] text-gray-400 mt-0.5">mmHg</div>
              </div>
            </div>

            {/* Quick vitals status simulator buttons */}
            <div className="mt-4 border-t border-gray-50 pt-3">
              <span className="text-[10px] uppercase font-bold text-gray-400 block mb-2">Simulate Patient State Changes</span>
              <div className="flex flex-wrap gap-1.5">
                {[
                  { label: "Stable", key: "stable" as const },
                  { label: "Critical Shift", key: "critical" as const },
                  { label: "Conscious", key: "conscious" as const },
                  { label: "Unconscious", key: "unconscious" as const }
                ].map((s) => (
                  <button 
                    key={s.label} 
                    type="button"
                    onClick={() => setVitalsState(s.key)} 
                    className="rounded-lg border border-gray-200 bg-white hover:bg-gray-50 px-2.5 py-1 text-xs font-semibold text-gray-700 active:scale-95"
                  >
                    {s.label}
                  </button>
                ))}
              </div>
            </div>
          </SectionCard>

          {/* MISSION CHECKLIST */}
          <SectionCard 
            title="Cockpit Checklist" 
            description="Verify emergency timeline progression"
          >
            <ul className="space-y-2.5 text-xs font-semibold text-gray-700">
              {checklist.map((c) => (
                <li 
                  key={c.id} 
                  onClick={() => toggleChecklist(c.id)}
                  className="flex items-center gap-3 cursor-pointer p-2 rounded-xl hover:bg-gray-50 border border-transparent hover:border-gray-100 transition-all"
                >
                  <CheckCircle2 className={`h-5 w-5 shrink-0 ${c.done ? "text-green-500 fill-green-50" : "text-gray-300"}`} />
                  <span className={c.done ? "line-through text-gray-400" : "text-gray-800"}>
                    {c.text}
                  </span>
                </li>
              ))}
            </ul>
          </SectionCard>

          {/* DISPATCH NOTES */}
          <SectionCard 
            title="Emergency Incident Notes" 
            description="Relayed by Command Dispatcher"
          >
            <div className="rounded-xl border border-amber-200 bg-amber-50/50 p-3 text-xs space-y-2">
              <div className="flex items-center gap-1.5 font-bold text-amber-700">
                <AlertCircle className="h-4 w-4" /> CLINICAL ADVISORY
              </div>
              <p className="text-gray-700 leading-relaxed">
                Patient is a 56-year-old male. Collapsed suddenly in Sector 62 market. First responder paged nearby (VOL-202) is currently on scene performing bystander chest compressions.
              </p>
              <div className="bg-white/80 p-2 rounded border border-amber-100 font-mono text-[10px] text-gray-600">
                Primary contact reports patient has medical history of hypertension. AED unit has been deployed.
              </div>
            </div>
          </SectionCard>

          {/* MISSION HISTORY */}
          <SectionCard 
            title="Unit Mission History" 
            description="Past incidents resolved by Unit A-1083 (Today)"
          >
            <div className="space-y-2 text-xs">
              {[
                { id: "EMG-1212", type: "Motorcycle Trauma Accident", location: "Hindon Flyover", time: "09:40 AM", status: "Handed Over" },
                { id: "EMG-1201", type: "Pediatric Hypoxia", location: "Vasundhara Sector 9", time: "07:15 AM", status: "Admitted" }
              ].map((h) => (
                <div key={h.id} className="flex justify-between items-center p-2.5 rounded-lg border border-gray-150 bg-white">
                  <div>
                    <span className="font-extrabold text-gray-850 block">{h.id} · {h.type}</span>
                    <span className="text-[10px] text-gray-400 font-semibold">{h.location} · {h.time}</span>
                  </div>
                  <span className="rounded-full bg-green-50 text-green-600 border border-green-150 px-2 py-0.5 font-extrabold text-[9px] uppercase">
                    {h.status}
                  </span>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}

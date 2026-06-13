import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { 
  AlertTriangle, Brain, Mic, MicOff, PhoneCall, Siren, 
  MapPin, Clock, HeartPulse, Building2, CheckCircle2 
} from "lucide-react";
import { AppShell, SectionCard, StatCard } from "@/components/app-shell";
import { LiveMap } from "@/components/live-map";

export const Route = createFileRoute("/citizen")({
  head: () => ({ meta: [{ title: "Citizen SOS Portal · LifeLine AI" }] }),
  component: CitizenPortal,
});

function CitizenPortal() {
  const [sos, setSos] = useState(false);
  const [listening, setListening] = useState(false);
  const [transcript, setTranscript] = useState("");
  const [activeSegment, setActiveSegment] = useState<"Accident" | "Medical" | "Fire" | null>(null);

  const hospitals = [
    { name: "City Care Hospital", distance: "3.4 km", er: "12 bays", icu: "8 beds" },
    { name: "Yashoda Specialty", distance: "4.8 km", er: "6 bays", icu: "3 beds" },
    { name: "Apollo Trauma Center", distance: "5.1 km", er: "9 bays", icu: "5 beds" },
    { name: "Max Multi-Specialty", distance: "6.2 km", er: "8 bays", icu: "2 beds" }
  ];

  useEffect(() => {
    if (!listening) return;
    const phrases = [
      "I am reporting an emergency",
      "I am reporting a road accident near Sector 62 Crossing,",
      "I am reporting a road accident near Sector 62 Crossing, two cars crashed.",
      "I am reporting a road accident near Sector 62 Crossing, two cars crashed, driver has head injury."
    ];
    let i = 0;
    const id = setInterval(() => {
      setTranscript(phrases[i]);
      i++;
      if (i >= phrases.length) {
        clearInterval(id);
        setListening(false);
        setSos(true);
        setActiveSegment("Accident");
      }
    }, 1200);
    return () => clearInterval(id);
  }, [listening]);

  const handleSosPress = () => {
    setSos(true);
  };

  return (
    <AppShell 
      title="Citizen SOS Portal" 
      subtitle="Verify your location and press SOS to stream telemetry to the metropolitan dispatch grid" 
      actions={
        <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-600">
          Citizen ID Verified · Aarav Sharma
        </span>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          {/* INTERACTIVE EMERGENCY TRIGGER */}
          <div className="relative overflow-hidden rounded-3xl border border-red-100 bg-white p-8 text-center shadow-sm">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-red-50/50 to-transparent" />
            
            <button
              type="button"
              onClick={handleSosPress}
              className={`relative mx-auto grid h-44 w-44 place-items-center rounded-full bg-gradient-emergency text-white shadow-xl hover:scale-105 active:scale-95 transition-all duration-300 ${
                sos ? "pulse-emergency shadow-red-200 border-4 border-white" : ""
              }`}
            >
              <div>
                <Siren className="mx-auto h-12 w-12" />
                <div className="mt-2 text-2xl font-black tracking-widest">SOS</div>
              </div>
            </button>

            <div className="mt-6 text-xs text-gray-500 font-semibold leading-relaxed">
              {sos 
                ? "✓ Dispatched: Unit A-1083 is en-route with green corridor clearance. Live coordinates are streaming." 
                : "Press SOS to broadcast emergency beacon. Paramedics and paged volunteers will route instantly."}
            </div>

            <div className="mt-4 flex justify-center gap-2">
              {["Accident", "Medical", "Fire"].map((seg) => (
                <button 
                  key={seg}
                  type="button"
                  onClick={() => {
                    setActiveSegment(seg as any);
                    setSos(true);
                  }}
                  className={`rounded-lg border px-3 py-1.5 text-xs font-bold transition-all active:scale-95 ${
                    activeSegment === seg 
                      ? "bg-[#E63946] border-[#E63946] text-white" 
                      : "border-gray-200 bg-white hover:bg-gray-50 text-gray-700"
                  }`}
                >
                  {seg}
                </button>
              ))}
            </div>
          </div>

          {/* AI VOICE ASSISTANT */}
          <SectionCard 
            title="AI Voice SOS Assistant" 
            description="Describe the scene naturally. LifeLine AI will parse clinical details."
          >
            <div className="flex items-center gap-4 border-b border-gray-50 pb-4 mb-4">
              <button 
                type="button"
                onClick={() => {
                  setListening(!listening);
                  if (!listening) {
                    setTranscript("");
                    setSos(false);
                    setActiveSegment(null);
                  }
                }} 
                className={`grid h-14 w-14 place-items-center rounded-full transition-transform active:scale-95 ${
                  listening ? "bg-gradient-emergency shadow-lg shadow-red-200 pulse-emergency text-white" : "bg-gray-50 border border-gray-250 text-gray-500 hover:bg-gray-100"
                }`}
              >
                {listening ? <Mic className="h-6 w-6" /> : <MicOff className="h-6 w-6" />}
              </button>
              
              <div className="min-w-0 flex-1">
                <span className="text-[10px] uppercase font-bold text-gray-400 block">
                  {listening ? "Listening (Synthesizing Audio)..." : "Tap microphone to begin speaking"}
                </span>
                <p className="text-xs font-semibold text-gray-800 mt-1 italic">
                  {transcript || '"I need an ambulance..."'}
                </p>
              </div>
            </div>

            {sos && (
              <div className="rounded-xl border border-blue-200 bg-blue-50/50 p-4 space-y-3">
                <div className="flex items-center gap-1.5 text-blue-700 font-bold text-xs">
                  <Brain className="h-4 w-4" /> AI BEACON CLASSIFICATION
                </div>
                <dl className="grid grid-cols-2 gap-2 text-xs">
                  <Field k="Incident Location" v="Sector 62 Crossing, Noida" />
                  <Field k="Triage Class" v="Road Traffic Collision" />
                  <Field k="Victims Count" v="1 Active Patient" />
                  <Field k="Triage Priority" v="High Triage Class" />
                </dl>
              </div>
            )}
          </SectionCard>
        </div>

        {/* MAP TRACKING */}
        <div className="space-y-6">
          <SectionCard 
            title="Active Rescue Navigation Track" 
            description={sos ? "Unit A-1083 (ALS) dispatched · Traffic signals synchronized" : "Beacons inactive. Live tracking will initiate when SOS is triggered."}
            actions={
              <a href="tel:108" className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 bg-white hover:bg-gray-50 px-3 py-1.5 text-xs font-bold text-gray-700 active:scale-95">
                <PhoneCall className="h-3.5 w-3.5 text-gray-500" /> Dial emergency 108
              </a>
            }
          >
            <LiveMap className="h-[360px]"
              showCorridor={sos}
              route={sos ? { from: [20, 75], via: [[40, 55]], to: [78, 22] } : undefined}
              markers={[
                { id: "me", type: "emergency", x: 20, y: 75, active: sos, label: "You (Sector 62)" },
                { id: "amb", type: "ambulance", x: sos ? 38 : 60, y: sos ? 58 : 65, active: sos, label: "AMB-1083 (ETA 4m)" },
                { id: "h1", type: "hospital", x: 78, y: 22, label: "City Care Hospital" },
              ]}
            />
          </SectionCard>

          {/* DIAGNOSTICS STATS */}
          <div className="grid gap-3 sm:grid-cols-3">
            <StatCard label="Dispatched Fleet" value={sos ? "AMB-1083" : "—"} icon={Siren} accent="emergency" />
            <StatCard label="Estimated Arrival" value={sos ? "4m 12s" : "—"} icon={Clock} accent="warning" />
            <StatCard label="Nearest Hospital" value="3.4 km" icon={Building2} accent="medical" />
          </div>

          {/* RECOMMENDED REGIONAL HOSPITALS */}
          <SectionCard 
            title="Trauma Hub Proximity Network" 
            description="Recommended destination trauma hubs synchronized with bed availability"
          >
            <div className="grid gap-3 sm:grid-cols-2">
              {hospitals.map((h) => (
                <div key={h.name} className="rounded-xl border border-gray-150 bg-white p-3 shadow-sm">
                  <div className="flex items-center justify-between gap-2 border-b border-gray-50 pb-2 mb-2">
                    <span className="truncate text-xs font-bold text-gray-800">{h.name}</span>
                    <span className="rounded bg-gray-100 border border-gray-150 px-1.5 py-0.5 text-[9px] font-bold text-gray-500 whitespace-nowrap">
                      {h.distance}
                    </span>
                  </div>
                  <div className="grid grid-cols-2 gap-2 text-center text-[10px] font-extrabold">
                    <div className="bg-green-50 border border-green-150 rounded py-1 text-green-600">
                      ER · {h.er}
                    </div>
                    <div className="bg-amber-50 border border-amber-150 rounded py-1 text-amber-600">
                      ICU · {h.icu}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>
        </div>
      </div>
    </AppShell>
  );
}

interface FieldProps {
  k: string;
  v: string;
}

function Field({ k, v }: FieldProps) {
  return (
    <div>
      <dt className="text-[10px] uppercase tracking-wider font-extrabold text-gray-400">{k}</dt>
      <dd className="font-bold text-gray-800 mt-0.5">{v}</dd>
    </div>
  );
}

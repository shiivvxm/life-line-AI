import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { 
  CheckCircle2, HeartPulse, MapPin, Sparkles, Users, Award, 
  BookOpen, Star, AlertTriangle, Play, HelpCircle, Clock 
} from "lucide-react";
import { AppShell, SectionCard, SeverityBadge, StatCard } from "@/components/app-shell";
import { LiveMap } from "@/components/live-map";

export const Route = createFileRoute("/volunteer")({
  head: () => ({ meta: [{ title: "Volunteer Network Portal · LifeLine AI" }] }),
  component: VolunteerNet,
});

function VolunteerNet() {
  const [accepted, setAccepted] = useState(false);
  const [arrived, setArrived] = useState(false);
  const [completed, setCompleted] = useState(false);
  
  const [volStats, setVolStats] = useState({
    rating: 4.9,
    incidentsResponded: 14,
    communityScore: 880,
    skillRank: "Gold Responder"
  });

  const [nearbyIncidents, setNearbyIncidents] = useState([
    {
      id: "EMG-1258",
      type: "Cardiac Arrest",
      location: "Sector 62 Market Plaza",
      distance: "0.8 km",
      skillMatch: "Match (CPR Certified)",
      severity: "critical" as const,
      active: true
    },
    {
      id: "EMG-1264",
      type: "Severe Arterial Bleeding",
      location: "GT Road Crossing",
      distance: "1.4 km",
      skillMatch: "Match (First-Aid Specialist)",
      severity: "high" as const,
      active: false
    }
  ]);

  const [trainingCourses, setTrainingCourses] = useState([
    { title: "Bystander CPR Refresher", progress: 100, completed: true },
    { title: "AED (Automated Defibrillator) Deployment Guide", progress: 75, completed: false },
    { title: "Hemorrhage Control & Tourniquet Application", progress: 20, completed: false }
  ]);

  const handleAccept = () => {
    setAccepted(true);
  };

  const handleArrived = () => {
    setArrived(true);
  };

  const handleComplete = () => {
    setCompleted(true);
    setVolStats(s => ({
      ...s,
      incidentsResponded: s.incidentsResponded + 1,
      communityScore: s.communityScore + 50
    }));
  };

  return (
    <AppShell 
      title="First Responder Portal" 
      subtitle="Certified Citizens Synchronized on Scene before Paramedics Arrive" 
      actions={
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
          <span className="rounded-full border border-green-200 bg-green-50 px-3 py-1 text-xs font-bold text-green-600">On Duty · Aarav Sharma</span>
        </div>
      }
    >
      <div className="grid gap-6 lg:grid-cols-[1fr_1.4fr]">
        <div className="space-y-6">
          {/* ACTIVE EMERGENCY DISPATCH ALERT */}
          <div className="relative overflow-hidden rounded-3xl border border-red-200 bg-white p-6 shadow-sm">
            <div className="absolute inset-0 -z-10 bg-gradient-to-br from-red-50/50 to-transparent" />
            
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-xs font-bold text-[#E63946]">
                <HeartPulse className="h-4.5 w-4.5 pulse-emergency" /> CRITICAL INCIDENT ALERT · 800m
              </div>
              <SeverityBadge severity="critical" />
            </div>
            
            <h2 className="mt-3 text-lg font-bold text-gray-900">Cardiac Arrest Reported Nearby</h2>
            <p className="mt-1 text-xs text-gray-600 leading-relaxed">
              Male patient, ~56 years old, collapsed suddenly near Sector 62 market entrance. Ambulance Unit A-1083 is dispatched (ETA 4m). CPR bystander assistance is required.
            </p>
            
            <div className="mt-4 flex flex-wrap gap-1.5">
              <span className="rounded-full bg-gray-50 border border-gray-150 px-2.5 py-0.5 text-[10px] font-semibold text-gray-650">CPR Certification Req.</span>
              <span className="rounded-full bg-gray-50 border border-gray-150 px-2.5 py-0.5 text-[10px] font-semibold text-gray-650">AED located @ Metro Gate 2</span>
            </div>
            
            {/* Interactive Response buttons */}
            <div className="mt-5 flex gap-2">
              {!accepted ? (
                <>
                  <button 
                    onClick={handleAccept} 
                    className="flex-1 rounded-xl bg-[#E63946] hover:bg-[#C32F3A] text-white py-2.5 text-xs font-bold transition-all shadow-md active:scale-95"
                  >
                    Accept Mission
                  </button>
                  <button className="rounded-xl border border-gray-200 hover:bg-gray-50 px-4 py-2.5 text-xs font-bold text-gray-700 active:scale-95">
                    Decline
                  </button>
                </>
              ) : !arrived ? (
                <button 
                  onClick={handleArrived} 
                  className="flex-1 rounded-xl bg-blue-600 hover:bg-blue-700 text-white py-2.5 text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  ✓ I Have Arrived on Scene
                </button>
              ) : !completed ? (
                <button 
                  onClick={handleComplete} 
                  className="flex-1 rounded-xl bg-green-600 hover:bg-green-700 text-white py-2.5 text-xs font-bold transition-all shadow-md active:scale-95"
                >
                  Mark Assistance Completed
                </button>
              ) : (
                <div className="flex-1 rounded-xl bg-green-50 border border-green-200 p-2.5 text-center text-xs font-bold text-green-700">
                  ✓ Bystander Handover Finished. Thank you for saving a life. (+50 XP)
                </div>
              )}
            </div>
          </div>

          {/* AI RESCUE PROTOCOL INSTRUCTIONS */}
          <SectionCard 
            title="AI Bystander First-Aid Guide" 
            description="Case-specific steps: Cardiac Chest Resuscitation"
          >
            <ol className="space-y-3 text-xs text-gray-700 font-medium">
              {[
                { title: "Verify Responsiveness", text: "Tap shoulders firmly and shout 'Are you okay?'. Look for chest movement." },
                { title: "Deploy Bystander for AED", text: "Point to a specific person and shout: 'Go to Metro Gate 2, fetch the AED cabinet immediately'." },
                { title: "Position for Compressions", text: "Place heel of one hand on center of chest (sternum). Interlock fingers above patient." },
                { title: "Perform CPR Compressions", text: "Compress hard and fast: 100-120 compressions/min (~5cm depth). Keep elbows locked." },
                { title: "Maintain Rhythm", text: "Coordinate with dispatcher audio guide. Do not stop compressions until ambulance crew docks." }
              ].map((step, i) => (
                <li key={i} className="flex gap-3 rounded-xl border border-gray-100 bg-white p-3 shadow-sm">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-purple-50 text-purple-600 text-xs font-bold">
                    {i + 1}
                  </span>
                  <div>
                    <span className="font-extrabold text-gray-900 block">{step.title}</span>
                    <p className="text-gray-500 mt-0.5 leading-relaxed">{step.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-3 flex items-center gap-2 rounded-xl bg-[#0284C7]/5 border border-[#0284C7]/10 p-3 text-[11px] text-[#0284C7] leading-relaxed">
              <Sparkles className="h-4 w-4 shrink-0" />
              <span>Guidelines curated by Indian Resuscitation Council. Always follow instructions from ambulance voice dispatcher if paged.</span>
            </div>
          </SectionCard>
        </div>

        {/* MAP HUD & COMMUNITY RATINGS */}
        <div className="space-y-6">
          {/* MAP HUD */}
          <SectionCard title="Active Incident Map" description="Emergency site and paged volunteer vectors">
            <LiveMap className="h-[300px]"
              markers={[
                { id: "inc", type: "emergency", x: 50, y: 50, label: "Cardiac Call", active: true },
                { id: "me", type: "volunteer", x: 38, y: 58, label: "You (0.8km)", active: true },
                { id: "v1", type: "volunteer", x: 42, y: 46, label: "VOL-Rohan" },
                { id: "amb", type: "ambulance", x: 70, y: 30, label: "AMB-1083", active: true },
              ]}
            />
          </SectionCard>

          {/* COMMUNITY SCORE WIDGET */}
          <div className="grid gap-3 sm:grid-cols-3">
            <StatCard label="Response Proximity" value="0.8 km" hint="Walking distance" icon={MapPin} accent="emergency" />
            <StatCard label="Community Rating" value={`${volStats.rating} ★`} hint="96% reliability" icon={Star} accent="medical" />
            <StatCard label="Incidents Synced" value={volStats.incidentsResponded} hint="Life support runs" icon={Award} accent="success" />
          </div>

          {/* COMMUNITY XP & PROFILE CARD */}
          <SectionCard 
            title="Volunteer Reputation Profile" 
            description="LifeLine First Responder League progress"
          >
            <div className="flex items-center gap-4 border-b border-gray-50 pb-4 mb-4">
              <div className="h-12 w-12 rounded-xl bg-purple-50 text-purple-600 flex items-center justify-center shrink-0">
                <Award className="h-7 w-7" />
              </div>
              <div className="flex-1 min-w-0">
                <span className="font-extrabold text-gray-800 text-sm">{volStats.skillRank}</span>
                <p className="text-xs text-gray-500 font-semibold">{volStats.communityScore} XP accumulated · Rank #18 in Noida Grid</p>
              </div>
            </div>
            
            <div className="space-y-3">
              <span className="text-[10px] uppercase font-bold text-gray-400 block">Volunteer Training Courses</span>
              {trainingCourses.map((c) => (
                <div key={c.title} className="space-y-1">
                  <div className="flex justify-between text-xs font-semibold text-gray-700">
                    <span className="truncate">{c.title}</span>
                    <span className="shrink-0">{c.progress}%</span>
                  </div>
                  <div className="h-1.5 w-full bg-gray-150 rounded-full overflow-hidden">
                    <div 
                      className={`h-full ${c.completed ? "bg-green-500" : "bg-purple-600"}`} 
                      style={{ width: `${c.progress}%` }} 
                    />
                  </div>
                </div>
              ))}
            </div>
          </SectionCard>

          {/* NEARBY INCIDENTS LOG */}
          <SectionCard 
            title="Nearby Incident Grid" 
            description="Active emergency triggers within 2km radius"
          >
            <div className="space-y-2">
              {nearbyIncidents.map((i) => (
                <div key={i.id} className="flex justify-between items-center p-3 border border-gray-150 bg-white rounded-xl shadow-sm">
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-xs font-extrabold text-gray-800">{i.id}</span>
                      <span className="rounded bg-purple-50 px-1.5 py-0.5 text-[9px] font-bold text-purple-600">
                        {i.distance}
                      </span>
                    </div>
                    <span className="text-xs font-semibold text-gray-700 mt-1 block">{i.type}</span>
                    <span className="text-[10px] text-gray-400 block mt-0.5">{i.location}</span>
                  </div>
                  <div className="text-right">
                    <span className="text-[10px] text-gray-400 font-bold block">{i.skillMatch}</span>
                    <span className={`inline-block mt-1 rounded-full px-2 py-0.5 text-[9px] font-extrabold uppercase ${
                      i.active ? "bg-red-50 text-[#E63946]" : "bg-gray-50 text-gray-500"
                    }`}>
                      {i.active ? "Active Now" : "Dispatched"}
                    </span>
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

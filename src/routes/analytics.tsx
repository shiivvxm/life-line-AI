import { createFileRoute } from "@tanstack/react-router";
import { Activity, Ambulance, Building2, HeartPulse, TrendingDown, Users } from "lucide-react";
import { Area, AreaChart, Bar, BarChart, CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import { AppShell, SectionCard, StatCard } from "@/components/app-shell";
import { emergencyTypeData, heatmapZones, livesSavedData, platformStats, responseTimeData, utilizationData } from "@/lib/mock-data";

export const Route = createFileRoute("/analytics")({
  head: () => ({ meta: [{ title: "Network Analytics · LifeLine AI" }] }),
  component: Analytics,
});

const axisStyle = { stroke: "#9CA3AF", fontSize: 11 };
const tooltipStyle = { background: "#FFFFFF", border: "1px solid #E5E7EB", borderRadius: 8, fontSize: 12, color: "#111111" };

// Local hex mappings of colors for Recharts render
const COLORS = {
  emergency: "#E63946",
  medical: "#0284C7",
  success: "#22C55E",
  warning: "#F59E0B",
  purple: "#8B5CF6"
};

const processedTypeData = [
  { name: "Cardiac distress", value: 382, color: COLORS.emergency },
  { name: "Traffic Collisions", value: 412, color: COLORS.medical },
  { name: "Severe Trauma", value: 228, color: COLORS.warning },
  { name: "Respiratory / Stroke", value: 154, color: COLORS.purple },
  { name: "Maternal Emergencies", value: 110, color: COLORS.success }
];

function Analytics() {
  return (
    <AppShell 
      title="Analytics & Network Insights" 
      subtitle="Operational latency metrics and municipal smart grid optimization logs" 
      actions={
        <select className="rounded-lg border border-gray-200 bg-white px-3 py-1.5 text-xs font-semibold text-gray-700 focus:outline-none">
          <option>Last 30 days</option>
          <option>Last 90 days</option>
          <option>Year to date</option>
        </select>
      }
    >
      {/* STATS SUMMARY */}
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">
        <StatCard label="Avg Response Latency" value="6m 52s" hint="↓ 34% vs city baseline" icon={TrendingDown} accent="success" />
        <StatCard label="Lives Saved YTD" value="8,742" hint="Across metropolitan grid" icon={HeartPulse} accent="emergency" />
        <StatCard label="Ambulance Fleet load" value="74%" hint="Optimal load range" icon={Ambulance} accent="medical" />
        <StatCard label="Hospital ER Occupancy" value="68%" hint="ICU 81% · General 64%" icon={Building2} accent="warning" />
      </div>

      <div className="mt-6 grid gap-6 lg:grid-cols-2">
        {/* RESPONSE LATENCY COMPARISON */}
        <SectionCard 
          title="Response Latency · Before vs After LifeLine AI" 
          description="Monthly average response times (minutes)"
        >
          <ResponsiveContainer width="100%" height={260}>
            <AreaChart data={responseTimeData}>
              <defs>
                <linearGradient id="bf" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COLORS.emergency} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={COLORS.emergency} stopOpacity={0} />
                </linearGradient>
                <linearGradient id="af" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="0%" stopColor={COLORS.success} stopOpacity={0.15} />
                  <stop offset="100%" stopColor={COLORS.success} stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid stroke="#F3F4F6" strokeDasharray="3 3" />
              <XAxis dataKey="month" {...axisStyle} />
              <YAxis {...axisStyle} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Area type="monotone" dataKey="before" name="Traditional Dispatch" stroke={COLORS.emergency} fill="url(#bf)" strokeWidth={2} />
              <Area type="monotone" dataKey="after" name="LifeLine AI Integrated" stroke={COLORS.success} fill="url(#af)" strokeWidth={2} />
            </AreaChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* PIE CHART FOR EMERGENCY CLASSIFICATION */}
        <SectionCard 
          title="Emergency Triggers YTD" 
          description="Incident classifications across Noida & Ghaziabad networks"
        >
          <ResponsiveContainer width="100%" height={260}>
            <PieChart>
              <Pie data={processedTypeData} dataKey="value" nameKey="name" cx="50%" cy="50%" innerRadius={55} outerRadius={90} paddingAngle={3}>
                {processedTypeData.map(d => <Cell key={d.name} fill={d.color} />)}
              </Pie>
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
            </PieChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* HOURLY FLEET UTILIZATION */}
        <SectionCard 
          title="Grid Load Factor by Hour" 
          description="Hourly ambulance runs and hospital trauma bed allocations (24h)"
        >
          <ResponsiveContainer width="100%" height={260}>
            <LineChart data={utilizationData}>
              <CartesianGrid stroke="#F3F4F6" strokeDasharray="3 3" />
              <XAxis dataKey="hour" {...axisStyle} interval={2} />
              <YAxis {...axisStyle} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Line type="monotone" dataKey="ambulances" name="Active Ambulances" stroke={COLORS.emergency} strokeWidth={2} dot={false} />
              <Line type="monotone" dataKey="hospitals" name="Admitted Trauma Beds" stroke={COLORS.medical} strokeWidth={2} dot={false} />
            </LineChart>
          </ResponsiveContainer>
        </SectionCard>

        {/* LIVES SAVED DAILY BAR */}
        <SectionCard 
          title="Daily Life Support Statistics" 
          description="Grid incidents resolved vs lives saved (last 7 days)"
        >
          <ResponsiveContainer width="100%" height={260}>
            <BarChart data={livesSavedData}>
              <CartesianGrid stroke="#F3F4F6" strokeDasharray="3 3" />
              <XAxis dataKey="day" {...axisStyle} />
              <YAxis {...axisStyle} />
              <Tooltip contentStyle={tooltipStyle} />
              <Legend wrapperStyle={{ fontSize: 11 }} />
              <Bar dataKey="incidents" name="Reported Incidents" fill={COLORS.medical} radius={[4, 4, 0, 0]} />
              <Bar dataKey="lives" name="Lives Saved" fill={COLORS.success} radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </SectionCard>
      </div>

      {/* HEATMAP RISK LIST */}
      <div className="mt-6">
        <SectionCard 
          title="Accident Risk Heatmap forecast" 
          description="Predicted high-risk zones and history (next 24h)"
        >
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {heatmapZones.map(z => (
              <div key={z.name} className="rounded-2xl border border-gray-100 bg-white p-4 shadow-sm">
                <div className="flex items-center justify-between">
                  <span className="truncate font-bold text-gray-800 text-sm">{z.name}</span>
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] font-extrabold uppercase ${
                    z.risk > 80 ? "bg-red-50 text-[#E63946]" : z.risk > 65 ? "bg-amber-50 text-amber-600" : "bg-blue-50 text-blue-600"
                  }`}>
                    {z.risk}% Risk
                  </span>
                </div>
                <div className="mt-3 h-2 overflow-hidden rounded-full bg-gray-150">
                  <div className="h-full bg-gradient-emergency" style={{ width: `${z.risk}%` }} />
                </div>
                <div className="mt-2.5 text-[10px] text-gray-500 font-semibold">
                  {z.incidents} incidents logged in past 30 days
                </div>
              </div>
            ))}
          </div>
        </SectionCard>
      </div>
    </AppShell>
  );
}

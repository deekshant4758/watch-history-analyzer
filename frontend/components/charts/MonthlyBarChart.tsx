"use client";
import {
  BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid,
} from "recharts";
import { MonthlyTrend } from "@/types";

const CustomTooltip = ({ active, payload, label }: { active?: boolean; payload?: { value: number; name: string }[]; label?: string }) => {
  if (!active || !payload?.length) return null;
  return (
    <div className="glass-panel px-4 py-3 rounded-lg text-[12px]">
      <p className="font-label font-bold text-primary mb-1">{label}</p>
      {payload.map((p) => (
        <p key={p.name} className="text-on-surface-variant">
          {p.name}: <span className="text-on-surface font-bold">{p.value}</span>
        </p>
      ))}
    </div>
  );
};

interface Props {
  data: MonthlyTrend[];
}

export default function MonthlyBarChart({ data }: Props) {
  const chartData = data.map((d) => ({
    label: d.label.slice(5),           // "01"–"12"
    fullLabel: d.label,
    Movies: d.movies,
    Episodes: d.episodes,
    Total: d.count,
  }));

  return (
    <div className="glass-panel p-8 rounded-2xl">
      <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase mb-8">
        Monthly Activity
      </h3>
      <ResponsiveContainer width="100%" height={200}>
        <BarChart data={chartData} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.05)" vertical={false} />
          <XAxis dataKey="label" tick={{ fill: "#e8bcb7", fontSize: 10, fontFamily: "Space Grotesk" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#e8bcb7", fontSize: 10, fontFamily: "Space Grotesk" }} axisLine={false} tickLine={false} />
          <Tooltip content={<CustomTooltip />} cursor={{ fill: "rgba(255,255,255,0.04)" }} />
          <Bar dataKey="Movies"   stackId="a" fill="#ff544b" radius={[0,0,0,0]} />
          <Bar dataKey="Episodes" stackId="a" fill="#6f00be" radius={[3,3,0,0]} />
        </BarChart>
      </ResponsiveContainer>
      <div className="flex gap-6 mt-4">
        {[{ color: "#ff544b", label: "Movies" }, { color: "#6f00be", label: "Episodes" }].map((l) => (
          <div key={l.label} className="flex items-center gap-2">
            <div className="w-3 h-3 rounded-sm" style={{ backgroundColor: l.color }} />
            <span className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

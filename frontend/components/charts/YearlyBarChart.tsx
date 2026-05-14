"use client";
import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from "recharts";
import { YearlyTrend } from "@/types";

interface Props { data: YearlyTrend[]; peakYear: number }

export default function YearlyBarChart({ data, peakYear }: Props) {
  return (
    <div className="glass-panel p-8 rounded-2xl">
      <div className="flex justify-between items-center mb-8">
        <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase">
          Yearly Activity
        </h3>
        <div>
          <span className="block font-label text-[10px] text-on-surface-variant tracking-[0.1em] font-bold">PEAK YEAR</span>
          <span className="font-headline text-primary text-[24px] leading-none">{peakYear}</span>
        </div>
      </div>
      <ResponsiveContainer width="100%" height={160}>
        <BarChart data={data} margin={{ top: 0, right: 0, left: -20, bottom: 0 }}>
          <XAxis dataKey="year" tick={{ fill: "#e8bcb7", fontSize: 10, fontFamily: "Space Grotesk" }} axisLine={false} tickLine={false} />
          <YAxis tick={{ fill: "#e8bcb7", fontSize: 10, fontFamily: "Space Grotesk" }} axisLine={false} tickLine={false} />
          <Tooltip
            content={({ active, payload }) =>
              active && payload?.[0] ? (
                <div className="glass-panel px-4 py-3 rounded-lg text-[12px]">
                  <p className="font-label font-bold text-primary mb-1">{payload[0].payload.year}</p>
                  <p className="text-on-surface-variant">Total: <span className="text-on-surface font-bold">{payload[0].payload.count}</span></p>
                </div>
              ) : null
            }
            cursor={{ fill: "rgba(255,255,255,0.04)" }}
          />
          <Bar dataKey="count" radius={[4, 4, 0, 0]}>
            {data.map((entry) => (
              <Cell key={entry.year} fill={entry.year === peakYear ? "#ffb4ab" : "rgba(255,180,171,0.2)"} />
            ))}
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}

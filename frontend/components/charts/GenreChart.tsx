"use client";
import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";
import { TopGenre } from "@/types";

const COLORS = ["#ffb4ab", "#ddb7ff", "#4cd7f6", "#ff544b", "#6f00be"];

interface Props { genres: TopGenre[] }

export default function GenreChart({ genres }: Props) {
  if (!genres.length) return null;
  const data = genres.map((g, i) => ({ name: g.genre, value: g.count, color: COLORS[i % COLORS.length] }));

  return (
    <div className="glass-panel p-8 rounded-2xl h-full">
      <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase mb-6">
        Genre Distribution
      </h3>
      <div className="relative">
        <ResponsiveContainer width="100%" height={180}>
          <PieChart>
            <Pie
              data={data} cx="50%" cy="50%"
              innerRadius={55} outerRadius={80}
              paddingAngle={3} dataKey="value"
            >
              {data.map((entry, i) => (
                <Cell key={i} fill={entry.color} stroke="transparent" />
              ))}
            </Pie>
            <Tooltip
              content={({ active, payload }) =>
                active && payload?.[0] ? (
                  <div className="glass-panel px-3 py-2 rounded text-[12px]">
                    <p className="font-label font-bold" style={{ color: payload[0].payload.color }}>
                      {payload[0].name}
                    </p>
                    <p className="text-on-surface-variant">{payload[0].value} watches</p>
                  </div>
                ) : null
              }
            />
          </PieChart>
        </ResponsiveContainer>

        {/* Center label */}
        <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none">
          <span className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface opacity-60">TOP</span>
          <span className="font-headline text-[20px] text-primary leading-tight text-center px-2">{genres[0]?.genre.toUpperCase()}</span>
        </div>
      </div>

      <div className="mt-4 space-y-2">
        {genres.slice(0, 4).map((g, i) => (
          <div key={g.genre} className="flex justify-between items-center">
            <span className="flex items-center gap-2 font-label text-[12px] tracking-[0.1em] font-bold">
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: COLORS[i % COLORS.length] }} />
              {g.genre}
            </span>
            <span className="font-body text-[16px] text-on-surface">{g.percentage}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

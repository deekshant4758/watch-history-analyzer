"use client";
import { useMemo } from "react";
import { HourBucket, DayBucket } from "@/types";

interface Props {
  watchByHour: HourBucket[];
  watchByDay: DayBucket[];
}

// Build a 7×24 grid: rows=days(0-6), cols=hours(0-23)
// We simulate density from the hour + day distributions
function buildHeatmapGrid(hourData: HourBucket[], dayData: DayBucket[]) {
  const maxHour = Math.max(...hourData.map((h) => h.count), 1);
  const maxDay  = Math.max(...dayData.map((d) => d.count), 1);

  return Array.from({ length: 7 }, (_, day) => {
    const dayWeight = (dayData[day]?.count ?? 0) / maxDay;
    return Array.from({ length: 24 }, (_, hour) => {
      const hourWeight = (hourData[hour]?.count ?? 0) / maxHour;
      // Combined intensity
      const intensity = (dayWeight * 0.4 + hourWeight * 0.6);
      return Math.round(intensity * 10) / 10;
    });
  });
}

function intensityToClass(v: number): string {
  if (v === 0)       return "bg-white/5";
  if (v < 0.2)       return "bg-primary/10";
  if (v < 0.4)       return "bg-primary/25";
  if (v < 0.6)       return "bg-primary/45";
  if (v < 0.8)       return "bg-primary/65";
  return "bg-primary";
}

const DAY_LABELS = ["Sun","Mon","Tue","Wed","Thu","Fri","Sat"];
const HOUR_LABELS = ["12a","3a","6a","9a","12p","3p","6p","9p"];

export default function ActivityHeatmap({ watchByHour, watchByDay }: Props) {
  const grid = useMemo(() => buildHeatmapGrid(watchByHour, watchByDay), [watchByHour, watchByDay]);

  return (
    <div className="glass-panel p-8 rounded-2xl">
      <div className="flex justify-between items-center mb-6">
        <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase">
          Watching Activity Heatmap
        </h3>
        <div className="flex items-center gap-2 text-[10px] font-label font-bold text-on-surface-variant">
          <span>Less</span>
          {[0, 0.2, 0.4, 0.65, 1].map((v, i) => (
            <div key={i} className={`heatmap-cell ${intensityToClass(v)}`} />
          ))}
          <span>More</span>
        </div>
      </div>

      {/* Hour labels */}
      <div className="flex ml-10 mb-1">
        {HOUR_LABELS.map((l, i) => (
          <div key={i} className="flex-1 text-[9px] text-on-surface-variant font-label font-bold text-center"
            style={{ marginLeft: i === 0 ? 0 : undefined }}>
            {l}
          </div>
        ))}
      </div>

      <div className="overflow-x-auto">
        <div className="min-w-[400px]">
          {grid.map((row, day) => (
            <div key={day} className="flex items-center gap-0.5 mb-0.5">
              <span className="text-[9px] text-on-surface-variant font-label font-bold w-9 text-right pr-2">
                {DAY_LABELS[day]}
              </span>
              {row.map((v, hour) => (
                <div
                  key={hour}
                  title={`${DAY_LABELS[day]} ${hour}:00`}
                  className={`heatmap-cell flex-1 transition-opacity hover:opacity-75 cursor-default ${intensityToClass(v)}`}
                />
              ))}
            </div>
          ))}
        </div>
      </div>

      <p className="text-[12px] font-body text-on-surface-variant mt-4 opacity-60">
        Peak activity on {watchByDay.reduce((a, b) => a.count > b.count ? a : b, watchByDay[0])?.label ?? "—"}s.
      </p>
    </div>
  );
}

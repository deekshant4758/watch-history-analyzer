"use client";
import { motion } from "framer-motion";
import { Insight } from "@/types";

const ICON_MAP: Record<string, string> = {
  clock: "schedule", fire: "local_fire_department", moon: "bedtime",
  sun: "wb_sunny", calendar: "calendar_today", heart: "favorite",
  tv: "tv", film: "movie", trophy: "emoji_events", star: "star",
};

const TYPE_COLOR: Record<string, string> = {
  milestone:   "border-l-primary text-primary",
  habit:       "border-l-tertiary text-tertiary",
  binge:       "border-l-primary-container text-primary-container",
  personality: "border-l-secondary text-secondary",
  genre:       "border-l-tertiary text-tertiary",
  platform:    "border-l-secondary text-secondary",
};

interface Props { insight: Insight; index: number }

export default function InsightCard({ insight, index }: Props) {
  const colorClass = TYPE_COLOR[insight.type] ?? TYPE_COLOR.milestone;
  const [borderColor, textColor] = colorClass.split(" ");

  return (
    <motion.div
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.08 }}
      className={`glass-panel p-6 rounded-xl border-l-4 ${borderColor}`}
    >
      <div className="flex items-start gap-4">
        <div className={`p-2 bg-white/5 rounded-lg shrink-0 ${textColor}`}>
          <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
            {ICON_MAP[insight.icon] ?? "star"}
          </span>
        </div>
        <div className="min-w-0">
          <div className="flex items-center justify-between gap-2 mb-1">
            <p className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface">{insight.title}</p>
            {insight.value && (
              <span className={`font-label text-[10px] tracking-[0.1em] font-bold shrink-0 ${textColor}`}>
                {insight.value}
              </span>
            )}
          </div>
          <p className="font-body text-[14px] text-on-surface-variant leading-relaxed">{insight.description}</p>
        </div>
      </div>
    </motion.div>
  );
}

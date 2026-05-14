"use client";
import { motion } from "framer-motion";
import { TopTitle } from "@/types";

interface Props {
  title: string;
  items: TopTitle[];
  icon: string;
  accentColor?: string;
}

export default function TopTitlesList({ title, items, icon, accentColor = "text-primary" }: Props) {
  return (
    <div className="glass-panel p-8 rounded-2xl">
      <div className="flex items-center gap-3 mb-6">
        <span className={`material-symbols-outlined ${accentColor}`}>{icon}</span>
        <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase">{title}</h3>
      </div>
      <div className="space-y-3">
        {items.slice(0, 8).map((item, i) => (
          <motion.div
            key={item.slug ?? item.title}
            initial={{ opacity: 0, x: -12 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: i * 0.06 }}
            className="flex items-center justify-between gap-4 group"
          >
            <div className="flex items-center gap-3 min-w-0">
              <span className={`font-headline text-[14px] w-6 shrink-0 ${i === 0 ? accentColor : "text-on-surface-variant"}`}>
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className="min-w-0">
                <p className="font-label text-[12px] tracking-[0.05em] font-bold text-on-surface truncate">{item.title}</p>
                {item.year && <p className="text-[11px] text-on-surface-variant">{item.year}</p>}
              </div>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <div className="h-1 rounded-full bg-white/10 w-16 overflow-hidden">
                <div
                  className={`h-full rounded-full neon-gradient`}
                  style={{ width: `${Math.round((item.plays / (items[0]?.plays ?? 1)) * 100)}%` }}
                />
              </div>
              <span className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant w-12 text-right">
                {item.plays}×
              </span>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

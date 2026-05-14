"use client";
import AnimatedCounter from "./AnimatedCounter";

interface Props {
  icon: string;
  label: string;
  value: number;
  suffix?: string;
  badge?: string;
  accentColor?: "primary" | "secondary" | "tertiary" | "primary-container";
  glow?: boolean;
}

const colorMap: Record<string, string> = {
  primary:           "text-primary hover:border-primary/50",
  secondary:         "text-secondary hover:border-secondary/50",
  tertiary:          "text-tertiary hover:border-tertiary/50",
  "primary-container": "text-primary-container hover:border-primary-container/50",
};

export default function KpiCard({ icon, label, value, suffix = "", badge, accentColor = "primary", glow }: Props) {
  const accent = colorMap[accentColor] ?? colorMap.primary;

  return (
    <div className={`glass-panel p-8 rounded-2xl group transition-all duration-300 ${glow ? "glow-red" : ""}`}>
      <div className="flex justify-between items-start mb-4">
        <span className={`material-symbols-outlined text-[32px] ${accent.split(" ")[0]}`}>{icon}</span>
        {badge && (
          <span className={`font-label text-[10px] tracking-[0.1em] font-bold px-2 py-1 rounded ${accent.split(" ")[0]} bg-current/10`}
            style={{ backgroundColor: "rgba(255,180,171,0.1)" }}>
            {badge}
          </span>
        )}
      </div>
      <p className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant mb-1">{label}</p>
      <h3 className="font-headline text-[48px] leading-none tracking-tight text-on-surface">
        <AnimatedCounter to={value} />
        {suffix && <span className="text-[16px] font-body opacity-60 ml-1">{suffix}</span>}
      </h3>
    </div>
  );
}

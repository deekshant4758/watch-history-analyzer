"use client";
import { useRef } from "react";
import { motion } from "framer-motion";
import { PersonalityStats } from "@/types";

interface Props {
  personality: PersonalityStats;
  shareId: string;
  platformName: string;
}

export default function ShareCard({ personality, shareId, platformName }: Props) {
  const cardRef = useRef<HTMLDivElement>(null);

  const copyLink = () => {
    const url = `${window.location.origin}/result?id=${shareId}`;
    navigator.clipboard.writeText(url);
  };

  const shareTwitter = () => {
    const text = encodeURIComponent(personality.headline.shareText);
    const url  = encodeURIComponent(`${window.location.origin}/result?id=${shareId}`);
    window.open(`https://twitter.com/intent/tweet?text=${text}&url=${url}`, "_blank");
  };

  return (
    <div className="space-y-6">
      {/* The card itself */}
      <motion.div
        ref={cardRef}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        className="relative rounded-2xl overflow-hidden border border-white/10"
        style={{ background: "linear-gradient(135deg, #0e0e0e 0%, #1a001a 50%, #0e0e0e 100%)" }}
      >
        {/* Glow blobs */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] rounded-full pointer-events-none" />
        <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/10 blur-[80px] rounded-full pointer-events-none" />

        <div className="relative z-10 p-10">
          {/* Platform badge */}
          <div className="flex items-center justify-between mb-8">
            <span className="font-label text-[10px] tracking-[0.15em] font-bold text-on-surface-variant uppercase">
              {platformName} WRAPPED
            </span>
            {personality.recapYear && (
              <span className="font-label text-[10px] tracking-[0.1em] font-bold text-primary">{personality.recapYear}</span>
            )}
          </div>

          {/* Personality type */}
          <h2 className="font-headline text-[48px] leading-none text-on-surface mb-2 uppercase">
            {personality.personalityType}
          </h2>
          <p className="font-body text-[18px] text-on-surface-variant mb-10 italic">
            "{personality.personalityTagline}"
          </p>

          {/* Big stats grid */}
          <div className="grid grid-cols-2 gap-4 mb-10">
            {[
              { label: "HOURS WATCHED", value: personality.estimatedHours.toLocaleString(), suffix: "h" },
              { label: "TITLES WATCHED", value: personality.uniqueMovies + personality.uniqueShows, suffix: "" },
              { label: "PEAK DAY",  value: personality.peakDay,  suffix: "" },
              { label: "PEAK MONTH", value: personality.peakMonth.split(" ")[0].slice(0, 3).toUpperCase(), suffix: "" },
            ].map((s) => (
              <div key={s.label} className="glass-panel p-4 rounded-xl">
                <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mb-1">{s.label}</p>
                <p className="font-headline text-[32px] leading-none text-primary">
                  {s.value}{s.suffix}
                </p>
              </div>
            ))}
          </div>

          {/* Top title */}
          {personality.headline.topTitle && (
            <div className="border-t border-white/10 pt-6">
              <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mb-1">MOST WATCHED</p>
              <p className="font-headline text-[24px] text-on-surface">{personality.headline.topTitle}</p>
            </div>
          )}

          {/* Night owl badge */}
          {personality.isNightOwl && (
            <div className="mt-4 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20">
              <span className="material-symbols-outlined text-secondary text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
              <span className="font-label text-[10px] tracking-[0.1em] font-bold text-secondary">NIGHT OWL</span>
            </div>
          )}
        </div>
      </motion.div>

      {/* Share actions */}
      <div className="flex flex-col sm:flex-row gap-3">
        <button
          onClick={shareTwitter}
          className="flex-1 flex items-center justify-center gap-2 h-12 neon-gradient rounded-xl font-label text-[12px] tracking-[0.1em] font-bold text-white glow-primary hover:scale-105 active:scale-95 transition-all"
        >
          <span className="material-symbols-outlined text-[18px]">share</span>
          SHARE ON X / TWITTER
        </button>
        <button
          onClick={copyLink}
          className="flex-1 flex items-center justify-center gap-2 h-12 glass-panel border border-white/20 rounded-xl font-label text-[12px] tracking-[0.1em] font-bold text-on-surface hover:bg-white/5 transition-colors"
        >
          <span className="material-symbols-outlined text-[18px]">link</span>
          COPY LINK
        </button>
      </div>
    </div>
  );
}

"use client";
import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useSearchParams, useRouter } from "next/navigation";
import { PersonalityStats } from "@/types";
import { fetchCard } from "@/lib/api";
import TopBar from "@/components/layout/TopBar";

const SLIDE_DURATION = 5000; // ms per auto-advance

interface Slide {
  id: string;
  render: (p: PersonalityStats) => React.ReactNode;
}

const SLIDES: Slide[] = [
  {
    id: "opener",
    render: (p) => (
      <div className="flex flex-col items-center justify-center h-full text-center gap-6">
        <motion.p className="font-label text-[12px] tracking-[0.2em] font-bold text-primary"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          YOUR {p.recapYear ?? "ALL-TIME"} WRAPPED
        </motion.p>
        <motion.h1 className="font-headline text-[clamp(48px,10vw,100px)] leading-none text-on-surface"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}>
          {p.personalityType.toUpperCase()}
        </motion.h1>
        <motion.p className="font-body text-[20px] text-on-surface-variant italic max-w-md"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.7 }}>
          "{p.personalityTagline}"
        </motion.p>
      </div>
    ),
  },
  {
    id: "hours",
    render: (p) => (
      <div className="flex flex-col items-center justify-center h-full text-center gap-4">
        <motion.p className="font-label text-[12px] tracking-[0.2em] font-bold text-on-surface-variant"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          THIS YEAR YOU SPENT
        </motion.p>
        <motion.div
          initial={{ scale: 0.5, opacity: 0 }} animate={{ scale: 1, opacity: 1 }}
          transition={{ delay: 0.4, type: "spring", stiffness: 120 }}>
          <span className="font-headline text-[clamp(80px,18vw,160px)] leading-none text-primary">
            {p.estimatedHours.toLocaleString()}
          </span>
          <span className="font-headline text-[40px] text-primary"> HOURS</span>
        </motion.div>
        <motion.p className="font-body text-[20px] text-on-surface-variant"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
          watching content — that's {Math.round(p.estimatedHours / 24)} full days
        </motion.p>
      </div>
    ),
  },
  {
    id: "topTitle",
    render: (p) => (
      <div className="flex flex-col items-center justify-center h-full text-center gap-6">
        <motion.p className="font-label text-[12px] tracking-[0.2em] font-bold text-on-surface-variant"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          YOUR MOST WATCHED
        </motion.p>
        <motion.h2 className="font-headline text-[clamp(32px,7vw,72px)] leading-tight text-on-surface max-w-xl"
          initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.5 }}>
          {p.headline.topTitle}
        </motion.h2>
        {p.topMovies[0] && (
          <motion.p className="font-body text-[18px] text-on-surface-variant"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}>
            Watched {p.topMovies[0].plays}× this period
          </motion.p>
        )}
      </div>
    ),
  },
  {
    id: "streak",
    render: (p) => (
      <div className="flex flex-col items-center justify-center h-full text-center gap-4">
        <motion.span className="material-symbols-outlined text-primary-container text-[80px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
          initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: 0.3, type: "spring" }}>
          local_fire_department
        </motion.span>
        <motion.p className="font-label text-[12px] tracking-[0.2em] font-bold text-on-surface-variant"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          LONGEST BINGE STREAK
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          <span className="font-headline text-[clamp(80px,15vw,140px)] leading-none text-primary">
            {p.longestBingeStreak?.days ?? 0}
          </span>
          <span className="font-headline text-[36px] text-primary"> DAYS</span>
        </motion.div>
        <motion.p className="font-body text-[18px] text-on-surface-variant"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1 }}>
          in a row — {p.longestBingeStreak?.count ?? 0} titles powered through
        </motion.p>
      </div>
    ),
  },
  {
    id: "peakDay",
    render: (p) => (
      <div className="flex flex-col items-center justify-center h-full text-center gap-6">
        <motion.p className="font-label text-[12px] tracking-[0.2em] font-bold text-on-surface-variant"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.2 }}>
          YOUR FAVOURITE WATCH DAY
        </motion.p>
        <motion.h2 className="font-headline text-[clamp(64px,15vw,140px)] leading-none text-secondary"
          initial={{ opacity: 0, scale: 0.7 }} animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.5, type: "spring" }}>
          {p.peakDay.toUpperCase()}
        </motion.h2>
        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.9 }}
          className="flex items-center gap-3">
          {p.isNightOwl && (
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-secondary/10 border border-secondary/20 font-label text-[12px] tracking-[0.1em] font-bold text-secondary">
              <span className="material-symbols-outlined text-[16px]" style={{ fontVariationSettings: "'FILL' 1" }}>bedtime</span>
              NIGHT OWL — {p.lateNightPercentage}% after 10pm
            </span>
          )}
        </motion.div>
      </div>
    ),
  },
  {
    id: "outro",
    render: (p) => (
      <div className="flex flex-col items-center justify-center h-full text-center gap-6">
        <motion.span className="material-symbols-outlined text-primary text-[80px]"
          style={{ fontVariationSettings: "'FILL' 1" }}
          initial={{ opacity: 0, rotate: -20 }} animate={{ opacity: 1, rotate: 0 }}
          transition={{ delay: 0.3, type: "spring" }}>
          auto_awesome
        </motion.span>
        <motion.p className="font-label text-[12px] tracking-[0.2em] font-bold text-primary"
          initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.5 }}>
          YOUR DIGITAL LEGACY
        </motion.p>
        <motion.h1 className="font-headline text-[clamp(40px,8vw,84px)] leading-none text-on-surface"
          initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.7 }}>
          {p.totalWatchEvents.toLocaleString()}
          <br /><span className="text-primary">MOMENTS</span><br />WATCHED
        </motion.h1>
      </div>
    ),
  },
];

export default function RecapPage() {
  const searchParams = useSearchParams();
  const router       = useRouter();
  const shareId      = searchParams.get("id");

  const [personality, setPersonality] = useState<PersonalityStats | null>(null);
  const [slide, setSlide]             = useState(0);
  const [loading, setLoading]         = useState(true);
  const [paused, setPaused]           = useState(false);

  useEffect(() => {
    if (!shareId) { router.push("/"); return; }
    fetchCard(shareId).then((c) => { setPersonality(c.personality); setLoading(false); }).catch(() => router.push("/"));
  }, [shareId, router]);

  // Auto-advance
  useEffect(() => {
    if (!personality || paused) return;
    const t = setTimeout(() => setSlide((s) => (s + 1) % SLIDES.length), SLIDE_DURATION);
    return () => clearTimeout(t);
  }, [slide, personality, paused]);

  if (loading || !personality) {
    return (
      <div className="h-screen flex items-center justify-center bg-background">
        <span className="material-symbols-outlined text-primary text-[60px] animate-spin">refresh</span>
      </div>
    );
  }

  const currentSlide = SLIDES[slide];
  const progress     = ((slide + 1) / SLIDES.length) * 100;

  return (
    <div className="h-screen flex flex-col bg-background overflow-hidden" onClick={() => setSlide((s) => Math.min(s + 1, SLIDES.length - 1))}>
      {/* Top bar with progress segments */}
      <div className="flex gap-1 p-3 z-50">
        {SLIDES.map((_, i) => (
          <div key={i} className="flex-1 h-1 rounded-full bg-white/20 overflow-hidden">
            <div
              className={`h-full rounded-full transition-all duration-300 ${i < slide ? "bg-primary w-full" : i === slide ? "bg-primary" : "w-0"}`}
              style={i === slide ? { width: `${paused ? 50 : 100}%`, transition: `width ${SLIDE_DURATION}ms linear` } : undefined}
            />
          </div>
        ))}
      </div>

      {/* Slide */}
      <div className="flex-1 relative">
        {/* Ambient glow */}
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-64 h-64 bg-primary/10 blur-[100px] rounded-full" />
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-secondary/8 blur-[100px] rounded-full" />
        </div>

        <AnimatePresence mode="wait">
          <motion.div
            key={currentSlide.id}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 flex items-center justify-center px-8 md:px-20"
          >
            {currentSlide.render(personality)}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Bottom controls */}
      <div className="flex items-center justify-between p-6 z-50" onClick={(e) => e.stopPropagation()}>
        <button onClick={() => setSlide((s) => Math.max(s - 1, 0))}
          className="p-3 glass-panel rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-on-surface-variant">arrow_back</span>
        </button>

        <div className="flex items-center gap-4">
          <button onClick={() => setPaused((p) => !p)}
            className="p-3 glass-panel rounded-full hover:bg-white/10 transition-colors">
            <span className="material-symbols-outlined text-on-surface-variant">
              {paused ? "play_arrow" : "pause"}
            </span>
          </button>
          <button onClick={() => router.push(`/result?id=${shareId}`)}
            className="px-6 py-3 neon-gradient rounded-full font-label text-[12px] tracking-[0.1em] font-bold text-white hover:scale-105 transition-transform">
            FULL STATS
          </button>
        </div>

        <button onClick={() => setSlide((s) => Math.min(s + 1, SLIDES.length - 1))}
          className="p-3 glass-panel rounded-full hover:bg-white/10 transition-colors">
          <span className="material-symbols-outlined text-on-surface-variant">arrow_forward</span>
        </button>
      </div>
    </div>
  );
}

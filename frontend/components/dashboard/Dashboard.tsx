"use client";
import { motion } from "framer-motion";
import { PersonalityStats } from "@/types";
import KpiCard from "@/components/ui/KpiCard";
import ActivityHeatmap from "@/components/charts/ActivityHeatmap";
import MonthlyBarChart from "@/components/charts/MonthlyBarChart";
import YearlyBarChart from "@/components/charts/YearlyBarChart";
import GenreChart from "@/components/charts/GenreChart";
import TopTitlesList from "@/components/cards/TopTitlesList";
import InsightCard from "@/components/cards/InsightCard";
import ShareCard from "@/components/share/ShareCard";

interface Props {
  personality: PersonalityStats;
  shareId: string;
  platformName: string;
  title: string | null;
}

const fadeUp = (delay = 0) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { delay, duration: 0.5 },
});

export default function Dashboard({ personality, shareId, platformName, title }: Props) {
  const hrs   = personality.estimatedHours;
  const days  = Math.round(hrs / 24);

  return (
    <div className="space-y-12">

      {/* ── Header ── */}
      <motion.div {...fadeUp(0)} className="text-center md:text-left">
        <p className="font-label text-[12px] tracking-[0.2em] font-bold text-primary mb-2">
          {platformName.toUpperCase()} WRAPPED
          {personality.recapYear ? ` · ${personality.recapYear}` : " · ALL TIME"}
        </p>
        <h1 className="font-headline text-[clamp(36px,6vw,84px)] leading-none text-on-surface">
          {title ?? "YOUR DIGITAL LEGACY"}
        </h1>
        <p className="font-body text-[18px] text-on-surface-variant mt-3 italic">
          "{personality.personalityTagline}"
        </p>
      </motion.div>

      {/* ── KPI row ── */}
      <motion.section {...fadeUp(0.1)} className="grid grid-cols-2 lg:grid-cols-4 gap-6">
        <KpiCard icon="schedule"              label="ESTIMATED HOURS"  value={hrs}                          suffix="h"      accentColor="primary"    badge="+12%" />
        <KpiCard icon="movie"                 label="MOVIES LOGGED"    value={personality.uniqueMovies}     suffix=" films"  accentColor="secondary"  badge="PRO" />
        <KpiCard icon="tv"                    label="SHOWS TRACKED"    value={personality.uniqueShows}      suffix=" series" accentColor="tertiary" />
        <KpiCard icon="local_fire_department" label="BINGE STREAK"     value={personality.longestBingeStreak?.days ?? 0} suffix=" days" accentColor="primary-container" glow />
      </motion.section>

      {/* ── Personality banner ── */}
      <motion.section {...fadeUp(0.15)}>
        <div className="glass-panel p-10 rounded-2xl relative overflow-hidden border-primary/20 bg-primary/5">
          <div className="absolute -top-16 -right-16 w-48 h-48 bg-primary/15 blur-[80px] rounded-full pointer-events-none" />
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center relative z-10">
            <div>
              <span className="font-label text-[12px] tracking-[0.2em] font-bold text-primary mb-4 block">
                YOUR PERSONALITY TYPE
              </span>
              <h2 className="font-headline text-[48px] leading-none text-on-surface mb-4">
                {personality.personalityType.toUpperCase()}
              </h2>
              <p className="font-body text-[18px] text-on-surface-variant">
                {personality.headline.shareText.split("!")[0]}!
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              {[
                { label: "TOTAL WATCHES",  value: personality.totalWatchEvents.toLocaleString() },
                { label: "PEAK MONTH",     value: personality.peakMonth },
                { label: "PEAK DAY",       value: personality.peakDay },
                { label: "NIGHT OWL",      value: personality.isNightOwl ? "YES 🌙" : "NO ☀️" },
              ].map((s) => (
                <div key={s.label} className="glass-panel p-4 rounded-xl">
                  <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mb-1">{s.label}</p>
                  <p className="font-headline text-[20px] text-primary leading-tight">{s.value}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── Heatmap + Genre ── */}
      <motion.section {...fadeUp(0.2)} className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <ActivityHeatmap watchByHour={personality.watchByHour} watchByDay={personality.watchByDayOfWeek} />
        </div>
        <div>
          <GenreChart genres={personality.topGenres} />
        </div>
      </motion.section>

      {/* ── Monthly + Yearly ── */}
      <motion.section {...fadeUp(0.25)} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <MonthlyBarChart data={personality.monthlyTrends} />
        <YearlyBarChart  data={personality.yearlyTrends} peakYear={personality.peakYear} />
      </motion.section>

      {/* ── Top content ── */}
      <motion.section {...fadeUp(0.3)} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <TopTitlesList title="Top Movies"  items={personality.topMovies} icon="movie" accentColor="text-primary" />
        <TopTitlesList title="Top Shows"   items={personality.topShows}  icon="tv"    accentColor="text-secondary" />
      </motion.section>

      {/* ── Watch time deep dive ── */}
      <motion.section {...fadeUp(0.32)}>
        <div className="glass-panel p-10 rounded-2xl">
          <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase mb-8">
            Viewing Patterns
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* By hour bar */}
            <div>
              <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mb-3">BY HOUR</p>
              <div className="flex items-end gap-0.5 h-20">
                {personality.watchByHour.map((b) => {
                  const maxH = Math.max(...personality.watchByHour.map((h) => h.count), 1);
                  const pct  = Math.round((b.count / maxH) * 100);
                  return (
                    <div
                      key={b.hour}
                      title={`${b.hour}:00 — ${b.count}`}
                      className={`flex-1 rounded-t transition-all ${b.hour === personality.peakHour ? "bg-primary" : "bg-white/15"}`}
                      style={{ height: `${Math.max(pct, 4)}%` }}
                    />
                  );
                })}
              </div>
              <div className="flex justify-between mt-1">
                <span className="font-label text-[9px] text-on-surface-variant">12a</span>
                <span className="font-label text-[9px] text-on-surface-variant">12p</span>
                <span className="font-label text-[9px] text-on-surface-variant">11p</span>
              </div>
            </div>

            {/* By day bar */}
            <div>
              <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mb-3">BY DAY</p>
              <div className="flex items-end gap-1 h-20">
                {personality.watchByDayOfWeek.map((b) => {
                  const maxD = Math.max(...personality.watchByDayOfWeek.map((d) => d.count), 1);
                  const pct  = Math.round((b.count / maxD) * 100);
                  const isPeak = b.label === personality.peakDay;
                  return (
                    <div key={b.day} className="flex-1 flex flex-col items-center gap-1">
                      <div
                        className={`w-full rounded-t ${isPeak ? "bg-secondary" : "bg-white/15"}`}
                        style={{ height: `${Math.max(pct, 4)}%` }}
                      />
                      <span className={`font-label text-[8px] font-bold ${isPeak ? "text-secondary" : "text-on-surface-variant"}`}>
                        {b.label[0]}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Late night stats */}
            <div className="glass-panel p-6 rounded-xl flex flex-col justify-between">
              <div>
                <span className="material-symbols-outlined text-tertiary text-[28px] mb-3 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                  bedtime
                </span>
                <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mb-1">LATE NIGHT VIEWING</p>
                <p className="font-headline text-[40px] text-tertiary leading-none">{personality.lateNightPercentage}%</p>
                <p className="font-body text-[14px] text-on-surface-variant mt-1">after 10 PM</p>
              </div>
              {personality.lateNightTopTitles[0] && (
                <p className="font-label text-[10px] tracking-[0.1em] font-bold text-on-surface-variant mt-4">
                  TOP: <span className="text-on-surface">{personality.lateNightTopTitles[0]}</span>
                </p>
              )}
            </div>
          </div>
        </div>
      </motion.section>

      {/* ── Binge streaks ── */}
      {personality.bingeStreaks.length > 0 && (
        <motion.section {...fadeUp(0.35)}>
          <div className="glass-panel p-8 rounded-2xl">
            <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase mb-6">
              Top Binge Streaks
            </h3>
            <div className="space-y-3">
              {personality.bingeStreaks.slice(0, 5).map((streak, i) => (
                <div key={i} className="flex items-center justify-between gap-4 p-4 bg-white/5 rounded-xl">
                  <div className="flex items-center gap-4">
                    <span className={`font-headline text-[24px] leading-none ${i === 0 ? "text-primary" : "text-on-surface-variant"}`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <p className="font-label text-[12px] tracking-[0.05em] font-bold text-on-surface">
                        {streak.startDate} → {streak.endDate}
                      </p>
                      <p className="font-body text-[12px] text-on-surface-variant">{streak.count} titles watched</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="material-symbols-outlined text-primary-container text-[20px]" style={{ fontVariationSettings: "'FILL' 1" }}>
                      local_fire_department
                    </span>
                    <span className="font-headline text-[24px] text-primary">{streak.days}</span>
                    <span className="font-label text-[10px] text-on-surface-variant tracking-[0.1em] font-bold">DAYS</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </motion.section>
      )}

      {/* ── Insights ── */}
      <motion.section {...fadeUp(0.4)}>
        <h3 className="font-label text-[12px] tracking-[0.1em] font-bold text-on-surface-variant uppercase mb-6">
          Personalized Insights
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {personality.insights.map((insight, i) => (
            <InsightCard key={i} insight={insight} index={i} />
          ))}
        </div>
      </motion.section>

      {/* ── Share card ── */}
      <motion.section {...fadeUp(0.45)} className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
        <div>
          <h3 className="font-headline text-[32px] mb-2">Share Your Legacy</h3>
          <p className="font-body text-[16px] text-on-surface-variant mb-6">
            You've been officially ranked as a{" "}
            <span className="text-primary font-semibold">{personality.personalityType}</span>.
            Share it with the world.
          </p>
          <div className="glass-panel p-6 rounded-xl space-y-3">
            {[
              { icon: "schedule", label: "Estimated Hours", value: `${hrs.toLocaleString()}h (~${days} days)` },
              { icon: "movie",    label: "Unique Movies",   value: personality.uniqueMovies.toLocaleString() },
              { icon: "tv",       label: "Unique Shows",    value: personality.uniqueShows.toLocaleString() },
              { icon: "replay",   label: "Rewatches",       value: personality.totalRewatches.toLocaleString() },
            ].map((s) => (
              <div key={s.label} className="flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <span className="material-symbols-outlined text-on-surface-variant text-[18px]">{s.icon}</span>
                  <span className="font-label text-[12px] tracking-[0.05em] font-bold text-on-surface-variant">{s.label}</span>
                </div>
                <span className="font-body text-[16px] text-on-surface">{s.value}</span>
              </div>
            ))}
          </div>
        </div>
        <ShareCard personality={personality} shareId={shareId} platformName={platformName} />
      </motion.section>

    </div>
  );
}

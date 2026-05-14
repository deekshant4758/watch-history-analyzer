"use client";
import { motion } from "framer-motion";
import Link from "next/link";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";

const fadeUp = { hidden: { opacity: 0, y: 32 }, show: { opacity: 1, y: 0 } };

export default function HomePage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1">
        {/* ── Hero ── */}
        <section className="relative min-h-[92vh] flex items-center justify-center overflow-hidden px-5 md:px-0">
          {/* Background */}
          <div className="absolute inset-0 z-0">
            <div className="w-full h-full bg-gradient-to-br from-[#0e0e0e] via-[#1a001a] to-[#0e0e0e]" />
            <div className="absolute inset-0 movie-vignette" />
            {/* Ambient orbs */}
            <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary/8 blur-[120px] rounded-full" />
            <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-secondary/6 blur-[120px] rounded-full" />
          </div>

          <div className="relative z-10 max-w-4xl w-full text-center">
            <motion.p
              variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.1 }}
              className="font-label text-[12px] tracking-[0.15em] font-bold text-primary mb-4"
            >
              CINEMATIC INTELLIGENCE
            </motion.p>
            <motion.h1
              variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.2 }}
              className="font-headline text-[clamp(36px,8vw,84px)] leading-[0.95] mb-6 text-on-background drop-shadow-2xl"
            >
              YOUR CINEMATIC LEGACY,{" "}
              <span className="text-primary">DECODED.</span>
            </motion.h1>
            <motion.p
              variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.35 }}
              className="font-body text-[18px] text-on-surface-variant mb-12 max-w-2xl mx-auto"
            >
              Transform your raw Trakt data into stunning visual narratives. Discover
              your true watch patterns through the lens of a private screening room.
            </motion.p>

            {/* Upload card */}
            <motion.div
              variants={fadeUp} initial="hidden" animate="show" transition={{ delay: 0.5 }}
              className="glass-panel p-10 rounded-xl border border-white/10 mx-auto max-w-lg group transition-all duration-500 hover:border-primary/30"
            >
              <div className="flex flex-col items-center justify-center gap-6 border-2 border-dashed border-white/20 rounded-lg p-10 hover:bg-white/5 transition-colors">
                <div className="w-16 h-16 neon-gradient rounded-full flex items-center justify-center glow-primary group-hover:scale-110 transition-transform duration-300">
                  <span className="material-symbols-outlined text-[32px] text-white">upload_file</span>
                </div>
                <div>
                  <h3 className="font-body text-[20px] font-semibold text-on-surface mb-1">Drop your Trakt ZIP here</h3>
                  <p className="font-body text-[16px] text-on-surface-variant">or click to browse your local files</p>
                </div>
                <Link href="/upload"
                  className="neon-gradient px-10 py-4 rounded-full font-label text-[12px] tracking-[0.1em] font-bold text-white glow-primary hover:scale-105 active:scale-95 transition-all inline-block">
                  UPLOAD DATA
                </Link>
              </div>
              <div className="mt-5 flex items-center justify-center gap-2 text-on-surface-variant">
                <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
                <span className="font-label text-[12px] tracking-[0.1em] font-bold">YOUR DATA STAYS LOCAL. NO CLOUD UPLOADS.</span>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ── How it works ── */}
        <section className="py-24 max-w-[1440px] mx-auto px-5 md:px-[64px]">
          <motion.div
            initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }} transition={{ duration: 0.6 }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {[
              { num: "1", color: "border-l-primary", iconColor: "text-primary", icon: "history", title: "EXPORT", body: "Go to your Trakt Settings and request a full data export. You'll receive a ZIP file containing your history." },
              { num: "2", color: "border-l-secondary", iconColor: "text-secondary", icon: "query_stats", title: "ANALYZE", body: "Drag the ZIP file above. Our engine parses your CSVs instantly in your browser without ever hitting our servers." },
              { num: "3", color: "border-l-tertiary", iconColor: "text-tertiary", icon: "auto_awesome", title: "REVEAL", body: "Explore immersive charts, genre breakdowns, and binge-watching streaks in high-fidelity obsidian mode." },
            ].map((step) => (
              <div key={step.num} className={`glass-panel p-8 rounded-xl border-l-4 ${step.color}`}>
                <span className={`material-symbols-outlined ${step.iconColor} text-[40px] mb-6 block`}>{step.icon}</span>
                <h3 className="font-headline text-[24px] mb-4">{step.num}. {step.title}</h3>
                <p className="font-body text-[16px] text-on-surface-variant">{step.body}</p>
              </div>
            ))}
          </motion.div>
        </section>

        {/* ── FAQ ── */}
        <section className="py-24 bg-surface-container-lowest">
          <div className="max-w-[1440px] mx-auto px-5 md:px-[64px]">
            <h2 className="font-headline text-[48px] mb-10">
              FREQUENTLY ASKED <span className="text-secondary">QUESTIONS</span>
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
              <div className="space-y-4">
                {[
                  { q: "Is my data secure?", a: "Absolutely. The Analyzer is a client-side tool. Your ZIP is processed in your browser. No raw data is permanently stored." },
                  { q: "What files are supported?", a: "We support the standard Trakt Export ZIP which includes watched-history-*.json, watched-movies.json, and watched-shows.json." },
                  { q: "Can I export the visualizations?", a: "Yes — share your personality card directly to Twitter/X, or copy the link to your unique results page." },
                ].map((faq) => (
                  <details key={faq.q} className="group glass-panel rounded-xl overflow-hidden">
                    <summary className="flex justify-between items-center p-6 cursor-pointer hover:bg-white/5 transition-colors list-none">
                      <span className="font-body text-[20px] font-semibold">{faq.q}</span>
                      <span className="material-symbols-outlined transition-transform group-open:rotate-180">expand_more</span>
                    </summary>
                    <p className="px-6 pb-6 font-body text-[16px] text-on-surface-variant border-t border-white/5 pt-4">{faq.a}</p>
                  </details>
                ))}
              </div>
              <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 glow-primary">
                <div className="w-full h-full bg-gradient-to-br from-[#1a0010] to-[#0a001a] flex items-center justify-center">
                  <div className="text-center">
                    <span className="material-symbols-outlined text-primary text-[80px] mb-4 block" style={{ fontVariationSettings: "'FILL' 1" }}>
                      auto_awesome
                    </span>
                    <p className="font-headline text-[24px] text-on-surface-variant">Your dashboard preview</p>
                  </div>
                </div>
                <div className="absolute inset-0 bg-primary/5 mix-blend-overlay" />
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}

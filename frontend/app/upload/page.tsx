"use client";
import { motion } from "framer-motion";
import TopBar from "@/components/layout/TopBar";
import Footer from "@/components/layout/Footer";
import UploadDropzone from "@/components/upload/UploadDropzone";

export default function UploadPage() {
  return (
    <div className="min-h-screen flex flex-col">
      <TopBar />
      <main className="flex-1 relative overflow-hidden">
        {/* Ambient background */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-1/4 left-1/3 w-96 h-96 bg-primary/8 blur-[140px] rounded-full" />
          <div className="absolute bottom-1/4 right-1/3 w-96 h-96 bg-secondary/6 blur-[140px] rounded-full" />
        </div>

        {/* Skeleton dashboard behind (blurred) */}
        <div className="absolute inset-0 -z-10 opacity-10 pointer-events-none px-[64px] pt-12">
          <div className="grid grid-cols-12 gap-6 max-w-[1440px] mx-auto">
            <div className="col-span-8 glass-panel rounded-xl h-72 shimmer" />
            <div className="col-span-4 glass-panel rounded-xl h-72 shimmer" />
            <div className="col-span-3 glass-panel rounded-xl h-52 shimmer" />
            <div className="col-span-3 glass-panel rounded-xl h-52 shimmer" />
            <div className="col-span-3 glass-panel rounded-xl h-52 shimmer" />
            <div className="col-span-3 glass-panel rounded-xl h-52 shimmer" />
          </div>
        </div>

        <div className="max-w-[1440px] mx-auto px-5 md:px-[64px] py-20">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center mb-12"
          >
            <p className="font-label text-[12px] tracking-[0.15em] font-bold text-primary mb-3">
              STEP 1 OF 1
            </p>
            <h1 className="font-headline text-[48px] md:text-[64px] leading-none mb-4">
              UPLOAD YOUR <span className="text-primary">TRAKT DATA</span>
            </h1>
            <p className="font-body text-[18px] text-on-surface-variant max-w-xl mx-auto">
              Export your data from Trakt Settings → Data Export, then drop the ZIP below.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 32 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.5 }}
          >
            <UploadDropzone />
          </motion.div>

          {/* How to export guide */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6 max-w-3xl mx-auto"
          >
            {[
              { icon: "settings", step: "1", text: "Go to trakt.tv → Settings" },
              { icon: "download", step: "2", text: "Click Data Export → Request Export" },
              { icon: "folder_zip", step: "3", text: "Download the ZIP and upload it here" },
            ].map((s) => (
              <div key={s.step} className="flex items-center gap-4 glass-panel p-4 rounded-xl">
                <div className="w-10 h-10 neon-gradient rounded-full flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-white text-[18px]">{s.icon}</span>
                </div>
                <p className="font-body text-[14px] text-on-surface-variant">{s.text}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

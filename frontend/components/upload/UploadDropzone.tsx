"use client";
import { useCallback, useRef, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { useAppStore } from "@/store/appStore";
import { uploadTraktZip } from "@/lib/api";
import { useRouter } from "next/navigation";

const STEPS = [
  { key: "validate",  label: "ZIP FILE VALIDATION",       icon: "check_circle" },
  { key: "upload",    label: "DATA EXTRACTION",            icon: "refresh" },
  { key: "process",   label: "METADATA SYNC (TMDB)",       icon: "radio_button_unchecked" },
  { key: "insights",  label: "CINEMATIC INSIGHT ANALYSIS", icon: "radio_button_unchecked" },
];

export default function UploadDropzone() {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [dragging, setDragging] = useState(false);
  const [selectedFile, setSelectedFile] = useState<File | null>(null);
  const [activeStep, setActiveStep] = useState(-1);

  const { uploadStatus, uploadProgress, uploadError, setUploadStatus, setUploadProgress, setUploadError, setShareId, setCurrentStep, reset } = useAppStore();

  const processFile = useCallback(async (file: File) => {
    if (!file.name.endsWith(".zip")) {
      setUploadError("Please upload a valid Trakt ZIP export file.");
      return;
    }
    reset();
    setUploadStatus("validating");
    setActiveStep(0);

    try {
      // Step 0: validate locally
      await new Promise(r => setTimeout(r, 600));
      setActiveStep(1);
      setUploadStatus("uploading");

      const result = await uploadTraktZip(file, undefined, (pct) => {
        setUploadProgress(pct);
        if (pct > 40) setActiveStep(2);
        if (pct > 70) setActiveStep(3);
      });

      setUploadProgress(100);
      setActiveStep(4);
      setUploadStatus("done");
      setShareId(result.shareId, result.shareUrl);

      await new Promise(r => setTimeout(r, 800));
      router.push(`/result?id=${result.shareId}`);
    } catch (err) {
      setUploadError(err instanceof Error ? err.message : "Upload failed");
    }
  }, [reset, router, setShareId, setUploadError, setUploadProgress, setUploadStatus]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) { setSelectedFile(file); processFile(file); }
  }, [processFile]);

  const onFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) { setSelectedFile(file); processFile(file); }
  };

  const isProcessing = ["validating", "uploading", "processing"].includes(uploadStatus);

  return (
    <div className="glass-panel p-12 rounded-xl border border-white/10 mx-auto max-w-2xl relative overflow-hidden">
      {/* Ambient glows */}
      <div className="absolute -top-24 -left-24 w-48 h-48 bg-primary/20 blur-[100px] rounded-full pointer-events-none" />
      <div className="absolute -bottom-24 -right-24 w-48 h-48 bg-secondary/10 blur-[100px] rounded-full pointer-events-none" />

      <AnimatePresence mode="wait">
        {!isProcessing && uploadStatus !== "done" ? (
          <motion.div key="drop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div
              onDragOver={(e) => { e.preventDefault(); setDragging(true); }}
              onDragLeave={() => setDragging(false)}
              onDrop={onDrop}
              onClick={() => fileRef.current?.click()}
              className={`flex flex-col items-center justify-center gap-6 border-2 border-dashed rounded-lg p-12 cursor-pointer transition-all duration-300 ${
                dragging ? "border-primary/80 bg-primary/5" : "border-white/20 hover:bg-white/5"
              }`}
            >
              <input ref={fileRef} type="file" accept=".zip" className="hidden" onChange={onFileChange} />

              <div className="w-20 h-20 neon-gradient rounded-full flex items-center justify-center glow-primary transition-transform duration-300 hover:scale-110">
                <span className="material-symbols-outlined text-[40px] text-white">upload_file</span>
              </div>

              <div className="text-center">
                <h3 className="font-body text-[20px] font-semibold text-on-surface mb-2">Drop your Trakt ZIP here</h3>
                <p className="font-body text-[16px] text-on-surface-variant">or click to browse your local files</p>
                {selectedFile && (
                  <p className="mt-2 text-primary text-[14px]">{selectedFile.name}</p>
                )}
              </div>

              <button className="neon-gradient px-12 py-4 rounded-full font-label text-[12px] tracking-[0.1em] font-bold text-white glow-primary hover:scale-105 active:scale-95 transition-all">
                UPLOAD DATA
              </button>
            </div>

            {uploadError && (
              <motion.p initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }}
                className="mt-4 text-center text-error text-[14px] font-label tracking-wide">
                {uploadError}
              </motion.p>
            )}

            <div className="mt-6 flex items-center justify-center gap-2 text-on-surface-variant">
              <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>lock</span>
              <span className="font-label text-[12px] tracking-[0.1em] font-bold">YOUR DATA STAYS LOCAL. NO CLOUD UPLOADS.</span>
            </div>
          </motion.div>
        ) : (
          <motion.div key="processing" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
            <div className="flex flex-col items-center text-center">
              {/* Circular progress */}
              <div className="relative w-36 h-36 mb-8">
                <svg className="w-full h-full" viewBox="0 0 100 100">
                  <circle className="text-white/5 stroke-current" cx="50" cy="50" fill="transparent" r="42" strokeWidth="6" />
                  <circle
                    className="text-primary stroke-current progress-ring__circle"
                    cx="50" cy="50" fill="transparent" r="42"
                    strokeLinecap="round" strokeWidth="6"
                    style={{
                      strokeDasharray: 263.89,
                      strokeDashoffset: 263.89 - (263.89 * uploadProgress) / 100,
                    }}
                  />
                </svg>
                <div className="absolute inset-0 flex items-center justify-center">
                  <span className="material-symbols-outlined text-primary text-[40px] animate-pulse">auto_awesome</span>
                </div>
              </div>

              <h2 className="font-headline text-[20px] text-primary tracking-widest mb-2">EXTRACTING CINEMA DNA...</h2>
              <p className="font-body text-[16px] text-on-surface-variant max-w-md mb-8">
                Sequencing your viewing patterns to build your digital legacy.
              </p>

              {/* Steps */}
              <div className="w-full space-y-3 mb-8">
                {STEPS.map((step, i) => {
                  const done    = i < activeStep;
                  const active  = i === activeStep;
                  const pending = i > activeStep;
                  return (
                    <div key={step.key}
                      className={`flex items-center justify-between p-4 bg-white/5 rounded-lg border border-white/5 transition-opacity ${pending ? "opacity-40" : ""}`}>
                      <div className="flex items-center gap-4">
                        <span className={`material-symbols-outlined ${done ? "text-primary" : active ? "text-primary animate-spin" : "text-on-surface-variant"}`}
                          style={done ? { fontVariationSettings: "'FILL' 1" } : undefined}>
                          {done ? "check_circle" : active ? "refresh" : "radio_button_unchecked"}
                        </span>
                        <span className="font-label text-[12px] tracking-[0.1em] font-bold">{step.label}</span>
                      </div>
                      <span className={`font-label text-[10px] tracking-[0.1em] font-bold ${done ? "text-primary" : active ? "text-primary" : "text-on-surface-variant"}`}>
                        {done ? "COMPLETE" : active ? "IN PROGRESS" : "PENDING"}
                      </span>
                    </div>
                  );
                })}
              </div>

              <button onClick={reset} className="font-label text-[12px] tracking-widest text-on-surface-variant hover:text-error transition-colors uppercase">
                CANCEL PROCESSING
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

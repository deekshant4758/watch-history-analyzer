import { create } from "zustand";
import { PersonalityStats, UploadStatus } from "@/types";

interface AppState {
  // Upload flow
  uploadStatus: UploadStatus;
  uploadProgress: number;         // 0–100
  uploadError: string | null;
  shareId: string | null;
  shareUrl: string | null;
  currentStep: string;

  // Loaded card data
  personality: PersonalityStats | null;
  platformName: string | null;
  cardTitle: string | null;
  viewCount: number;

  // Actions
  setUploadStatus: (s: UploadStatus) => void;
  setUploadProgress: (n: number) => void;
  setUploadError: (e: string | null) => void;
  setShareId: (id: string, url: string) => void;
  setCurrentStep: (step: string) => void;
  setPersonality: (p: PersonalityStats, platformName: string, title: string | null, viewCount: number) => void;
  reset: () => void;
}

const initialState = {
  uploadStatus: "idle" as UploadStatus,
  uploadProgress: 0,
  uploadError: null,
  shareId: null,
  shareUrl: null,
  currentStep: "",
  personality: null,
  platformName: null,
  cardTitle: null,
  viewCount: 0,
};

export const useAppStore = create<AppState>((set) => ({
  ...initialState,

  setUploadStatus: (uploadStatus) => set({ uploadStatus }),
  setUploadProgress: (uploadProgress) => set({ uploadProgress }),
  setUploadError: (uploadError) => set({ uploadError, uploadStatus: uploadError ? "error" : "idle" }),
  setShareId: (shareId, shareUrl) => set({ shareId, shareUrl }),
  setCurrentStep: (currentStep) => set({ currentStep }),
  setPersonality: (personality, platformName, cardTitle, viewCount) =>
    set({ personality, platformName, cardTitle, viewCount }),
  reset: () => set(initialState),
}));

import { StoredPersonality } from "./personality";

export interface ApiSuccess<T> {
  success: true;
  data: T;
}

export interface ApiError {
  success: false;
  error: string;
  details?: string[];
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

// POST /api/upload/trakt
export interface UploadResult {
  shareId: string;
  shareUrl: string;       // full URL: /result?id=<shareId>
  platformId: string;
  createdAt: string;
}

// GET /api/result?id=<shareId>
export interface ShareCardResult {
  shareId: string;
  platformId: string;
  platformName: string;
  title: string | null;
  createdAt: string;
  viewCount: number;
  expiresAt: string | null;
  personality: StoredPersonality;
}

// GET /api/platforms
export interface PlatformInfo {
  id: string;
  displayName: string;
  description: string | null;
  iconUrl: string | null;
  authMethod: string;
  isActive: boolean;
}

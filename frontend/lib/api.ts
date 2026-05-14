import { ShareCardResult, UploadResult } from "@/types";

const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000";

async function handleResponse<T>(res: Response): Promise<T> {
  const json = await res.json();
  if (!json.success) throw new Error(json.error ?? "Request failed");
  return json.data as T;
}

export async function uploadTraktZip(
  file: File,
  year?: number,
  onProgress?: (pct: number) => void
): Promise<UploadResult> {
  const form = new FormData();
  form.append("file", file);
  const url = `${API_URL}/api/upload/trakt${year ? `?year=${year}` : ""}`;

  // Use XHR for upload progress
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("POST", url);

    xhr.upload.onprogress = (e) => {
      if (e.lengthComputable && onProgress) {
        onProgress(Math.round((e.loaded / e.total) * 80)); // 0–80%, leave 20% for server processing
      }
    };

    xhr.onload = () => {
      try {
        const json = JSON.parse(xhr.responseText);
        if (!json.success) reject(new Error(json.error ?? "Upload failed"));
        else resolve(json.data as UploadResult);
      } catch {
        reject(new Error("Invalid server response"));
      }
    };

    xhr.onerror = () => reject(new Error("Network error during upload"));
    xhr.send(form);
  });
}

export async function fetchCard(shareId: string): Promise<ShareCardResult> {
  const res = await fetch(`${API_URL}/api/result?id=${shareId}`, {
    next: { revalidate: 60 },
  });
  return handleResponse<ShareCardResult>(res);
}

export async function deleteCard(shareId: string): Promise<void> {
  const res = await fetch(`${API_URL}/api/card?id=${shareId}`, { method: "DELETE" });
  await handleResponse<{ deleted: boolean }>(res);
}

export async function fetchPlatforms() {
  const res = await fetch(`${API_URL}/api/platforms`, { next: { revalidate: 3600 } });
  return handleResponse<{ id: string; displayName: string; authMethod: string; isActive: boolean }[]>(res);
}

import { getAccessToken, setAccessToken, getAuthMode } from "@/lib/auth";
import { useUI } from "@/store/ui.store";

const API_BASE = process.env.NEXT_PUBLIC_API_BASE!;
type ApiOpts = RequestInit & { json?: any; silent?: boolean };

export async function api<T>(path: string, opts: ApiOpts = {}): Promise<T> {
  const headers: Record<string, string> = {
    "Content-Type": "application/json",
    ...(opts.headers as any),
  };

  const mode = getAuthMode();
  const token = getAccessToken();
  if (token) headers.Authorization = `Bearer ${token}`;

  const ui = useUI.getState();
  if (!opts.silent) ui.setBusy(true);

  try {
    const res = await fetch(`${API_BASE}${path}`, {
      ...opts,
      headers,
      body: opts.json ? JSON.stringify(opts.json) : opts.body,
      cache: "no-store",
      credentials: mode === "cookie" ? "include" : "same-origin",
    });

    const text = await res.text();
    let data: any = null;
    try { data = text ? JSON.parse(text) : null; } catch { data = text; }

    if (res.status === 401) setAccessToken(null);

    if (!res.ok) {
      const msg = data?.message || data?.error?.message || "Request failed";
      throw new Error(msg);
    }
    return data as T;
  } finally {
    if (!opts.silent) ui.setBusy(false);
  }
}
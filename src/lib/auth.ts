const KEY = "pansa_access_token";
const MODE = process.env.NEXT_PUBLIC_AUTH_MODE || "localstorage";

export function getAccessToken() {
  if (MODE === "cookie") return null; // cookie is sent automatically by browser
  if (typeof window === "undefined") return null;
  return localStorage.getItem(KEY);
}

export function setAccessToken(token: string | null) {
  if (MODE === "cookie") return; // token stored in httpOnly cookie, not in JS
  if (typeof window === "undefined") return;
  if (!token) localStorage.removeItem(KEY);
  else localStorage.setItem(KEY, token);
}

export function getAuthMode() {
  return MODE;
}
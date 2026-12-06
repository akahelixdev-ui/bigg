const DEFAULT_PROD_APP_URL = "https://bigg-app.vercel.app";

/** Build a link into the separate `.app` researcher portal using `VITE_APP_URL` when configured. */
export function getAppUrl(path = "/portal"): string {
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const raw = import.meta.env["VITE_APP_URL"] as string | undefined;
  const base = raw?.trim().replace(/\/+$/, "");
  if (base) return `${base}${normalized}`;
  if (import.meta.env.DEV) return `http://localhost:5174${normalized}`;
  return `${DEFAULT_PROD_APP_URL}${normalized}`;
}

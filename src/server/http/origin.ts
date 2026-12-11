const APPROVED_ORIGINS = new Set([
  "https://www.bioenergysol.com",
  "https://bioenergysol.com",
  "https://bioenergy-web.vercel.app",
]);

export function originAllowed(request: Request) {
  const origin = request.headers.get("origin");
  const production = process.env.NODE_ENV === "production";
  if (!origin) return !production;
  if (APPROVED_ORIGINS.has(origin)) return true;
  const hosts = [process.env.VERCEL_PROJECT_PRODUCTION_URL, process.env.VERCEL_URL];
  if (hosts.some((host) => host && origin === `https://${host}`)) return true;
  if (production) return false;
  try {
    const hostname = new URL(origin).hostname;
    return hostname === "localhost" || hostname === "127.0.0.1";
  } catch {
    return false;
  }
}

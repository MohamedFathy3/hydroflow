const LOCAL = /^https?:\/\/(localhost|127\.0\.0\.1)(:|\/|$)/;

// في pnpm dev: الرابط المحلي. في pnpm build: الرابط الحقيقي، حتى لو .env على السيرفر فاضي أو لسه مكتوب فيه localhost.
export function publicUrl(value: string | undefined, live: string, local: string): string {
  const production = process.env.NODE_ENV === "production";
  const url = value && !(production && LOCAL.test(value)) ? value : production ? live : local;
  return url.replace(/\/+$/, "");
}

export const SITE_URL = publicUrl(process.env.NEXT_PUBLIC_SITE_URL, "https://prmox.viralzoom.agency", "http://localhost:3000");

import "server-only";
import { SITE_URL } from "@/features/shared/public-url";
import { API_URL } from "./config";

const SECURE = SITE_URL.startsWith("https://");
// __Host- بتخلي المتصفح يرفض الكوكي لو جاية من دومين فرعي تاني
const PREFIX = SECURE ? "__Host-px_" : "px_";
const CSRF = "XSRF-TOKEN";

type Cookie = { name: string; value: string };

// جلسة المستخدم مع Laravel. كوكيز Laravel بتتحفظ في المتصفح باسم تاني، HttpOnly، وعلى دومين الموقع بس.
export class BackendSession {
  private readonly cookies = new Map<string, string>();
  private readonly changed = new Map<string, boolean>();

  constructor(browserCookies: Cookie[], private readonly visitor: Headers) {
    for (const { name, value } of browserCookies) {
      if (name.startsWith(PREFIX)) this.cookies.set(name.slice(PREFIX.length), value);
    }
  }

  get started(): boolean {
    return [...this.cookies.keys()].some((name) => name !== CSRF);
  }

  get csrfToken(): string | undefined {
    return this.cookies.get(CSRF);
  }

  async fetch(path: string, init: RequestInit = {}): Promise<Response> {
    const response = await fetch(API_URL + path, {
      ...init, cache: "no-store", redirect: "manual", headers: { ...this.headers(), ...init.headers as Record<string, string> },
    });
    this.remember(response);
    return response;
  }

  // الهيدرز اللي Laravel بيعرف بيها إن الطلب من الموقع، ومين الزائر الحقيقي
  headers(): Record<string, string> {
    const headers: Record<string, string> = { Accept: "application/json", Origin: SITE_URL, Referer: `${SITE_URL}/` };
    if (this.cookies.size) headers.Cookie = [...this.cookies].map(([name, value]) => `${name}=${encodeURIComponent(value)}`).join("; ");
    if (this.csrfToken) headers["X-XSRF-TOKEN"] = this.csrfToken;
    const address = this.visitor.get("x-real-ip") ?? this.visitor.get("x-forwarded-for")?.split(",").at(-1)?.trim();
    if (address) headers["X-Forwarded-For"] = address;
    const agent = this.visitor.get("user-agent");
    if (agent) headers["User-Agent"] = agent;
    return headers;
  }

  // من غير Max-Age: الكوكي بتنتهي بقفل المتصفح، ومدة الجلسة نفسها بيحددها Laravel
  browserCookies(): string[] {
    return [...this.changed].map(([name, kept]) => [
      `${PREFIX}${name}=${kept ? encodeURIComponent(this.cookies.get(name) ?? "") : ""}`,
      "Path=/", "HttpOnly", "SameSite=Lax", ...(SECURE ? ["Secure"] : []), ...(kept ? [] : ["Max-Age=0"]),
    ].join("; "));
  }

  private remember(response: Response): void {
    for (const line of response.headers.getSetCookie()) {
      const [pair, ...attributes] = line.split(";");
      const split = pair.indexOf("=");
      const name = pair.slice(0, split).trim();
      const kept = !attributes.some((attribute) => /^\s*max-age=(0|-\d+)\s*$/i.test(attribute));
      if (kept) this.cookies.set(name, decodeURIComponent(pair.slice(split + 1)));
      else this.cookies.delete(name);
      this.changed.set(name, kept);
    }
  }
}

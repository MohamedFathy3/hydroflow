import "server-only";
import { SITE_URL } from "@/features/shared/public-url";
import { BackendSession } from "./backend-session";

const PAGES = ["login", "register", "logout", "forgot-password", "reset-password"];
const MAX_BODY = 12 * 1024 * 1024;
const PASSED_HEADERS = ["content-type", "content-disposition", "retry-after"];

// الوسيط بين المتصفح والـ API: بيضيف الجلسة وحماية CSRF، ومفيش حاجة منهم بتوصل للجافاسكريبت.
export class BackendProxy {
  async handle(request: Request, cookies: { name: string; value: string }[], segments: string[]): Promise<Response> {
    if (!this.allowed(segments)) return this.refuse(404, "العنصر غير موجود");
    const changes = request.method !== "GET";
    if (changes && !this.sameSite(request)) return this.refuse(403, "الطلب مرفوض لأنه ليس من الموقع.");
    if (Number(request.headers.get("content-length") ?? 0) > MAX_BODY) return this.refuse(413, "حجم الملف كبير جدًا.");

    const session = new BackendSession(cookies, request.headers);
    try {
      const body = changes ? await request.arrayBuffer() : undefined;
      if (body && body.byteLength > MAX_BODY) return this.refuse(413, "حجم الملف كبير جدًا.");
      const path = `/${segments.join("/")}${new URL(request.url).search}`;
      const type = request.headers.get("content-type");
      const send = () => session.fetch(path, { method: request.method, body: body?.byteLength ? body : undefined, headers: type ? { "Content-Type": type } : {} });

      if (changes && !session.csrfToken) await session.fetch("/sanctum/csrf-cookie");
      let response = await send();
      if (response.status === 419) {
        await session.fetch("/sanctum/csrf-cookie");
        response = await send();
      }
      return this.reply(response, session);
    } catch (cause) {
      console.error("تعذر الاتصال بالـ API", cause);
      return this.refuse(503, "تعذر الاتصال بالخادم. حاول مرة أخرى.");
    }
  }

  private allowed(segments: string[]): boolean {
    const known = segments[0] === "api" ? segments.length > 1 : segments.length === 1 && PAGES.includes(segments[0]);
    return known && segments.every((segment) => /^[\w-]+$/.test(segment));
  }

  // أي موقع تاني مينفعش يبعت طلب باسم المستخدم
  private sameSite(request: Request): boolean {
    const from = request.headers.get("sec-fetch-site");
    if (from && from !== "same-origin") return false;
    const origin = request.headers.get("origin");
    if (!origin || !URL.canParse(origin)) return false;
    return origin === new URL(SITE_URL).origin || new URL(origin).host === request.headers.get("host");
  }

  private reply(response: Response, session: BackendSession): Response {
    const headers = new Headers({ "Cache-Control": "no-store" });
    for (const name of PASSED_HEADERS) {
      const value = response.headers.get(name);
      if (value) headers.set(name, value);
    }
    for (const cookie of session.browserCookies()) headers.append("Set-Cookie", cookie);
    // Laravel بيحوّل اللي داخل أصلًا لصفحة تانية، والمتصفح مش محتاج التحويل ده
    const redirected = response.status >= 300 && response.status < 400;
    const empty = redirected || response.status === 204;
    return new Response(empty ? null : response.body, { status: redirected ? 204 : response.status, headers });
  }

  private refuse(status: number, message: string): Response {
    return Response.json({ message }, { status, headers: { "Cache-Control": "no-store" } });
  }
}

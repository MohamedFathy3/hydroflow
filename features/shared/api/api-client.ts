import { ApiError } from "./api-error";

export type Params = Record<string, string | number | undefined>;
type Method = "GET" | "POST" | "PUT" | "DELETE";

// أساس الكلام مع الـ API. منه نوعين: BrowserApiClient للمتصفح، و ServerApiClient لسيرفر الموقع.
export abstract class ApiClient {
  protected abstract url(path: string, query: string): string;

  // الهيدرز الزيادة اللي كل نوع محتاجها
  protected async headers(): Promise<Record<string, string>> {
    return {};
  }

  async get(path: string, params: Params = {}): Promise<unknown> {
    return this.json(await this.request("GET", path, params));
  }

  async send(method: Exclude<Method, "GET">, path: string, body?: object): Promise<unknown> {
    return this.json(await this.request(method, path, {}, body));
  }

  async download(path: string): Promise<Blob> {
    return (await this.request("GET", path)).blob();
  }

  private async request(method: Method, path: string, params: Params = {}, body?: object): Promise<Response> {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") query.set(key, String(value));
    }
    const headers: Record<string, string> = { Accept: "application/json", ...await this.headers() };
    const isForm = body instanceof FormData;
    if (body && !isForm) headers["Content-Type"] = "application/json";

    let response: Response;
    try {
      response = await fetch(this.url(path, query.size ? `?${query}` : ""), {
        method, headers, cache: "no-store", body: isForm ? body : body && JSON.stringify(body),
      });
    } catch {
      throw new ApiError(0);
    }

    if (!response.ok) {
      const payload = await this.json(response);
      throw new ApiError(response.status, this.messageOf(payload), this.detailsOf(payload));
    }
    return response;
  }

  private json(response: Response): Promise<unknown> {
    return response.json().catch(() => null);
  }

  private messageOf(payload: unknown): string | undefined {
    const message = (payload as { message?: unknown } | null)?.message;
    return typeof message === "string" && message ? message : undefined;
  }

  // كل أخطاء الفحص، زي أخطاء صفوف ملف الاستيراد
  private detailsOf(payload: unknown): string[] {
    const errors = (payload as { errors?: unknown } | null)?.errors;
    return errors && typeof errors === "object" ? Object.values(errors).flat().filter((item) => typeof item === "string") : [];
  }
}

// المتصفح بيكلم الموقع نفسه بس (app/backend)، والموقع هو اللي بيكلم الـ API. فمفيش رابط API ولا توكن هنا.
export class BrowserApiClient extends ApiClient {
  protected url(path: string, query: string): string {
    return `/backend${path}/${query}`;
  }
}

export const apiClient: ApiClient = new BrowserApiClient();

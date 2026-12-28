import { ApiError } from "./api-error";
import { API_URL } from "./config";

export type Params = Record<string, string | number | undefined>;
type Method = "GET" | "POST" | "PUT" | "DELETE";

// المكان الوحيد اللي بيكلم الباك إند. الدخول في كوكي HttpOnly، فمفيش توكن هنا ولا في أي مكان في الموقع.
export class ApiClient {
  constructor(private readonly baseUrl: string) {}

  get(path: string, params: Params = {}): Promise<unknown> {
    const query = new URLSearchParams();
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== "") query.set(key, String(value));
    }
    return this.request("GET", query.size ? `${path}?${query}` : path);
  }

  async send(method: Exclude<Method, "GET">, path: string, body?: object): Promise<unknown> {
    if (!this.csrfToken()) await this.refreshCsrf();
    try {
      return await this.request(method, path, body);
    } catch (cause) {
      if (!(cause instanceof ApiError) || cause.status !== 419) throw cause;
      await this.refreshCsrf();
      return this.request(method, path, body);
    }
  }

  async download(path: string): Promise<Blob> {
    return (await this.fetchOk("GET", path)).blob();
  }

  private async request(method: Method, path: string, body?: object): Promise<unknown> {
    return (await this.fetchOk(method, path, body)).json().catch(() => null);
  }

  private async fetchOk(method: Method, path: string, body?: object): Promise<Response> {
    const headers: Record<string, string> = { Accept: "application/json" };
    const token = method === "GET" ? null : this.csrfToken();
    if (token) headers["X-XSRF-TOKEN"] = token;
    const isForm = body instanceof FormData;
    if (body && !isForm) headers["Content-Type"] = "application/json";

    let response: Response;
    try {
      response = await fetch(this.baseUrl + path, {
        method,
        headers,
        credentials: "include",
        cache: "no-store",
        body: isForm ? body : body && JSON.stringify(body),
      });
    } catch {
      throw new ApiError(0);
    }

    if (!response.ok) {
      const payload: unknown = await response.json().catch(() => null);
      throw new ApiError(response.status, this.messageOf(payload), this.detailsOf(payload));
    }
    return response;
  }

  private async refreshCsrf(): Promise<void> {
    await this.request("GET", "/sanctum/csrf-cookie");
  }

  private csrfToken(): string | null {
    if (typeof document === "undefined") return null;
    const match = document.cookie.match(/(?:^|; )XSRF-TOKEN=([^;]*)/);
    return match ? decodeURIComponent(match[1]) : null;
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

export const apiClient = new ApiClient(API_URL);

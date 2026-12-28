import "server-only";
import { cookies, headers } from "next/headers";
import { cache } from "react";
import { ApiClient, type Params } from "./api-client";
import { ApiError } from "./api-error";
import { BackendSession } from "./backend-session";
import { API_URL } from "./config";

// سيرفر الموقع بيكلم الـ API مباشرة وهو بيجهز الصفحة
export class ServerApiClient extends ApiClient {
  constructor(private readonly session?: BackendSession) {
    super();
  }

  protected url(path: string, query: string): string {
    return `${API_URL}${path}${query}`;
  }

  protected async headers(): Promise<Record<string, string>> {
    return this.session?.headers() ?? {};
  }

  // الزائر اللي معندوش جلسة أكيد مش داخل، فمفيش داعي نسأل الـ API
  async get(path: string, params?: Params): Promise<unknown> {
    if (this.session && !this.session.started) throw new ApiError(401);
    return super.get(path, params);
  }
}

// بيانات عامة زي الكتالوج، من غير جلسة أي مستخدم
export const publicApi = new ServerApiClient();

// بجلسة الزائر الحالي. للقراءة بس، وأي تعديل بيعدي من app/backend.
export const visitorApi = cache(async () => new ServerApiClient(new BackendSession((await cookies()).getAll(), await headers())));

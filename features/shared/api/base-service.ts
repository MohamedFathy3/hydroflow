import { z, type ZodType } from "zod";
import { ApiError } from "./api-error";
import { apiClient, type ApiClient, type Params } from "./api-client";

export type Page<T> = { items: T[]; page: number; lastPage: number; total: number };
export type ListFilters = { q?: string; status?: string; page?: number; perPage?: number };

export const metaSchema = z.object({ current_page: z.number(), last_page: z.number(), total: z.number() });

// كل Service بيورث من هنا، وأي رد من الباك إند بيتفحص بـ Zod قبل ما يوصل للصفحات.
export abstract class BaseService {
  constructor(protected readonly api: ApiClient = apiClient) {}

  protected async getOne<T>(path: string, schema: ZodType<T>, params?: Params): Promise<T> {
    return this.unwrap(await this.api.get(path, params), schema);
  }

  protected async getPage<T>(path: string, schema: ZodType<T>, params?: Params): Promise<Page<T>> {
    const { data, meta } = this.parse(z.object({ data: z.array(schema), meta: metaSchema }), await this.api.get(path, params));
    return { items: data, page: meta.current_page, lastPage: meta.last_page, total: meta.total };
  }

  // كل الصفحات مرة واحدة، لقوائم الاختيار
  protected async getAll<T>(path: string, schema: ZodType<T>, params: Params = {}): Promise<T[]> {
    const load = (page: number) => this.getPage(path, schema, { ...params, page, per_page: 60 });
    const first = await load(1);
    const rest = await Promise.all(Array.from({ length: first.lastPage - 1 }, (_, index) => load(index + 2)));
    return [first, ...rest].flatMap(({ items }) => items);
  }

  protected async sendFor<T>(method: "POST" | "PUT", path: string, schema: ZodType<T>, body?: object): Promise<T> {
    return this.unwrap(await this.api.send(method, path, body), schema);
  }

  protected toParams({ q, status, page, perPage }: ListFilters): Params {
    return { q: q?.trim(), status, page, per_page: perPage };
  }

  private unwrap<T>(payload: unknown, schema: ZodType<T>): T {
    return this.parse(z.object({ data: schema }), payload).data as T;
  }

  protected parse<T>(schema: ZodType<T>, payload: unknown): T {
    const result = schema.safeParse(payload);
    if (result.success) return result.data;
    console.error("رد الباك إند مختلف عن الـ schema", result.error);
    throw new ApiError(502);
  }
}

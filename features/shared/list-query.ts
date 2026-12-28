import type { ListFilters } from "./api/base-service";

export type SearchParams = Record<string, string | string[] | undefined>;

export const textParam = (params: SearchParams, key: string): string => {
  const value = params[key];
  return typeof value === "string" ? value.slice(0, 200) : "";
};

// البحث ورقم الصفحة بيتقروا من رابط الصفحة. prefix لو في الصفحة أكتر من جدول.
export function listQuery(params: SearchParams, prefix = ""): Required<Pick<ListFilters, "q" | "page">> {
  const page = Number(textParam(params, `${prefix}page`));
  return { q: textParam(params, `${prefix}q`), page: Number.isInteger(page) && page > 0 ? page : 1 };
}

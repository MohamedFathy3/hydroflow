"use client";

import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { useCallback, useEffect, useState, useTransition } from "react";

// البحث والصفحات في الرابط، والسيرفر هو اللي بيرجّع الصفحة بالبيانات الجديدة
export function useListQuery(prefix = "") {
  const router = useRouter();
  const pathname = usePathname();
  const params = useSearchParams();
  const q = params.get(`${prefix}q`) ?? "";
  const [text, setText] = useState(q);
  const [pending, startTransition] = useTransition();

  const change = useCallback((values: Record<string, string>) => {
    const next = new URLSearchParams(window.location.search);
    for (const [key, value] of Object.entries(values)) {
      if (value) next.set(prefix + key, value);
      else next.delete(prefix + key);
    }
    startTransition(() => router.replace(next.size ? `${pathname}?${next}` : pathname, { scroll: false }));
  }, [pathname, prefix, router]);

  // بنستنى المستخدم يخلص كتابة، وأي بحث جديد بيبدأ من أول صفحة
  useEffect(() => {
    if (text === q) return;
    const timer = window.setTimeout(() => change({ q: text, page: "" }), 300);
    return () => window.clearTimeout(timer);
  }, [text, q, change]);

  return {
    q, text, setText, pending, change,
    setPage: (page: number) => change({ page: page > 1 ? String(page) : "" }),
    refresh: () => startTransition(() => router.refresh()),
  };
}

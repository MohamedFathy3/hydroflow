"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { errorMessage } from "../api/api-error";

// بيحمّل بيانات من أي Service. لو الطلب اتغير بسرعة (زي البحث)، آخر رد بس هو اللي بيظهر.
export function useRemote<T>(load: () => Promise<T>, deps: readonly unknown[]) {
  const [data, setData] = useState<T | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const latest = useRef(0);

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const refresh = useCallback(async () => {
    const id = ++latest.current;
    setLoading(true);
    try {
      const result = await load();
      if (id === latest.current) { setData(result); setError(""); }
    } catch (cause) {
      if (id === latest.current) setError(errorMessage(cause));
    } finally {
      if (id === latest.current) setLoading(false);
    }
  }, deps);

  useEffect(() => { void refresh(); }, [refresh]);
  return { data, error, loading, refresh };
}

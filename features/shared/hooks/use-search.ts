"use client";

import { useEffect, useState } from "react";

// خانة بحث بترجع لأول صفحة، وبتستنى المستخدم يخلص كتابة قبل ما تكلم الباك إند
export function useSearch() {
  const [text, setText] = useState("");
  const [filter, setFilter] = useState({ q: "", page: 1 });
  useEffect(() => {
    const timer = window.setTimeout(() => setFilter((current) => current.q === text ? current : { q: text, page: 1 }), 300);
    return () => window.clearTimeout(timer);
  }, [text]);
  return { text, setText, ...filter, setPage: (page: number) => setFilter((current) => ({ ...current, page })) };
}

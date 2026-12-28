"use client";

import { usePathname, useRouter } from "next/navigation";

export function useTab() {
  const router = useRouter();
  const pathname = usePathname();
  return (tab: string) => router.push(tab === "overview" ? pathname : `${pathname}?tab=${tab}`);
}

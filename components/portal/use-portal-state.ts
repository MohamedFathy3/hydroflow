"use client";

import { useCallback, useEffect, useState } from "react";
import type { PortalState } from "@/lib/portal/contracts";
import { portalRepository } from "@/lib/portal/repository";
import { demoState } from "@/lib/portal/seed";

export function usePortalState() {
  const [state, setState] = useState<PortalState>(demoState);
  const refresh = useCallback(() => setState(portalRepository.read()), []);
  useEffect(() => {
    refresh();
    window.addEventListener("storage", refresh);
    return () => window.removeEventListener("storage", refresh);
  }, [refresh]);
  return { state, refresh };
}

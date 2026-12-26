"use client";

import { usePathname } from "next/navigation";
import { Footer, FloatingContactLinks, Header } from "@/components/site-shell";

export function AppChrome({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const portal = ["/dashboard", "/profile", "/login", "/register", "/orders"].some((path) => pathname.startsWith(path));
  return <>{!portal && <Header />}<main>{children}</main>{!portal && <><Footer /><FloatingContactLinks /></>}</>;
}

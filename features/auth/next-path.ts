// بعد الدخول نرجع للصفحة اللي كان فيها، ومسارات الموقع نفسه بس هي المسموحة
export function nextPath(value: unknown): string {
  return typeof value === "string" && /^\/(?![/\\])/.test(value) ? value : "/profile/";
}

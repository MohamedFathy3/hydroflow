import "server-only";
import { publicUrl } from "@/features/shared/public-url";

// رابط الباك إند. سيرفر الموقع بس هو اللي بيستخدمه، ومش بيوصل للمتصفح.
// لو اتكتب وفي آخره /api بيتشال، لأن كل Service بيكتب المسار كامل.
export const API_URL = publicUrl(process.env.NEXT_PUBLIC_API_URL, "https://prmoxapi.viralzoom.agency", "http://localhost:8000").replace(/\/api$/, "");

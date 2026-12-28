// رابط الباك إند. لازم يبقى على نفس الدومين الأساسي للموقع علشان كوكي الدخول تشتغل.
export const API_URL = (process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000").replace(/\/$/, "");

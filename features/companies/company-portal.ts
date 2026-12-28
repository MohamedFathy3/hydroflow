// بوابة الشركات مقفولة دلوقتي. لفتحها: NEXT_PUBLIC_COMPANY_PORTAL=true هنا، و COMPANY_PORTAL_ENABLED=true في الباك إند.
export const COMPANY_PORTAL = process.env.NEXT_PUBLIC_COMPANY_PORTAL === "true";

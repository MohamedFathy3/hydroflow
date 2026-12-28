export const currency = (value: number) => `${value.toLocaleString("ar-EG")} ج.م.`;

export const count = (value: number) => value.toLocaleString("ar-EG");

// "2026-12" تبقى "ديسمبر"
export const monthName = (month: string) => new Date(`${month}-01T00:00:00Z`).toLocaleDateString("ar-EG", { month: "long", timeZone: "UTC" });

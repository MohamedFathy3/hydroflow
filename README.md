# متجر PROMAX — الواجهة

متجر عربي باتجاه RTL لمستلزمات النيوماتيك والهيدروليك، مبني باستخدام Next.js App Router، وبيانات المنتجات والحسابات والطلبات من باك إند Laravel (`hydroflow-backend`).

## التشغيل

1. شغّل الباك إند الأول: `php artisan serve` من فولدر `hydroflow-backend`.
2. شغّل الموقع: `pnpm install` ثم `pnpm dev`.
3. افتح `http://localhost:3000` (مش `127.0.0.1`، علشان كوكي الدخول تشتغل).

- لوحة الأدمن: `/dashboard/admin/` بالحساب اللي اتعمل بأمر `php artisan admin:create`.
- لوحة الشركة مقفولة ومخفية دلوقتي، والأدمن هو اللي بيضيف الشركات والمنتجات. لفتحها: `NEXT_PUBLIC_COMPANY_PORTAL=true` هنا، و `COMPANY_PORTAL_ENABLED=true` في الباك إند.

## شكل الكود

كل قسم ليه فولدر في `features`: ملف Zod لشكل البيانات، و Service (كلاس) بيكلم الباك إند. التفاصيل وطريقة إضافة قسم جديد في `features/README.md`.

مفيش `localStorage`. الدخول في كوكي HttpOnly مش بتتقري من الجافاسكريبت، والسلة كوكي عادية فيها كود المنتج والكمية بس.

## على السيرفر

الموقع بقى محتاج سيرفر Node (`pnpm build` ثم `pnpm start`)، لأن المنتجات بتيجي من الداتابيز. فولدر `out` القديم مبقاش بيتحدث.

- `NEXT_PUBLIC_API_URL`: رابط الباك إند، على نفس الدومين الأساسي للموقع (مثلًا `example.com` و `api.example.com`).
- `NEXT_PUBLIC_SITE_URL`: رابط الموقع، لروابط canonical و sitemap.

لازم يتحطوا قبل `pnpm build`.

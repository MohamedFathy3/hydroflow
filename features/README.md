# features

كل قسم في الموقع ليه فولدر هنا، بنفس الشكل:

- `*.schema.ts`: شكل البيانات وقواعد الفورم بـ Zod، والـ types بتطلع منه.
- `*.service.ts`: كلاس بيكلم الباك إند، وبيورث من `shared/api/base-service.ts`.

الصفحات والكومبوننتس بتنادي الـ service بس، ومفيش `fetch` بره فولدر `shared/api`.

## البيانات بتمشي إزاي

- **القراءة:** صفحة السيرفر بتعمل `new CouponService(await visitorApi())` وبتبعت البيانات جاهزة للكومبوننت. البحث ورقم الصفحة في الرابط (`listQuery` في السيرفر، و `useListQuery` في الكومبوننت).
- **التعديل:** الكومبوننت بينادي `couponService` العادي. الطلب بيروح لـ `/backend/...` على الموقع نفسه، و `shared/api/backend-proxy.ts` بيوصله للـ API، وبعدها `refresh()` بيحدّث الصفحة.
- المتصفح مش بيعرف رابط الـ API ولا بيقدر يقرا كوكيز الدخول والحماية (HttpOnly).

## إضافة قسم جديد

1. اعمل فولدر باسم القسم، مثلًا `coupons`.
2. اكتب `coupon.schema.ts` بشكل الرد اللي راجع من الباك إند.
3. اكتب `coupon.service.ts` فيه `class CouponService extends BaseService`، واستخدم `getOne` أو `getPage` أو `sendFor`.
4. في الصفحة: `const data = await new CouponService(await visitorApi()).list(listQuery(await searchParams))`، وابعت `data` للكومبوننت.

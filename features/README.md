# features

كل قسم في الموقع ليه فولدر هنا، بنفس الشكل:

- `*.schema.ts`: شكل البيانات وقواعد الفورم بـ Zod، والـ types بتطلع منه.
- `*.service.ts`: كلاس بيكلم الباك إند، وبيورث من `shared/api/base-service.ts`.

الصفحات والكومبوننتس بتنادي الـ service بس، ومفيش `fetch` بره `shared/api/api-client.ts`.

## إضافة قسم جديد

1. اعمل فولدر باسم القسم، مثلًا `coupons`.
2. اكتب `coupon.schema.ts` بشكل الرد اللي راجع من الباك إند.
3. اكتب `coupon.service.ts` فيه `class CouponService extends BaseService`، واستخدم `getOne` أو `getPage` أو `sendFor`.
4. في الكومبوننت: `useRemote(() => couponService.list({ q, page }), [q, page])`.

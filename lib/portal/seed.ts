import type { PortalState } from "./contracts";

export const demoState: PortalState = {
  companies: [
    { id: "company-promax", name: "PROMAX للصناعات", email: "sales@promax-eg.com", city: "الجيزة", status: "نشطة", products: 28, joinedAt: "2025-10-12" },
    { id: "company-nile", name: "النيل للأنظمة الهوائية", email: "hello@nile-air.demo", city: "القاهرة", status: "نشطة", products: 14, joinedAt: "2025-11-03" },
    { id: "company-power", name: "باور فلو للتوريدات", email: "contact@powerflow.demo", city: "الإسكندرية", status: "قيد المراجعة", products: 6, joinedAt: "2025-12-18" },
  ],
  customers: [
    { id: "customer-demo", name: "نورهان أحمد", email: "noura@promax.demo", phone: "01012345678", city: "القاهرة", joinedAt: "2025-11-20" },
    { id: "customer-02", name: "أحمد مصطفى", email: "ahmed@factory.demo", phone: "01022003456", city: "الجيزة", joinedAt: "2025-12-01" },
    { id: "customer-03", name: "محمود سمير", email: "mahmoud@plant.demo", phone: "01100223344", city: "الإسكندرية", joinedAt: "2025-12-10" },
    { id: "customer-04", name: "سارة علي", email: "sara@works.demo", phone: "01299887766", city: "القاهرة", joinedAt: "2025-12-14" },
  ],
  products: [
    { id: "prod-01", companyId: "company-promax", title: "وحدة خدمة هواء FRL", category: "هواء مضغوط", price: 2450, stock: 18, status: "منشور", image: "/product/481194786_969509322030888_2710457754460565121_n.jpg", createdAt: "2025-12-10" },
    { id: "prod-02", companyId: "company-promax", title: "عداد قياس ضغط صناعي", category: "مكوّنات وتحكم", price: 890, stock: 42, status: "منشور", image: "/product/741948267_1365966182385198_737224714926684159_n.jpg", createdAt: "2025-12-09" },
    { id: "prod-03", companyId: "company-nile", title: "صمام سولينويد 5/2", category: "هواء مضغوط", price: 1620, stock: 9, status: "منشور", image: "/product/Serie NA_new.jpg", createdAt: "2025-12-08" },
    { id: "prod-04", companyId: "company-nile", title: "وصلات نيوماتيك سريعة", category: "خراطيم ووصلات", price: 180, stock: 0, status: "بانتظار المراجعة", image: "/product/765769647_1390610596587423_314229974262543379_n.jpg", createdAt: "2025-12-17" },
    { id: "prod-05", companyId: "company-power", title: "خرطوم هيدروليك ضغط عالي", category: "هيدروليك", price: 670, stock: 25, status: "مسودة", createdAt: "2025-12-19" },
  ],
  orders: [
    { id: "PX-2048", customerId: "customer-demo", customerName: "نورهان أحمد", date: "2025-12-20", status: "قيد التجهيز", total: 3340, items: [{ productId: "prod-01", title: "وحدة خدمة هواء FRL", quantity: 1, price: 2450 }, { productId: "prod-02", title: "عداد قياس ضغط صناعي", quantity: 1, price: 890 }] },
    { id: "PX-2047", customerId: "customer-02", customerName: "أحمد مصطفى", date: "2025-12-19", status: "جديد", total: 4860, items: [{ productId: "prod-03", title: "صمام سولينويد 5/2", quantity: 3, price: 1620 }] },
    { id: "PX-2046", customerId: "customer-03", customerName: "محمود سمير", date: "2025-12-18", status: "تم الشحن", total: 2450, items: [{ productId: "prod-01", title: "وحدة خدمة هواء FRL", quantity: 1, price: 2450 }] },
    { id: "PX-2045", customerId: "customer-04", customerName: "سارة علي", date: "2025-12-17", status: "مكتمل", total: 3560, items: [{ productId: "prod-02", title: "عداد قياس ضغط صناعي", quantity: 4, price: 890 }] },
  ],
};

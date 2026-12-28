import { SITE_URL } from "@/features/shared/public-url";
import type { Metadata } from "next";
import { cookies } from "next/headers";
import "./globals.css";
import "@/styles/portal-ui.css";
import "@/styles/account-ui.css";
import { CartProvider } from "@/components/cart-context";
import { CART_COOKIE, parseCart } from "@/features/cart/cart.schema";
import { CatalogProvider } from "@/features/catalog/catalog-context";
import { getCatalogOrEmpty } from "@/features/catalog/catalog.server";
import { AppChrome } from "@/components/portal/AppChrome";

const siteUrl = SITE_URL;
const metadataBase = siteUrl ? new URL(siteUrl) : undefined;
const logoUrl = "/LOGO.jpeg";

export const metadata: Metadata = {
  metadataBase,
  title: { default: "مستلزمات نيوماتيك وهيدروليك للمصانع | PROMAX", template: "%s | PROMAX" },
  description: "اكتشف مستلزمات النيوماتيك والهيدروليك وخراطيم ووصلات ومكونات التحكم للمصانع. أرسل احتياجك واحصل على عرض سعر مناسب لتطبيقك.",
  keywords: ["PROMAX", "نيوماتيك", "هيدروليك", "مستلزمات مصانع", "هواء مضغوط", "مضخات هيدروليك", "صمامات صناعية", "خراطيم ووصلات"],
  openGraph: {
    type: "website",
    siteName: "PROMAX — حلول نيوماتيك وهيدروليك للمصانع",
    title: "مستلزمات نيوماتيك وهيدروليك للمصانع | PROMAX",
    description: "كتالوج صناعي واضح، وطلب عرض سعر يناسب مواصفات مصنعك.",
    images: [{ url: logoUrl, width: 758, height: 194, alt: "شعار PROMAX" }],
  },
  twitter: { card: "summary_large_image", title: "مستلزمات نيوماتيك وهيدروليك للمصانع | PROMAX", description: "كتالوج صناعي وطلب عرض سعر لتجهيزات الهواء المضغوط والهيدروليك.", images: [logoUrl] },
  icons: { icon: "/logo.svg", shortcut: "/logo.svg" },
  robots: { index: true, follow: true },
  applicationName: "PROMAX",
};

export default async function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const { categories, brands, products } = await getCatalogOrEmpty();
  // بيانات الكارت بس بتروح للمتصفح مع كل صفحة
  const cards = products.map(({ description, applications, gallery, ...card }) => card);
  const cart = parseCart((await cookies()).get(CART_COOKIE)?.value);
  return <html lang="ar" dir="rtl"><body><CatalogProvider catalog={{ categories, brands, products: cards }}><CartProvider initial={cart}><AppChrome>{children}</AppChrome></CartProvider></CatalogProvider></body></html>;
}

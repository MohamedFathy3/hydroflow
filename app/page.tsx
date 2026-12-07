import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BadgeCheck, CircleGauge, Factory, MoveLeft, Wrench } from "lucide-react";
import { HeroShowcase } from "@/components/hero-showcase";
import { CategoryCarousel } from "@/components/category-carousel";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/$/, "");

export const metadata: Metadata = {
  title: "مستلزمات نيوماتيك وهيدروليك للمصانع",
  description: "مستلزمات النيوماتيك والهيدروليك للمصانع وخطوط الإنتاج. تصفح الفئات والمنتجات وأرسل احتياجك لطلب عرض سعر حسب التطبيق.",
  keywords: ["نيوماتيك", "هيدروليك للمصانع", "مستلزمات صناعية", "هواء مضغوط", "طلب عرض سعر"],
  ...(siteUrl ? { alternates: { canonical: siteUrl }, openGraph: { url: siteUrl } } : {}),
};

export default function HomePage() {
  return (
    <>
      <HeroShowcase />

      <section id="categories" className="categories-section"><CategoryCarousel /></section>


      <section id="solutions" className="section solution-section"><div className="container solution-layout"><div className="solution-visual"><div className="solution-photo" /><div className="solution-stamp"><span>MAX</span><b>01</b><small>تدفّق محسوب</small></div><div className="solution-caption"><span className="caption-dot" /> حلول الحركة والتحكم الصناعي</div></div><div className="solution-copy"><span className="eyebrow">من قطعة إلى منظومة</span><h2>القطعة الصح<br /><span>تفرق في التشغيل.</span></h2><p>اختيار المكوّن الصناعي ما يبدأش من الكتالوج وبس. شاركنا نوع التطبيق وظروف التشغيل، ونرتّب لك طلب أوضح لتحديد الأنسب لخطّك.</p><div className="solution-points"><div><span>01</span><p><b>حدد التطبيق</b><small>هواء مضغوط أو دائرة هيدروليك</small></p></div><div><span>02</span><p><b>أرسل المواصفات</b><small>مقاس، ضغط، تدفّق أو صورة للقطعة</small></p></div><div><span>03</span><p><b>استقبل عرضك</b><small>طلب منظم للمراجعة والتسعير</small></p></div></div><a href="#quote" className="text-link">ابدأ طلبك الآن <ArrowLeft size={17} /></a></div></div></section>


    </>
  );
}

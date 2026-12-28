import { SITE_URL } from "@/features/shared/public-url";
import Link from "next/link";
import type { Metadata } from "next";
import { ArrowLeft, BadgeCheck, CircleGauge, Factory, MoveLeft, Wrench } from "lucide-react";
import { HeroShowcase } from "@/components/hero-showcase";
import { CategoryCarousel } from "@/components/category-carousel";
import { BannerSlider } from "@/components/banner-slider";
import { HomeBrandSlider } from "@/components/home-brand-slider";

const siteUrl = SITE_URL;

export const metadata: Metadata = {
  title: "مستلزمات نيوماتيك وهيدروليك للمصانع",
  description: "مستلزمات النيوماتيك والهيدروليك للمصانع وخطوط الإنتاج. تصفح الفئات والمنتجات وأرسل احتياجك لطلب عرض سعر حسب التطبيق.",
  keywords: ["نيوماتيك", "هيدروليك للمصانع", "مستلزمات صناعية", "هواء مضغوط", "طلب عرض سعر"],
  ...(siteUrl ? { alternates: { canonical: siteUrl }, openGraph: { url: siteUrl } } : {}),
};

export default function HomePage() {
  return (
    <>
      <BannerSlider />

      <section id="categories" className="categories-section"><CategoryCarousel /></section>
      <HeroShowcase />
      


      <section id="solutions" className="section solution-section"><div className="container solution-layout"><div className="solution-visual"><div className="solution-photo"><img src="/WhatsApp%20Image%202026-12-17%20at%208.50.14%20PM.jpeg" alt="مكونات وتجهيزات نيوماتيك وهيدروليك" /></div><div className="solution-stamp"><span>MAX</span><b>01</b><small>تدفّق محسوب</small></div><div className="solution-caption"><span className="caption-dot" /> حلول الحركة والتحكم الصناعي</div></div><div className="solution-copy"><span className="eyebrow">من قطعة إلى منظومة</span><h2>القطعة الصح<br /><span>تفرق في التشغيل.</span></h2><p>اختيار المكوّن الصناعي ما يبدأش من الكتالوج وبس. شاركنا نوع التطبيق وظروف التشغيل، ونرتّب لك طلب أوضح لتحديد الأنسب لخطّك.</p><div className="solution-points"><div><span>01</span><p><b>حدد التطبيق</b><small>هواء مضغوط أو دائرة هيدروليك</small></p></div><div><span>02</span><p><b>أرسل المواصفات</b><small>مقاس، ضغط، تدفّق أو صورة للقطعة</small></p></div><div><span>03</span><p><b>استقبل عرضك</b><small>طلب منظم للمراجعة والتسعير</small></p></div></div><a href="#quote" className="text-link">  اشتري الان <ArrowLeft size={17} /></a></div></div></section>

      <HomeBrandSlider />

    </>
  );
}

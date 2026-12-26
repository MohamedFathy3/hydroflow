"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpLeft, ChevronDown, Headset, MapPin, Menu, MessageCircle, Phone, Search, ShoppingCart, UserRound, X } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { brands } from "@/lib/brands";
import { products } from "@/lib/products";
import { navigationCategories } from "@/lib/navigation-categories";

const brandLogo = "/LOGO.jpeg";

function BrandLogo({ footer = false }: { footer?: boolean }) {
  return (
    <Link href="/" className={footer ? "brand brand-footer" : "brand"} aria-label="PROMAX — الصفحة الرئيسية">
      <Image src={brandLogo} alt="PROMAX" width={758} height={194} priority={!footer} unoptimized className="brand-logo" />
    </Link>
  );
}

export function Header() {
  const { count } = useCart();
  const [open, setOpen] = useState(false);
  const [activeMenu, setActiveMenu] = useState<string | null>(null);

  const closeMenus = () => {
    setActiveMenu(null);
    setOpen(false);
  };

  return (
    <header className="site-header" onKeyDown={(event) => { if (event.key === "Escape") closeMenus(); }}>
      <div className="header-top">
        <div className="header-inner container">
          <BrandLogo />
          <form className="header-search" action="/products/" method="get" role="search">
            <Search size={18} aria-hidden="true" />
            <input name="q" type="search" placeholder="ابحث عن منتج أو مقاس أو براند..." aria-label="ابحث في منتجات PROMAX" />
            <button type="submit">بحث</button>
          </form>
          <div className="header-actions">
            <Link href="/products/" className="header-products"><span>تصفّح المنتجات</span><ArrowUpLeft size={15} /></Link>
            <Link href="/profile/" className="profile-link"><UserRound size={18} /><span>حسابي</span></Link>
            <Link href="/cart/" className="cart-link"><ShoppingCart size={19} /><span>عربة التسوق</span>{count > 0 && <b className="cart-count">{count}</b>}</Link>
          </div>
          <button className="mobile-menu" onClick={() => { setOpen(!open); setActiveMenu(null); }} aria-label={open ? "إغلاق القائمة" : "فتح القائمة"} aria-expanded={open}>{open ? <X /> : <Menu />}</button>
        </div>
      </div>
      <nav className={open ? "main-nav nav-open" : "main-nav"} aria-label="تصنيفات المتجر">
        <div className="container nav-categories">
          <Link className="nav-home" href="/" onClick={closeMenus}>الرئيسية</Link>
          {navigationCategories.map((category, index) => {
            const categoryId = `${category.slug}-${index}`;
            const categoryProducts = products.filter((product) => (category.productCategories as readonly string[]).includes(product.category));
            const categoryBrands = brands.filter((brand) => categoryProducts.some((product) => product.brand === brand.slug));
            const isActive = activeMenu === categoryId;
            return (
              <div className={`nav-category${isActive ? " is-open" : ""}`} key={categoryId} onMouseEnter={() => setActiveMenu(categoryId)} onMouseLeave={() => setActiveMenu(null)}>
                <button className="nav-category-trigger" type="button" aria-expanded={isActive} aria-controls={`mega-${categoryId}`} onFocus={() => setActiveMenu(categoryId)} onClick={() => setActiveMenu(isActive ? null : categoryId)}>
                  <span>{category.name}</span><ChevronDown size={14} aria-hidden="true" />
                </button>
                <div className="mega-menu" id={`mega-${categoryId}`} hidden={!isActive}>
                  <div className="mega-copy">
                    <span className="eyebrow">تصفّح التصنيف</span>
                    <h2>{category.name}</h2>
                    <p>{category.description}</p>
                    <Link className="mega-all" href={`/categories/${category.slug}/`} onClick={closeMenus}>كل منتجات التصنيف <ArrowUpLeft size={16} /></Link>
                  </div>
                  <div className="mega-list">
                    <h3>منتجات متاحة</h3>
                    {categoryProducts.length ? categoryProducts.slice(0, 5).map((product) => <Link key={product.slug} href={`/products/${product.slug}/`} onClick={closeMenus}>{product.name}</Link>) : <span className="mega-empty">نضيف منتجات هذا التصنيف قريبًا. ابعت لنا اسم الصنف أو مواصفاته.</span>}
                  </div>
                  <div className="mega-brands">
                    <h3>العلامات التجارية</h3>
                    {categoryBrands.length ? (
                      <div className="mega-brand-grid">
                        {categoryBrands.map((brand) => <Link className="mega-brand" key={brand.slug} href={`/brands/${brand.slug}/`} onClick={closeMenus} aria-label={`عرض منتجات ${brand.name}`}><Image src={brand.src} alt={brand.name} width={96} height={48} unoptimized /><span>{brand.name}</span></Link>)}
                      </div>
                    ) : <span className="mega-empty">ستظهر هنا العلامات المتاحة عند إضافة المنتجات.</span>}
                  </div>
                </div>
              </div>
            );
          })}
          <Link className="nav-all-products" href="/products/" onClick={closeMenus}>كل المنتجات</Link>
          <Link className="nav-all-products" href="/articles/" onClick={closeMenus}>المقالات</Link>
        </div>
      </nav>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container footer-contact-row" aria-label="التواصل مع PROMAX">
        <a className="footer-contact-icon footer-contact-phone" href="tel:+201119890459" aria-label="اتصل بنا: 01119890459"><Phone size={23} aria-hidden="true" /></a>
        <a className="footer-contact-icon footer-contact-whatsapp" href="https://api.whatsapp.com/message/AQNCW3TLNXJBH1?autoload=1&app_absent=0" target="_blank" rel="noreferrer" aria-label="PROMAX على واتساب"><MessageCircle size={24} aria-hidden="true" /></a>
        <a className="footer-contact-icon footer-contact-facebook" href="https://www.facebook.com/AlmalahPneumatic" target="_blank" rel="noreferrer" aria-label="PROMAX على فيسبوك"><Image src="/social-icons/facebook.svg" alt="" width={24} height={24} /></a>
        <a className="footer-contact-icon footer-contact-instagram" href="https://www.instagram.com/promax.eg/" target="_blank" rel="noreferrer" aria-label="PROMAX على إنستغرام"><Image src="/social-icons/instagram.svg" alt="" width={24} height={24} /></a>
        <a className="footer-contact-icon footer-contact-youtube" href="https://www.youtube.com/@Promax.eg1" target="_blank" rel="noreferrer" aria-label="PROMAX على يوتيوب"><Image src="/social-icons/youtube.svg" alt="" width={24} height={24} /></a>
        <a className="footer-contact-icon footer-contact-location" href="https://maps.app.goo.gl/o98HpbxigWzri6Ey7" target="_blank" rel="noreferrer" aria-label="موقع معرض PROMAX على خرائط جوجل"><MapPin size={24} aria-hidden="true" /></a>
      </div>
      <div className="container footer-company">
        <BrandLogo footer />
        <p>دائمًا نقدم الأفضل</p>
        <address className="footer-address"><MapPin size={18} aria-hidden="true" /><span>معرض رقم 7، مبنى (ج)، مجمع علي الدين، ليلة القدر، أكتوبر، الجيزة</span></address>
        <div className="footer-phones" aria-label="أرقام التواصل">
          <Phone size={18} aria-hidden="true" />
          <a href="tel:+2038333611">+20 38333611</a>
          <a href="tel:+201281559999">+20 1281559999</a>
          <a href="tel:+201119890459">+20 1119890459</a>
        </div>
      </div>
    </footer>
  );
}

export function FloatingContactLinks() {
  return (
    <aside className="floating-contact" aria-label="طرق التواصل مع PROMAX">
      <a className="floating-contact-link floating-contact-phone" href="tel:+201119890459" aria-label="اتصل بنا: 01119890459">
        <Phone size={20} aria-hidden="true" />
        <span className="floating-contact-label">اتصل بنا</span>
      </a>
      <a className="floating-contact-link floating-contact-whatsapp" href="https://api.whatsapp.com/message/AQNCW3TLNXJBH1?autoload=1&app_absent=0" target="_blank" rel="noreferrer" aria-label="تواصل معنا عبر واتساب">
        <MessageCircle size={21} aria-hidden="true" />
        <span className="floating-contact-label">واتساب</span>
      </a>
      <a className="floating-contact-link floating-contact-support" href="tel:+201119890459" aria-label="الدعم الفني: 01119890459">
        <Headset size={21} aria-hidden="true" />
        <span className="floating-contact-label">الدعم الفني</span>
      </a>
    </aside>
  );
}

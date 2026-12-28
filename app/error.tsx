"use client";

import { RefreshCw } from "lucide-react";

export default function ErrorPage() {
  return <div className="page-shell"><section className="container catalog-page"><div className="cart-empty"><h2>تعذر تحميل المنتجات</h2><p>لم نتمكن من الاتصال بالخادم. حاول مرة أخرى بعد قليل.</p><button className="button button-primary" onClick={() => window.location.reload()}>إعادة المحاولة <RefreshCw size={17} /></button></div></section></div>;
}

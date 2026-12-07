"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { products } from "@/lib/products";

function getProduct(slug: string) {
  return products.find((product) => product.slug === slug);
}

function formatPrice(price: number) {
  return `${price.toLocaleString("en-US")} ج.م.`;
}

export default function CartPage() {
  const { items, remove, setQuantity, clear } = useCart();
  const total = items.reduce((sum, item) => {
    const price = getProduct(item.slug)?.price ?? 0;
    return sum + price * item.quantity;
  }, 0);
  const recommendations = products.filter((product) => !items.some((item) => item.slug === product.slug)).slice(0, 3);

  return (
    <div className="page-shell">
      <section className="container cart-page">
        <div className="cart-page-heading">
          <div>
            <span className="eyebrow">PROMAX</span>
            <h1>عربة التسوق <span>({items.reduce((count, item) => count + item.quantity, 0)})</span></h1>
          </div>
          <Link href="/products/" className="cart-continue-link">أضف منتجات أخرى <ArrowLeft size={16} /></Link>
        </div>

        <div className={`cart-layout${items.length === 0 ? " is-empty" : ""}`}>
          <section className="cart-items-panel" aria-label="المنتجات المختارة">
            {items.length === 0 ? (
              <div className="cart-empty">
                <span><ShoppingBag size={31} /></span>
                <h2>عربة التسوق فارغة</h2>
                <p>تصفّح المنتجات وأضف ما تحتاجه إلى العربة.</p>
                <Link href="/products/" className="button button-primary">تصفح المنتجات <ArrowLeft size={17} /></Link>
              </div>
            ) : (
              <>
                <div className="cart-list-heading">
                  <h2>المنتجات المختارة</h2>
                  <span>السعر</span>
                </div>
                <div className="cart-list">
                  {items.map((item) => {
                    const product = getProduct(item.slug);
                    const unitPrice = product?.price ?? 0;
                    return (
                      <article className="amazon-cart-row" key={item.slug}>
                        <Link className="amazon-cart-image" href={`/products/${item.slug}/`} aria-label={`عرض ${item.name}`}>
                          {product?.image
                            ? <Image src={product.image} alt={item.name} width={150} height={130} />
                            : <ShoppingBag size={34} aria-hidden="true" />}
                        </Link>
                        <div className="amazon-cart-product">
                          <Link className="amazon-cart-title" href={`/products/${item.slug}/`}>{item.name}</Link>
                          <span className="amazon-cart-category">{item.category}</span>
                          <span className="amazon-cart-stock">متوفر</span>
                          <div className="amazon-cart-actions">
                            <div className="quantity-control" aria-label={`الكمية: ${item.quantity}`}>
                              <button onClick={() => setQuantity(item.slug, item.quantity - 1)} aria-label={`تقليل كمية ${item.name}`}><Minus size={14} /></button>
                              <span>{item.quantity}</span>
                              <button onClick={() => setQuantity(item.slug, item.quantity + 1)} aria-label={`زيادة كمية ${item.name}`}><Plus size={14} /></button>
                            </div>
                            <span className="cart-action-divider" aria-hidden="true" />
                            <button className="amazon-cart-remove" onClick={() => remove(item.slug)} aria-label={`حذف ${item.name} من العربة`}><Trash2 size={15} /> حذف</button>
                          </div>
                        </div>
                        <div className="amazon-cart-price">
                          <strong>{formatPrice(unitPrice * item.quantity)}</strong>
                          <small>{formatPrice(unitPrice)} للقطعة</small>
                        </div>
                      </article>
                    );
                  })}
                </div>
                <div className="cart-list-footer">
                  <span>السعر موحّد للمنتجات: 2000 جنيه مصري.</span>
                  <button className="clear-cart" onClick={clear}>إفراغ عربة التسوق</button>
                </div>
              </>
            )}
          </section>

          {items.length > 0 && (
            <aside className="cart-sidebar">
              <section className="cart-summary-card">
                <p className="cart-summary-message">مجموع المنتجات ({items.reduce((count, item) => count + item.quantity, 0)}): <strong>{formatPrice(total)}</strong></p>
                <p className="cart-summary-shipping">تكلفة الشحن تُحدد عند تأكيد الطلب.</p>
                <div className="cart-summary-total"><span>الإجمالي</span><strong>{formatPrice(total)}</strong></div>
                <button className="button button-primary cart-checkout-button" type="button" disabled aria-describedby="cart-payment-note">تابع لإتمام عملية الشراء <ArrowLeft size={17} /></button>
                <p className="cart-payment-note" id="cart-payment-note">الدفع الإلكتروني قريبًا.</p>
              </section>
              <section className="cart-recommendations">
                <h2>قد تحتاج أيضًا</h2>
                {recommendations.map((product) => (
                  <article className="cart-recommendation" key={product.slug}>
                    <Link className="cart-recommendation-image" href={`/products/${product.slug}/`}>
                      {product.image && <Image src={product.image} alt={product.name} width={76} height={68} />}
                    </Link>
                    <div>
                      <Link className="cart-recommendation-title" href={`/products/${product.slug}/`}>{product.name}</Link>
                      <span>{formatPrice(product.price ?? 0)}</span>
                      <Link className="cart-recommendation-add" href={`/products/${product.slug}/`}>عرض المنتج</Link>
                    </div>
                  </article>
                ))}
              </section>
            </aside>
          )}
        </div>
      </section>
    </div>
  );
}

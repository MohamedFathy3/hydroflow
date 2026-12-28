"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { ArrowLeft, Minus, Plus, ShoppingBag, Trash2 } from "lucide-react";
import { useCart } from "@/components/cart-context";
import { CheckoutButton } from "@/components/portal/CheckoutButton";
import { useCatalog } from "@/features/catalog/catalog-context";
import { currency as formatPrice } from "@/features/shared/format";

export function CartView({ address }: { address: string }) {
  const { items, remove, setQuantity, clear } = useCart();
  const { products } = useCatalog();
  const router = useRouter();
  // آخر سعر ومخزون قبل تأكيد الطلب
  useEffect(() => { router.refresh(); }, [router]);
  const lines = items.map((item) => ({ ...item, product: products.find((product) => product.id === item.productId) }));
  const total = lines.reduce((sum, { product, quantity }) => sum + (product?.price ?? 0) * quantity, 0);
  const ready = lines.every(({ product, quantity }) => product && product.stock >= quantity);
  const recommendations = products.filter((product) => product.stock > 0 && !items.some((item) => item.productId === product.id)).slice(0, 3);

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
                  {lines.map(({ productId, quantity, product }) => {
                    if (!product) return (
                      <article className="amazon-cart-row" key={productId}>
                        <span className="amazon-cart-image"><ShoppingBag size={34} aria-hidden="true" /></span>
                        <div className="amazon-cart-product">
                          <b className="amazon-cart-title">{products.length ? "منتج لم يعد متاحًا" : "تعذر تحميل بيانات المنتج. حدّث الصفحة."}</b>
                          <div className="amazon-cart-actions"><button className="amazon-cart-remove" onClick={() => remove(productId)}><Trash2 size={15} /> حذف</button></div>
                        </div>
                      </article>
                    );
                    return (
                      <article className="amazon-cart-row" key={productId}>
                        <Link className="amazon-cart-image" href={`/products/${product.slug}/`} aria-label={`عرض ${product.name}`}>
                          {product.imageUrl
                            ? <Image src={product.imageUrl} alt={product.name} width={150} height={130} />
                            : <ShoppingBag size={34} aria-hidden="true" />}
                        </Link>
                        <div className="amazon-cart-product">
                          <Link className="amazon-cart-title" href={`/products/${product.slug}/`}>{product.name}</Link>
                          <span className="amazon-cart-category">{product.category.name}</span>
                          {product.stock >= quantity ? <span className="amazon-cart-stock">متوفر</span> : <span className="p-error">المتاح {product.stock} فقط</span>}
                          <div className="amazon-cart-actions">
                            <div className="quantity-control" aria-label={`الكمية: ${quantity}`}>
                              <button onClick={() => setQuantity(productId, quantity - 1)} aria-label={`تقليل كمية ${product.name}`}><Minus size={14} /></button>
                              <span>{quantity}</span>
                              <button disabled={quantity >= product.stock} onClick={() => setQuantity(productId, quantity + 1)} aria-label={`زيادة كمية ${product.name}`}><Plus size={14} /></button>
                            </div>
                            <span className="cart-action-divider" aria-hidden="true" />
                            <button className="amazon-cart-remove" onClick={() => remove(productId)} aria-label={`حذف ${product.name} من العربة`}><Trash2 size={15} /> حذف</button>
                          </div>
                        </div>
                        <div className="amazon-cart-price">
                          <strong>{formatPrice(product.price * quantity)}</strong>
                          <small>{formatPrice(product.price)} للقطعة</small>
                        </div>
                      </article>
                    );
                  })}
                </div>
                <div className="cart-list-footer">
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
                <CheckoutButton ready={ready} savedAddress={address} />
              </section>
              <section className="cart-recommendations">
                <h2>قد تحتاج أيضًا</h2>
                {recommendations.map((product) => (
                  <article className="cart-recommendation" key={product.slug}>
                    <Link className="cart-recommendation-image" href={`/products/${product.slug}/`}>
                      {product.imageUrl && <Image src={product.imageUrl} alt={product.name} width={76} height={68} />}
                    </Link>
                    <div>
                      <Link className="cart-recommendation-title" href={`/products/${product.slug}/`}>{product.name}</Link>
                      <span>{formatPrice(product.price)}</span>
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

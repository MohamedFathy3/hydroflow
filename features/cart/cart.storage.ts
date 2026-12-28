import { CART_COOKIE, parseCart, type CartItem } from "./cart.schema";

export interface CartStorage {
  read(): CartItem[];
  write(items: CartItem[]): void;
}

export class CookieCartStorage implements CartStorage {
  private readonly name = CART_COOKIE;
  private readonly maxAge = 60 * 60 * 24 * 30;

  read(): CartItem[] {
    const match = document.cookie.match(new RegExp(`(?:^|; )${this.name}=([^;]*)`));
    return parseCart(match && decodeURIComponent(match[1]));
  }

  write(items: CartItem[]): void {
    const value = encodeURIComponent(items.map((item) => `${item.productId}:${item.quantity}`).join(","));
    const secure = window.location.protocol === "https:" ? "; Secure" : "";
    document.cookie = `${this.name}=${value}; Path=/; Max-Age=${items.length ? this.maxAge : 0}; SameSite=Lax${secure}`;
  }
}

export const cartStorage: CartStorage = new CookieCartStorage();

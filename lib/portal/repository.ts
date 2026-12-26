import { portalStateSchema, type Customer, type PortalOrder, type PortalProduct, type PortalState } from "./contracts";
import { demoState } from "./seed";

export interface Repository<T> {
  read(): T;
  write(value: T): void;
}

const STATE_KEY = "promax-portal-state-v1";
const SESSION_KEY = "promax-customer-session-v1";

export class LocalPortalRepository implements Repository<PortalState> {
  read(): PortalState {
    if (typeof window === "undefined") return demoState;
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (!raw) return this.writeAndReturn(demoState);
      const parsed = portalStateSchema.safeParse(JSON.parse(raw));
      return parsed.success ? parsed.data : this.writeAndReturn(demoState);
    } catch {
      return this.writeAndReturn(demoState);
    }
  }

  write(value: PortalState): void {
    const valid = portalStateSchema.parse(value);
    if (typeof window !== "undefined") localStorage.setItem(STATE_KEY, JSON.stringify(valid));
  }

  update(edit: (state: PortalState) => PortalState): PortalState {
    const next = edit(structuredClone(this.read()));
    this.write(next);
    return next;
  }

  getSessionId(): string | null {
    return typeof window === "undefined" ? null : localStorage.getItem(SESSION_KEY);
  }

  setSession(customerId: string | null): void {
    if (typeof window === "undefined") return;
    customerId ? localStorage.setItem(SESSION_KEY, customerId) : localStorage.removeItem(SESSION_KEY);
  }

  findCustomer(email: string): Customer | undefined {
    return this.read().customers.find((customer) => customer.email.toLowerCase() === email.toLowerCase());
  }

  addCustomer(customer: Customer): PortalState {
    return this.update((state) => ({ ...state, customers: [customer, ...state.customers] }));
  }

  addProduct(product: PortalProduct): PortalState {
    return this.update((state) => ({ ...state, products: [product, ...state.products] }));
  }

  addOrder(order: PortalOrder): PortalState {
    return this.update((state) => ({ ...state, orders: [order, ...state.orders] }));
  }

  private writeAndReturn(state: PortalState): PortalState {
    this.write(state);
    return state;
  }
}

export const portalRepository = new LocalPortalRepository();

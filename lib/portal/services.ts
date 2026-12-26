import { productDraftSchema, registerSchema, type PortalOrder, type ProductDraft } from "./contracts";
import { portalRepository } from "./repository";

export class AccountService {
  register(input: unknown) {
    const data = registerSchema.parse(input);
    if (portalRepository.findCustomer(data.email)) throw new Error("البريد مسجل بالفعل. سجّل دخولك بدلًا من ذلك.");
    const customer = { id: crypto.randomUUID(), name: data.name, email: data.email, phone: data.phone, city: data.city, joinedAt: new Date().toISOString().slice(0, 10) };
    portalRepository.addCustomer(customer);
    portalRepository.setSession(customer.id);
    return customer;
  }

  login(email: string) {
    const customer = portalRepository.findCustomer(email);
    if (!customer) throw new Error("الحساب غير موجود. أنشئ حسابًا جديدًا أولًا.");
    portalRepository.setSession(customer.id);
    return customer;
  }

  logout(): void { portalRepository.setSession(null); }
}

export class ProductService {
  create(input: unknown): void {
    const data: ProductDraft = productDraftSchema.parse(input);
    portalRepository.addProduct({ ...data, id: crypto.randomUUID(), createdAt: new Date().toISOString().slice(0, 10) });
  }
}

export class OrderService {
  place(input: PortalOrder): PortalOrder {
    const order = { ...input, id: `PX-${Date.now().toString().slice(-6)}`, date: new Date().toISOString().slice(0, 10), status: "جديد" as const };
    portalRepository.addOrder(order);
    return order;
  }

  updateStatus(id: string, status: PortalOrder["status"]): void {
    portalRepository.update((state) => ({ ...state, orders: state.orders.map((order) => order.id === id ? { ...order, status } : order) }));
  }
}

export class CompanyService {
  updateStatus(id: string, status: "نشطة" | "قيد المراجعة" | "موقوفة"): void {
    portalRepository.update((state) => ({ ...state, companies: state.companies.map((company) => company.id === id ? { ...company, status } : company) }));
  }
}

export const accountService = new AccountService();
export const productService = new ProductService();
export const orderService = new OrderService();
export const companyService = new CompanyService();

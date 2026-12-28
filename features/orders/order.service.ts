import type { Page, ListFilters } from "@/features/shared/api/base-service";
import { BaseService } from "@/features/shared/api/base-service";
import { checkoutSchema, orderSchema, type CheckoutInput, type Order, type OrderStatus } from "./order.schema";

abstract class OrderService extends BaseService {
  protected abstract readonly path: string;

  list(filters: ListFilters): Promise<Page<Order>> {
    return this.getPage(this.path, orderSchema, this.toParams(filters));
  }
}

export class CustomerOrderService extends OrderService {
  protected readonly path = "/api/my-orders";

  place(input: CheckoutInput): Promise<Order> {
    return this.sendFor("POST", this.path, orderSchema, checkoutSchema.parse(input));
  }
}

// الأدمن والشركة نفس الشاشة، وكل واحد بروابطه وصلاحياته
export abstract class ManagedOrderService extends OrderService {
  changeStatus(id: number, status: OrderStatus): Promise<Order> {
    return this.sendFor("PUT", `${this.path}/${id}/status`, orderSchema, { status });
  }
}

export class AdminOrderService extends ManagedOrderService {
  protected readonly path = "/api/order";
}

export class CompanyOrderService extends ManagedOrderService {
  protected readonly path = "/api/company-orders";
}

export const customerOrders = new CustomerOrderService();
export const adminOrders = new AdminOrderService();
export const companyOrders = new CompanyOrderService();

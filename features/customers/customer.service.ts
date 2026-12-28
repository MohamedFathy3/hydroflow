import { z } from "zod";
import { BaseService, metaSchema, type ListFilters, type Page } from "@/features/shared/api/base-service";
import { customerSchema, type Customer } from "./customer.schema";

export type CustomerPage = Page<Customer> & { withOrders: number };

export abstract class CustomerService extends BaseService {
  abstract list(filters: ListFilters): Promise<CustomerPage>;
}

export class AdminCustomerService extends CustomerService {
  async list(filters: ListFilters): Promise<CustomerPage> {
    const payload = await this.api.get("/api/customer", this.toParams(filters));
    const { data, meta, customersWithOrders } = this.parse(
      z.object({ data: z.array(customerSchema), meta: metaSchema, customersWithOrders: z.number() }), payload,
    );
    return { items: data, page: meta.current_page, lastPage: meta.last_page, total: meta.total, withOrders: customersWithOrders };
  }
}

export class CompanyCustomerService extends CustomerService {
  // كل عملاء الشركة عندهم طلب واحد على الأقل
  async list(filters: ListFilters): Promise<CustomerPage> {
    const page = await this.getPage("/api/company-customers", customerSchema, this.toParams(filters));
    return { ...page, withOrders: page.total };
  }
}

export const adminCustomers = new AdminCustomerService();
export const companyCustomers = new CompanyCustomerService();

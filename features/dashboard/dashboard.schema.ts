import { z } from "zod";
import { orderSchema } from "@/features/orders/order.schema";

const overviewSchema = z.object({
  salesTotal: z.number(), monthSales: z.number(), monthGrowth: z.number().nullable(),
  salesByMonth: z.array(z.object({ month: z.string(), total: z.number() })),
  ordersCount: z.number(), newOrdersCount: z.number(), customersCount: z.number(),
  publishedProductsCount: z.number(), pendingProductsCount: z.number(), latestOrders: z.array(orderSchema),
});

export const adminOverviewSchema = overviewSchema.extend({ companiesCount: z.number(), pendingCompaniesCount: z.number() });
export const companyOverviewSchema = overviewSchema.extend({ productsCount: z.number() });
export const customerOverviewSchema = z.object({
  ordersCount: z.number(), completedOrdersCount: z.number(), purchasesTotal: z.number(),
});

export type Overview = z.output<typeof overviewSchema>;
export type AdminOverview = z.output<typeof adminOverviewSchema>;
export type CompanyOverview = z.output<typeof companyOverviewSchema>;
export type CustomerOverview = z.output<typeof customerOverviewSchema>;

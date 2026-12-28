import { z } from "zod";

export const customerSchema = z.object({
  id: z.number(), name: z.string().nullable(), email: z.string().nullable(), phone: z.string().nullable(), city: z.string().nullable(),
  joinedAt: z.string().nullable(), ordersCount: z.number(), purchasesTotal: z.number(),
});

export type Customer = z.infer<typeof customerSchema>;

import { z } from "zod";

export const createSaleSchema = z.object({
  body: z.object({
    customerPhone: z.string().regex(/^\+?[1-9]\d{7,14}$/),
    amount: z.number().positive()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

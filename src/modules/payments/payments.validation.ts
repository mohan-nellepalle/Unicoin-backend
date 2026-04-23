import { z } from "zod";

export const requestPaymentSchema = z.object({
  body: z.object({
    saleId: z.string().optional(),
    customerId: z.string(),
    amount: z.number().positive(),
    method: z.enum(["QR", "UPI", "CASH", "CARD"]).default("QR")
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const confirmPaymentSchema = z.object({
  body: z.object({
    status: z.enum(["SUCCESS", "FAILED"]),
    reference: z.string().optional()
  }),
  query: z.object({}).optional(),
  params: z.object({ id: z.string() })
});

import { z } from "zod";

export const onboardStep1Schema = z.object({
  body: z.object({
    logoUrl: z.string().url().optional(),
    name: z.string().min(2),
    category: z.string().min(2),
    address: z.string().min(4),
    location: z.object({
      lat: z.number().min(-90).max(90),
      lng: z.number().min(-180).max(180)
    })
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const onboardStep2Schema = z.object({
  body: z.object({
    ratio: z.number().positive(),
    expiryMonths: z.number().int().positive()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

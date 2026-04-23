import { z } from "zod";

export const createOfferSchema = z.object({
  body: z.object({
    title: z.string().min(2),
    description: z.string().optional(),
    pointsBonus: z.number().min(0).default(0),
    startsAt: z.string().optional(),
    endsAt: z.string().optional(),
    isActive: z.boolean().optional()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

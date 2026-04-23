import { z } from "zod";

export const requestOtpSchema = z.object({
  body: z.object({
    phone: z.string().regex(/^\+?[1-9]\d{7,14}$/)
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const verifyOtpSchema = z.object({
  body: z.object({
    phone: z.string().regex(/^\+?[1-9]\d{7,14}$/),
    code: z.string().length(6),
    role: z.enum(["CUSTOMER", "MERCHANT", "ADMIN"]).optional()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

export const completeProfileSchema = z.object({
  body: z.object({
    name: z.string().min(2),
    dob: z.string().optional(),
    location: z
      .object({
        lat: z.number().min(-90).max(90),
        lng: z.number().min(-180).max(180)
      })
      .optional()
  }),
  query: z.object({}).optional(),
  params: z.object({}).optional()
});

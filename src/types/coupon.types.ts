import { z } from 'zod';

export const CreateCouponSchema = z.object({
  body: z.object({
    code: z.string().min(3).max(20).toUpperCase(),
    discountType: z.enum(['FLAT', 'PERCENTAGE']),
    discountValue: z.number().positive(),
    minCartValue: z.number().nonnegative(),
    maxDiscount: z.number().positive().optional(),
    expiryDate: z.string().datetime().optional(),
  }),
});

export const ApplyCouponSchema = z.object({
  body: z.object({
    code: z.string(),
    cartValue: z.number().positive(),
  }),
});

export const CouponCodeParamSchema = z.object({
  params: z.object({
    code: z.string(),
  }),
});

export type CreateCouponInput = z.infer<typeof CreateCouponSchema>['body'];
export type ApplyCouponInput = z.infer<typeof ApplyCouponSchema>['body'];

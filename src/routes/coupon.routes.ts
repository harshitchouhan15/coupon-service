import { Router } from 'express';
import * as couponController from '../controllers/coupon.controller';
import { validate } from '../middlewares/validation.middleware';
import { CreateCouponSchema, ApplyCouponSchema, CouponCodeParamSchema } from '../types/coupon.types';

const router = Router();

router.post(
  '/',
  validate(CreateCouponSchema),
  couponController.createCoupon
);

router.get(
  '/',
  couponController.listCoupons
);

router.post(
  '/apply',
  validate(ApplyCouponSchema),
  couponController.applyCoupon
);

router.patch(
  '/:code/disable',
  validate(CouponCodeParamSchema),
  couponController.disableCoupon
);

export default router;

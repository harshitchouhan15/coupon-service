import { Request, Response, NextFunction } from 'express';
import { prisma } from '../lib/prisma';
import { AppError } from '../utils/appError';

export const createCoupon = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code, discountType, discountValue, minCartValue, maxDiscount, expiryDate } = req.body;

    const existingCoupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (existingCoupon) {
      throw new AppError('Coupon code already exists', 400);
    }

    const coupon = await prisma.coupon.create({
      data: {
        code: code.toUpperCase(),
        discountType,
        discountValue,
        minCartValue,
        maxDiscount,
        expiryDate: expiryDate ? new Date(expiryDate) : null,
      },
    });

    res.status(201).json({
      message: 'Coupon created successfully',
      coupon,
    });
  } catch (error) {
    next(error);
  }
};

export const listCoupons = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const coupons = await prisma.coupon.findMany({
      orderBy: { createdAt: 'desc' },
    });
    res.status(200).json(coupons);
  } catch (error) {
    next(error);
  }
};

export const applyCoupon = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code, cartValue } = req.body;

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      throw new AppError('Invalid coupon code', 404);
    }

    if (!coupon.isActive) {
      throw new AppError('Coupon is inactive', 400);
    }

    if (coupon.expiryDate && new Date(coupon.expiryDate) < new Date()) {
      throw new AppError('Coupon has expired', 400);
    }

    if (cartValue < coupon.minCartValue) {
      throw new AppError(`Minimum cart value of ${coupon.minCartValue} required`, 400);
    }

    let discountAmount = 0;
    if (coupon.discountType === 'FLAT') {
      discountAmount = coupon.discountValue;
    } else {
      discountAmount = (cartValue * coupon.discountValue) / 100;
      if (coupon.maxDiscount) {
        discountAmount = Math.min(discountAmount, coupon.maxDiscount);
      }
    }

    const finalAmount = Math.max(0, cartValue - discountAmount);

    res.status(200).json({
      message: 'Coupon applied successfully',
      discountAmount,
      finalAmount,
      couponCode: coupon.code,
    });
  } catch (error) {
    next(error);
  }
};

export const disableCoupon = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { code } = req.params;

    const coupon = await prisma.coupon.findUnique({
      where: { code: code.toUpperCase() },
    });

    if (!coupon) {
      throw new AppError('Coupon not found', 404);
    }

    await prisma.coupon.update({
      where: { code: code.toUpperCase() },
      data: { isActive: false },
    });

    res.status(200).json({
      message: 'Coupon disabled successfully',
    });
  } catch (error) {
    next(error);
  }
};

import { Request, Response, NextFunction } from 'express';
import { AppError } from '../utils/appError';

export const errorMiddleware = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      status: 'error',
      message: err.message,
    });
  }

  if (err.name === 'ZodError') {
    return res.status(400).json({
      status: 'fail',
      message: 'Invalid input data',
      errors: (err as any).errors,
    });
  }

  if ((err as any).code === 'P2002') {
    return res.status(400).json({
      status: 'fail',
      message: 'Coupon code already exists',
    });
  }

  console.error('ERROR 💥', err);

  return res.status(500).json({
    status: 'error',
    message: 'Something went wrong',
  });
};

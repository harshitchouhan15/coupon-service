import { CouponService } from '../src/services/coupon.service';
import { CouponRepository } from '../src/repositories/coupon.repository';
import { AppError } from '../src/utils/appError';

// Mock the repository
jest.mock('../src/repositories/coupon.repository');

describe('CouponService', () => {
  let service: CouponService;
  let mockRepo: jest.Mocked<CouponRepository>;

  beforeEach(() => {
    mockRepo = new CouponRepository() as jest.Mocked<CouponRepository>;
    service = new CouponService();
    (service as any).repository = mockRepo;
  });

  describe('applyCoupon', () => {
    it('should apply FLAT discount correctly', async () => {
      const mockCoupon = {
        id: 1,
        code: 'SAVE100',
        discountType: 'FLAT',
        discountValue: 100,
        minCartValue: 500,
        isActive: true,
        expiryDate: null,
      };

      mockRepo.findByCode.mockResolvedValue(mockCoupon as any);

      const result = await service.applyCoupon({ code: 'SAVE100', cartValue: 800 });

      expect(result.discount).toBe(100);
      expect(result.finalAmount).toBe(700);
    });

    it('should apply PERCENTAGE discount correctly', async () => {
      const mockCoupon = {
        id: 2,
        code: 'WELCOME10',
        discountType: 'PERCENTAGE',
        discountValue: 10,
        minCartValue: 300,
        isActive: true,
        expiryDate: null,
      };

      mockRepo.findByCode.mockResolvedValue(mockCoupon as any);

      const result = await service.applyCoupon({ code: 'WELCOME10', cartValue: 1000 });

      expect(result.discount).toBe(100);
      expect(result.finalAmount).toBe(900);
    });

    it('should respect max discount for percentage coupons', async () => {
      const mockCoupon = {
        id: 3,
        code: 'BIGDISCOUNT',
        discountType: 'PERCENTAGE',
        discountValue: 50,
        minCartValue: 1000,
        maxDiscount: 200,
        isActive: true,
        expiryDate: null,
      };

      mockRepo.findByCode.mockResolvedValue(mockCoupon as any);

      const result = await service.applyCoupon({ code: 'BIGDISCOUNT', cartValue: 1000 });

      expect(result.discount).toBe(200); // 50% of 1000 is 500, but capped at 200
      expect(result.finalAmount).toBe(800);
    });

    it('should throw error if cart value is less than minimum', async () => {
      const mockCoupon = {
        id: 1,
        code: 'SAVE100',
        discountType: 'FLAT',
        discountValue: 100,
        minCartValue: 500,
        isActive: true,
        expiryDate: null,
      };

      mockRepo.findByCode.mockResolvedValue(mockCoupon as any);

      await expect(service.applyCoupon({ code: 'SAVE100', cartValue: 300 }))
        .rejects.toThrow(AppError);
    });

    it('should throw error if coupon is inactive', async () => {
      const mockCoupon = {
        id: 1,
        code: 'SAVE100',
        isActive: false,
      };

      mockRepo.findByCode.mockResolvedValue(mockCoupon as any);

      await expect(service.applyCoupon({ code: 'SAVE100', cartValue: 800 }))
        .rejects.toThrow('Coupon is inactive');
    });

    it('should throw error if coupon is expired', async () => {
      const pastDate = new Date();
      pastDate.setDate(pastDate.getDate() - 1);

      const mockCoupon = {
        id: 1,
        code: 'EXPIRED',
        isActive: true,
        expiryDate: pastDate,
      };

      mockRepo.findByCode.mockResolvedValue(mockCoupon as any);

      await expect(service.applyCoupon({ code: 'EXPIRED', cartValue: 800 }))
        .rejects.toThrow('Coupon has expired');
    });
  });
});

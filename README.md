# 🎫 Coupon Service

A simple and robust API for managing and applying discount coupons. This service is designed to be straightforward and easy to use.

## 🛠 Tech Stack

- **Runtime**: Node.js
- **Language**: TypeScript
- **Framework**: Express.js
- **Database ORM**: Prisma
- **Database**: PostgreSQL
- **Validation**: Zod (for type-safe request validation)

## 🚀 How it Works

The app follows a flat and simple structure to keep things clean and maintainable. Here's a quick look at what it does:

1. **Create Coupons**: You can create coupons with specific rules (FLAT discount or PERCENTAGE based). You can also set a minimum cart value and an expiry date.
2. **List All Coupons**: A simple way to see all your available coupons and their status.
3. **Apply Coupons**: This is the core logic. When you provide a coupon code and a cart value, the service:
   - Validates if the coupon exists and is active.
   - Checks if the coupon has expired.
   - Ensures the cart value meets the minimum requirement.
   - Calculates the final discount and total amount for you.
4. **Disable Coupons**: If you need to stop a coupon from being used, you can easily disable it.

## 🏃 Getting Started

1. **Install Dependencies**:
   ```bash
   npm install
   ```

2. **Environment Setup**:
   Create a `.env` file and add your `DATABASE_URL`.

3. **Database Setup**:
   Generate the Prisma client and run migrations:
   ```bash
   npm run prisma:generate
   npm run prisma:migrate
   ```

4. **Run the App**:
   ```bash
   npm run dev
   ```

Simple as that! No over-engineering, just straightforward logic.

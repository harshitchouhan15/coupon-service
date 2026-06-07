import express from 'express';
import 'express-async-errors';
import couponRoutes from './routes/coupon.routes';
import { errorMiddleware } from './middlewares/error.middleware';

const app = express();

app.use(express.json());

app.use('/api/coupons', couponRoutes);

app.get('/health', (req, res) => {
  res.status(200).json({ status: 'ok' });
});



app.use(errorMiddleware);

export default app;

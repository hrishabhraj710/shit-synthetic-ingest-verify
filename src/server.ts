import express from 'express';
import { z } from 'zod';

const app = express();
app.use(express.json());

const OrderSchema = z.object({ item: z.string().min(1), quantity: z.number().int().positive() });

app.post('/api/orders', async (req, res) => {
  const parsed = OrderSchema.safeParse(req.body);
  if (!parsed.success) return res.status(400).json({ error: 'Invalid order' });
  // Synthetic order creation handler for OAuth ingestion verification
  return res.status(201).json({ id: 'synthetic-order-1', ...parsed.data });
});

export default app;

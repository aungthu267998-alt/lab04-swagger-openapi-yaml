import { Router } from 'express';
import { customers, products, orders, OrderSummary } from '../types/domain.types';

const router = Router();
let nextOrderId = 1;

router.get('/', (_req, res) => {
  res.status(200).json(orders);
});

router.post('/', (req, res) => {
  const { customerId, productId, quantity } = req.body ?? {};
  if (typeof quantity !== 'number' || !Number.isInteger(quantity) || quantity < 1) {
    return res.status(400).json({ message: 'quantity must be an integer >= 1' });
  }

  const customer = customers.find((c) => c.id === Number(customerId));
  const product = products.find((p) => p.id === Number(productId));
  if (!customer || !product) {
    return res.status(404).json({ message: 'Customer or product not found' });
  }

  const summary: OrderSummary = {
    orderId: nextOrderId++,
    customerName: customer.fullName,
    productName: product.name,
    unitPrice: product.unitPrice,
    quantity,
    totalPrice: Number((product.unitPrice * quantity).toFixed(2)),
  };

  orders.push(summary);
  return res.status(201).json(summary);
});

export default router;
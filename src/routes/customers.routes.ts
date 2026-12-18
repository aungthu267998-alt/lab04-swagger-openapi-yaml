import { Router } from 'express';
import { customers, Customer } from '../types/domain.types';

const router = Router();
let nextCustomerId = 3;

const isValidEmail = (email: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);

router.get('/', (_req, res) => {
  res.status(200).json(customers);
});

router.post('/', (req, res) => {
  const { fullName, email, phone } = req.body ?? {};
  if (typeof fullName !== 'string' || fullName.trim().length < 2) {
    return res.status(400).json({ message: 'fullName must be at least 2 characters' });
  }
  if (typeof email !== 'string' || !isValidEmail(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  const created: Customer = {
    id: nextCustomerId++,
    fullName: fullName.trim(),
    email: email.trim(),
    ...(typeof phone === 'string' ? { phone } : {}),
  };
  customers.push(created);
  return res.status(201).json(created);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = customers.findIndex((c) => c.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Customer not found' });

  const { fullName, email, phone } = req.body ?? {};
  if (typeof fullName !== 'string' || fullName.trim().length < 2) {
    return res.status(400).json({ message: 'fullName must be at least 2 characters' });
  }
  if (typeof email !== 'string' || !isValidEmail(email)) {
    return res.status(400).json({ message: 'Invalid email format' });
  }

  customers[idx] = {
    id,
    fullName: fullName.trim(),
    email: email.trim(),
    ...(typeof phone === 'string' ? { phone } : {}),
  };
  return res.status(200).json(customers[idx]);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = customers.findIndex((c) => c.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Customer not found' });

  customers.splice(idx, 1);
  return res.status(204).send();
});

export default router;
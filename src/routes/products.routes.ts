import { Router } from 'express';
import { products, Product } from '../types/domain.types';

const router = Router();
let nextProductId = 104;

router.get('/', (req, res) => {
  const category = typeof req.query.category === 'string' ? req.query.category.trim() : '';
  if (!category) return res.status(200).json(products);

  const filtered = products.filter(
    (p) => p.category.toLowerCase() === category.toLowerCase()
  );
  return res.status(200).json(filtered);
});

router.get('/:id', (req, res) => {
  const id = Number(req.params.id);
  const found = products.find((p) => p.id === id);
  if (!found) return res.status(404).json({ message: 'Product not found' });
  return res.status(200).json(found);
});

router.post('/', (req, res) => {
  const { name, category, unitPrice } = req.body ?? {};
  if (!name || typeof name !== 'string' || !category || typeof category !== 'string') {
    return res.status(400).json({ message: 'name and category are required' });
  }
  if (typeof unitPrice !== 'number' || Number.isNaN(unitPrice) || unitPrice <= 0) {
    return res.status(400).json({ message: 'unitPrice must be greater than 0' });
  }

  const created: Product = { id: nextProductId++, name: name.trim(), category: category.trim(), unitPrice };
  products.push(created);
  return res.status(201).json(created);
});

router.put('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Product not found' });

  const { name, category, unitPrice } = req.body ?? {};
  if (!name || typeof name !== 'string' || !category || typeof category !== 'string') {
    return res.status(400).json({ message: 'name and category are required' });
  }
  if (typeof unitPrice !== 'number' || Number.isNaN(unitPrice) || unitPrice <= 0) {
    return res.status(400).json({ message: 'unitPrice must be greater than 0' });
  }

  products[idx] = { id, name: name.trim(), category: category.trim(), unitPrice };
  return res.status(200).json(products[idx]);
});

router.delete('/:id', (req, res) => {
  const id = Number(req.params.id);
  const idx = products.findIndex((p) => p.id === id);
  if (idx === -1) return res.status(404).json({ message: 'Product not found' });

  products.splice(idx, 1);
  return res.status(204).send();
});

export default router;
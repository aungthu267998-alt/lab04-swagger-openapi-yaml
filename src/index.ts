import express, { Request, Response, NextFunction } from 'express';
import path from 'path';
import YAML from 'yamljs';
import swaggerUi from 'swagger-ui-express';

import customersRouter from './routes/customers.routes';
import productsRouter from './routes/products.routes';
import ordersRouter from './routes/orders.routes';
import { AppError } from './types/domain.types';

const app = express();
const port = Number(process.env.PORT) || 3000;

app.use(express.json());

const specPath = path.join(process.cwd(), 'openapi.yaml');
const swaggerDocument = YAML.load(specPath);

app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));

app.use('/api/v1/customers', customersRouter);
app.use('/api/v1/products', productsRouter);
app.use('/api/v1/orders', ordersRouter);

app.use((err: unknown, _req: Request, res: Response, _next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({ message: err.message });
  }
  console.error(err);
  return res.status(500).json({ message: 'Internal server error' });
});

app.listen(port, () => {
  console.log(`Server running at http://localhost:${port}`);
  console.log(`Swagger UI at http://localhost:${port}/api-docs`);
});
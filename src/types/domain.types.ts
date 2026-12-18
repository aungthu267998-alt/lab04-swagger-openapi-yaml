export interface CustomerInput {
  fullName: string;
  email: string;
  phone?: string;
}

export interface Customer extends CustomerInput {
  id: number;
}

export interface ProductInput {
  name: string;
  category: string;
  unitPrice: number;
}

export interface Product extends ProductInput {
  id: number;
}

export interface OrderInput {
  customerId: number;
  productId: number;
  quantity: number;
}

export interface OrderSummary {
  orderId: number;
  customerName: string;
  productName: string;
  unitPrice: number;
  quantity: number;
  totalPrice: number;
}

export class AppError extends Error {
  statusCode: number;
  constructor(statusCode: number, message: string) {
    super(message);
    this.statusCode = statusCode;
  }
}

// Shared in-memory stores for Lab 04
export const customers: Customer[] = [
  { id: 1, fullName: 'Aung Thu', email: 'aung@example.com', phone: '0812345678' },
  { id: 2, fullName: 'Suda Chai', email: 'suda@example.com' },
];

export const products: Product[] = [
  { id: 101, name: 'Mechanical Keyboard', category: 'Peripherals', unitPrice: 75 },
  { id: 102, name: 'Wireless Mouse', category: 'Peripherals', unitPrice: 35 },
  { id: 103, name: 'USB-C Hub', category: 'Accessories', unitPrice: 45 },
];

export const orders: OrderSummary[] = [];
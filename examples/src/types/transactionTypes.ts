import { CombinedItem } from './cartTypes';
import { UserData } from './userTypes';

export enum TransactionStatus {
  PENDING = 'Pendente',
  ACTIVE = 'Ativo',
  PAID = 'Pago',
  SHIPPED = 'Enviado',
  DELIVERED = 'Entregue',
  CANCELED = 'Cancelado',
  IN_ANALISIS = 'Em Análise',
  DECLINED = 'Recusado',
  WAITING = 'Aguardando',
}

// Convert DTO classes to TypeScript interfaces.
export interface Shipping {
  shippingCost: number;
  shippingMethod: string;
}

export interface checkoutItem {
  reference_id: string; // Assuming product.id is a string
  name: string; // Constructed from strings and other properties
  tamanho: string; // Assuming cartItem.size is a string
  quantity: number; // Typically, quantity is a number
  unit_amount: number; // Calculated value, hence a number
}

export interface TransactionLinks {
  payLink: string;
  deactivationLink: string;
}

export interface TransactionData {
  userData: UserData;
  expirationDate: Date;
  shipping: Shipping;
  payment_method: string;
  items: checkoutItem[];
  status: TransactionStatus;
  links: TransactionLinks;
  totalPrice: number;
}

// Extending an interface in TypeScript is similar to class inheritance.
export interface Transaction extends TransactionData {
  id: string;
}

import { FormStock } from './formTypes';
import { Stock, Shipment, ImagePaths } from './productTypes';

/* eslint-disable @typescript-eslint/no-explicit-any */
export interface CartItem {
  productId: string;
  size: string;
  quantity: number;
}

export interface CartListItem extends CartItem {
  name: string;
  price: number;
  imagePaths: ImagePaths[];
}

export interface CombinedItem {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: Stock | FormStock;
  images: string[];
  shipment: Shipment;
  imagePaths: ImagePaths[] | undefined;
  productId: string;
  size: string;
  quantity: number;
}

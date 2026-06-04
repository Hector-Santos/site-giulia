/* eslint-disable @typescript-eslint/no-explicit-any */

import { FormStock } from './formTypes';

export interface Shipment {
  width: number;
  length: number;
  height: number;
  weight: number;
}

export interface Stock {
  XP?: number;
  P?: number;
  M?: number;
  G?: number;
  GG?: number;
  XG?: number;
  XGG?: number;
}

export interface ImagePaths {
  pathUrl: string;
  signedPathUrl: string;
}

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  category: string;
  stock: Stock | FormStock;
  images: string[];
  shipment: Shipment;
  imagePaths?: ImagePaths[];
}

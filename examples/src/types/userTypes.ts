/* eslint-disable @typescript-eslint/no-explicit-any */
import { CartItem } from './cartTypes';

export interface Phone {
  area: string;
  number: string;
}

export interface Address {
  region_code: string;
  city: string;
  postal_code: string;
  street: string;
  number: string;
  locality: string;
  complement: string;
}

export interface BasicUser {
  id: string;
  email: string;
}

export interface UserData extends BasicUser {
  favorite: string[];
  cart: CartItem[];
  cpf: string;
  name: string;
  phone: Phone;
  address: Address;
}

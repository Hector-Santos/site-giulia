export interface FormStock {
  XP: string;
  P: string;
  M: string;
  G: string;
  GG: string;
  XG: string;
  XGG: string;
}

export interface FormValues {
  name: string;
  price: string;
  description: string;
  category: string;
  imageFiles: File[];
  stock: FormStock;
  shipment: {
    width: string;
    length: string;
    height: string;
    weight: string;
  };
}

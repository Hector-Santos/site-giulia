export interface CheckoutSelection {
  isPaymentPix: boolean;
  isShipmentSedex: boolean;
}

export interface CheckoutItem {
  reference_id: string;
  name: string;
  description: string;
  quantity: number;
  unit_amount: number;
}

export interface ShippingOption {
  price: number;
  delivery_time: number;
}

export interface FreightOptions {
  sedex: ShippingOption;
  pac: ShippingOption;
}

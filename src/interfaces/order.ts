export interface Product {
  _id: string;
  title: string;
  imageCover: string;
  brand: {
    name: string;
  };
}

export interface CartItem {
  _id: string;
  count: number;
  price: number;
  product: Product;
}

export interface Order {
  id: string;
  isDelivered: boolean;
  isPaid: boolean;
  paymentMethodType: string;
  totalOrderPrice: number;
  cartItems: CartItem[];
  createdAt?: string;
  updatedAt?: string;
}

export interface OrdersResponse {
  orders?: Order[];
  message?: string;
}

export interface CartItem {
  productId: string;
  name: string;
  price: number;
  image: string;
  variantId: string;
  variantName: string;
  quantity: number;
  maxStock: number;
}

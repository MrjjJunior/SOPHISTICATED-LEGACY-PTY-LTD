export type ProductCategory = 'Computers' | 'Phones' | 'Cables';

export type CategoryFilter = 'All' | ProductCategory;

export type SortOption = 'featured' | 'price-asc' | 'price-desc';

export type SvgIllustrationKey =
  | 'ultrabook-14'
  | 'studio-phone-air'
  | 'hdmi-8k-cable'
  | 'gan-power-cable';

export interface ProductVariant {
  label: string;
  priceDelta: number;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  price: number;
  stockStatus: 'In Stock' | 'Low Stock';
  shortDesc: string;
  description: string;
  imageUrl?: string;
  svgKey?: SvgIllustrationKey;
  variants: ProductVariant[];
  specs: ProductSpec[];
  featured: boolean;
}

export interface CartItem {
  key: string;
  product: Product;
  variantLabel: string;
  unitPrice: number;
  quantity: number;
}

export interface OrderReceipt {
  orderNumber: string;
  placedAt: string;
  customerName: string;
  email: string;
  shippingAddress: string;
  deliveryLabel: string;
  paymentLabel: string;
  items: CartItem[];
  subtotal: number;
  shippingCost: number;
  discount: number;
  tax: number;
  total: number;
}

export type ProductCategory = 'All' | 'Facewash' | 'Soap';

export type SkinProblem = 'All' | 'Acne' | 'Tan' | 'Body Odour';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'name';

export interface ProductVariant {
  id: string;
  label: string;
  size: string;
  price: number;
  inStock: boolean;
}

export interface Product {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'All'>;
  problem: Exclude<SkinProblem, 'All'>;
  tagline: string;
  shortDesc: string;
  howItWorks: string;
  bestFor: string;
  usage: string;
  keyBenefits: string[];
  image: string;
  imageAlt: string;
  accentBg: string;
  variants: ProductVariant[];
}

export interface ProblemCardItem {
  id: Exclude<SkinProblem, 'All'>;
  label: string;
  title: string;
  fix: string;
  intro: string;
  image: string;
  imageAlt: string;
  productIds: string[];
  bgClass: string;
}

export interface CartItem {
  productId: string;
  variantId: string;
  name: string;
  category: string;
  variantLabel: string;
  size: string;
  unitPrice: number;
  quantity: number;
  image: string;
}

export interface CustomerOrder {
  orderNumber: string;
  placedAt: string;
  paymentMethod: 'upi' | 'card' | 'cod';
  status: 'Confirmed — Preparing Dispatch';
  customer: {
    fullName: string;
    email: string;
    phone: string;
    address: string;
    city: string;
    state: string;
    pinCode: string;
  };
  items: CartItem[];
  subtotal: number;
  discount: number;
  promoCode: string | null;
  shipping: number;
  total: number;
  estimatedDelivery: string;
}

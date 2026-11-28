export interface ProductImage {
  src: string;
  alt: string;
}

export interface ProductVariant {
  id: string;
  label: string;
  stock: number;
  hex?: string; // CSS colour for colour swatches (e.g. "#ef4444")
}

export interface Product {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  price: number;          // in Naira
  comparePrice?: number;
  images: ProductImage[];
  variants?: { label: string; options: ProductVariant[] }[];
  features: string[];
  specs?: { label: string; value: string }[];
  badge?: string;         // "New" | "Bestseller" | "Sale"
  inStock: boolean;
  rating: number;
  reviewCount: number;
  related: string[];
}

export interface Category {
  slug: string;
  name: string;
  description: string;
  image: string;
  productCount?: number;
}

export interface CartItem {
  product: Product;
  quantity: number;
  selectedVariants?: Record<string, string>;
}

export type ProductCategory = 'Semua' | 'Hoodie' | 'Sweater' | 'Polo' | 'Longsleeve';

export type ProductSize = 'M' | 'L' | 'XL';

export type SortOption = 'terbaru' | 'harga-rendah' | 'harga-tinggi' | 'nama';

export type ActivePage =
  | 'beranda'
  | 'katalog'
  | 'arsip'
  | 'panduan'
  | 'pesanan'
  | 'tentang'
  | 'checkout';

export interface Product {
  id: string;
  sku: string;
  name: string;
  brand: string;
  brandHandle: string;
  category: Exclude<ProductCategory, 'Semua'>;
  color: string;
  price: number;
  originalPrice?: number;
  sizes: ProductSize[];
  stock: Record<ProductSize, number>;
  condition: string;
  availabilityLabel: string;
  images: string[];
  imageLabels: string[];
  description: string;
  details: string[];
  measurements: Record<ProductSize, { chest: number; length: number; sleeve: number }>;
  instagramDate: string;
  featured?: boolean;
  isArchive?: boolean;
}

export interface CartItem {
  productId: string;
  size: ProductSize;
  quantity: number;
}

export type PaymentMethodId = 'qris' | 'bank_transfer' | 'shopee_req' | 'gateway_soon';

export interface ShippingOption {
  id: string;
  name: string;
  eta: string;
  cost: number;
}

export interface CustomerInfo {
  fullName: string;
  whatsapp: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
  note: string;
}

export type OrderStatus =
  | 'menunggu_pembayaran'
  | 'menunggu_verifikasi'
  | 'dikemas'
  | 'dikirim';

export interface OrderRecord {
  id: string;
  createdAt: string;
  expiresAt: string;
  items: Array<{
    productId: string;
    name: string;
    brand: string;
    size: ProductSize;
    quantity: number;
    unitPrice: number;
    image: string;
  }>;
  customer: CustomerInfo;
  shipping: ShippingOption;
  paymentMethod: PaymentMethodId;
  voucherCode: string | null;
  subtotal: number;
  discount: number;
  total: number;
  status: OrderStatus;
}

export interface RestockRequest {
  id: string;
  productName: string;
  size: ProductSize;
  contact: string;
  createdAt: string;
}

export interface VoucherRule {
  code: string;
  label: string;
  type: 'percent' | 'fixed' | 'free_shipping';
  value: number;
  minSubtotal: number;
}

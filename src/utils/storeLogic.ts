import { FREE_SHIPPING_THRESHOLD, VOUCHERS } from '../data/products';
import type {
  CartItem,
  CustomerInfo,
  OrderRecord,
  Product,
  ProductCategory,
  ProductSize,
  ShippingOption,
  SortOption,
  VoucherRule,
} from '../types/store';

export function formatRupiah(amount: number): string {
  const safe = Number.isFinite(amount) ? Math.round(amount) : 0;
  return `Rp${safe.toLocaleString('id-ID')}`;
}

export function getTotalStock(product: Product): number {
  return Object.values(product.stock).reduce((sum, n) => sum + n, 0);
}

export function getCartCount(items: CartItem[]): number {
  return items.reduce((sum, item) => sum + item.quantity, 0);
}

export function findVoucher(code: string | null | undefined): VoucherRule | null {
  if (!code) return null;
  const normalized = code.trim().toUpperCase();
  return VOUCHERS.find((v) => v.code === normalized) ?? null;
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  shipping: ShippingOption | null,
  voucherCode: string | null,
): {
  subtotal: number;
  discount: number;
  shippingCost: number;
  total: number;
  appliedVoucher: VoucherRule | null;
  voucherError: string | null;
  freeShippingUnlocked: boolean;
} {
  const subtotal = items.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    if (!product) return sum;
    return sum + product.price * item.quantity;
  }, 0);

  let appliedVoucher: VoucherRule | null = null;
  let voucherError: string | null = null;
  let discount = 0;

  if (voucherCode && voucherCode.trim().length > 0) {
    const rule = findVoucher(voucherCode);
    if (!rule) {
      voucherError = `Kode voucher "${voucherCode.trim().toUpperCase()}" tidak ditemukan.`;
    } else if (subtotal < rule.minSubtotal) {
      voucherError = `Minimal belanja ${formatRupiah(rule.minSubtotal)} untuk kode ${rule.code}.`;
    } else {
      appliedVoucher = rule;
      if (rule.type === 'percent') {
        discount = Math.round((subtotal * rule.value) / 100);
      } else if (rule.type === 'fixed') {
        discount = Math.min(subtotal, rule.value);
      }
    }
  }

  const freeShippingUnlocked =
    subtotal >= FREE_SHIPPING_THRESHOLD || appliedVoucher?.type === 'free_shipping';
  const baseShipping = shipping ? shipping.cost : 0;
  const shippingCost = items.length === 0 || freeShippingUnlocked ? 0 : baseShipping;
  const total = Math.max(0, subtotal - discount + shippingCost);

  return {
    subtotal,
    discount,
    shippingCost,
    total,
    appliedVoucher,
    voucherError,
    freeShippingUnlocked,
  };
}

export function filterAndSortProducts(
  products: Product[],
  options: {
    search: string;
    category: ProductCategory;
    size: 'Semua' | ProductSize;
    brand: string;
    sort: SortOption;
  },
): Product[] {
  const q = options.search.trim().toLowerCase();

  const filtered = products.filter((product) => {
    if (options.category !== 'Semua' && product.category !== options.category) {
      return false;
    }
    if (options.size !== 'Semua' && !product.sizes.includes(options.size)) {
      return false;
    }
    if (options.brand !== 'Semua' && product.brand !== options.brand) {
      return false;
    }
    if (q.length > 0) {
      const haystack = `${product.name} ${product.brand} ${product.category} ${product.color} ${product.sku} ${product.condition}`.toLowerCase();
      return haystack.includes(q);
    }
    return true;
  });

  return [...filtered].sort((a, b) => {
    switch (options.sort) {
      case 'harga-rendah':
        return a.price - b.price;
      case 'harga-tinggi':
        return b.price - a.price;
      case 'nama':
        return a.name.localeCompare(b.name, 'id');
      case 'terbaru':
      default:
        return Number(Boolean(b.featured)) - Number(Boolean(a.featured));
    }
  });
}

export function recommendSize(heightCm: number, weightKg: number): {
  size: ProductSize;
  reason: string;
} {
  if (heightCm <= 0 || weightKg <= 0) {
    return {
      size: 'L',
      reason: 'Masukkan tinggi dan berat badan untuk melihat saran ukuran.',
    };
  }
  const score = heightCm * 0.4 + weightKg * 0.9;
  if (score < 126) {
    return {
      size: 'M',
      reason: 'Pas untuk siluet rapi harian dengan potongan regular streetwear.',
    };
  }
  if (score < 142) {
    return {
      size: 'L',
      reason: 'Memberi ruang bahu dan dada yang nyaman dengan jatuhan relaxed/boxy.',
    };
  }
  return {
    size: 'XL',
    reason: 'Direkomendasikan bila kamu suka potongan lebih longgar atau layering.',
  };
}

export function validateCheckoutCustomer(
  customer: CustomerInfo,
): Partial<Record<keyof CustomerInfo, string>> {
  const errors: Partial<Record<keyof CustomerInfo, string>> = {};
  if (customer.fullName.trim().length < 3) {
    errors.fullName = 'Nama lengkap minimal 3 karakter.';
  }
  const phoneDigits = customer.whatsapp.replace(/\D/g, '');
  if (phoneDigits.length < 9 || phoneDigits.length > 15) {
    errors.whatsapp = 'Nomor WhatsApp tidak valid (contoh: 081234567890).';
  }
  if (customer.email.trim().length > 0 && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(customer.email.trim())) {
    errors.email = 'Format email tidak valid.';
  }
  if (customer.address.trim().length < 10) {
    errors.address = 'Tulis alamat lengkap beserta RT/RW atau patokan.';
  }
  if (customer.city.trim().length < 3) {
    errors.city = 'Masukkan kota atau kecamatan tujuan.';
  }
  const postalDigits = customer.postalCode.replace(/\D/g, '');
  if (postalDigits.length !== 5) {
    errors.postalCode = 'Kode pos harus 5 digit angka.';
  }
  return errors;
}

export function generateOrderId(now: Date = new Date(), seed?: string): string {
  const yy = String(now.getFullYear()).slice(-2);
  const mm = String(now.getMonth() + 1).padStart(2, '0');
  const dd = String(now.getDate()).padStart(2, '0');
  const suffix = (seed ?? Math.floor(1000 + Math.random() * 9000).toString())
    .slice(0, 4)
    .toUpperCase();
  return `Z014-${yy}${mm}${dd}-${suffix}`;
}

export function buildOrderSummaryText(order: OrderRecord): string {
  const lines = order.items.map(
    (item) =>
      `- ${item.name} (Size ${item.size}) x${item.quantity} = ${formatRupiah(
        item.unitPrice * item.quantity,
      )}`,
  );
  const paymentLabel =
    order.paymentMethod === 'qris'
      ? 'QRIS 014zone (ID1026591050830)'
      : order.paymentMethod === 'bank_transfer'
      ? 'Transfer Bank Manual'
      : order.paymentMethod === 'shopee_req'
      ? 'Shopee by Request'
      : 'Payment Gateway (Menunggu Update)';

  return [
    `Halo @014zone (ZEROONEFOUR), saya konfirmasi pesanan:`,
    `Kode Order: ${order.id}`,
    `Nama: ${order.customer.fullName}`,
    `WhatsApp: ${order.customer.whatsapp}`,
    `Alamat: ${order.customer.address}, ${order.customer.city} ${order.customer.postalCode}`,
    ``,
    `Item Pesanan:`,
    ...lines,
    ``,
    `Kurir: ${order.shipping.name}`,
    order.voucherCode ? `Voucher: ${order.voucherCode} (-${formatRupiah(order.discount)})` : null,
    `Total Bayar: ${formatRupiah(order.total)}`,
    `Pembayaran: ${paymentLabel}`,
    order.customer.note ? `Catatan: ${order.customer.note}` : null,
  ]
    .filter((line): line is string => line !== null)
    .join('\n');
}

export function getStatusLabel(status: OrderRecord['status']): string {
  switch (status) {
    case 'menunggu_pembayaran':
      return 'Menunggu Pembayaran';
    case 'menunggu_verifikasi':
      return 'Menunggu Verifikasi';
    case 'dikemas':
      return 'Sedang Dikemas';
    case 'dikirim':
      return 'Dalam Pengiriman';
  }
}

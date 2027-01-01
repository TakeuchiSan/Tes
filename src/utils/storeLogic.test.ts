import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS, SHIPPING_OPTIONS } from '../data/products';
import {
  buildOrderSummaryText,
  calculateCartTotals,
  filterAndSortProducts,
  formatRupiah,
  generateOrderId,
  recommendSize,
  validateCheckoutCustomer,
} from './storeLogic';

test('formatRupiah formats Indonesian currency without decimals', () => {
  assert.equal(formatRupiah(485000), 'Rp485.000');
  assert.equal(formatRupiah(0), 'Rp0');
});

test('calculateCartTotals computes subtotal, percent voucher, and shipping', () => {
  const result = calculateCartTotals(
    [{ productId: 'chmb-puff-hoodie', size: 'L', quantity: 1 }],
    PRODUCTS,
    SHIPPING_OPTIONS[0],
    'zero14',
  );
  assert.equal(result.subtotal, 485000);
  assert.equal(result.discount, 48500);
  assert.equal(result.shippingCost, 18000);
  assert.equal(result.total, 485000 - 48500 + 18000);
  assert.equal(result.voucherError, null);
});

test('calculateCartTotals unlocks free shipping at threshold or with GRATISONGKIR', () => {
  const viaVoucher = calculateCartTotals(
    [{ productId: 'thxnsmn-purple-knit', size: 'L', quantity: 1 }],
    PRODUCTS,
    SHIPPING_OPTIONS[1],
    'GRATISONGKIR',
  );
  assert.equal(viaVoucher.freeShippingUnlocked, true);
  assert.equal(viaVoucher.shippingCost, 0);

  const viaThreshold = calculateCartTotals(
    [
      { productId: 'chmb-puff-hoodie', size: 'L', quantity: 1 },
      { productId: 'keeps-graphic-longsleeve', size: 'M', quantity: 1 },
    ],
    PRODUCTS,
    SHIPPING_OPTIONS[2],
    null,
  );
  assert.equal(viaThreshold.freeShippingUnlocked, true);
  assert.equal(viaThreshold.shippingCost, 0);
});

test('calculateCartTotals returns validation error for invalid voucher or low subtotal', () => {
  const unknown = calculateCartTotals(
    [{ productId: 'keeps-graphic-longsleeve', size: 'M', quantity: 1 }],
    PRODUCTS,
    SHIPPING_OPTIONS[0],
    'TIDAKADA',
  );
  assert.ok(unknown.voucherError);

  const lowMin = calculateCartTotals(
    [{ productId: 'keeps-graphic-longsleeve', size: 'M', quantity: 1 }],
    PRODUCTS,
    SHIPPING_OPTIONS[0],
    'FIRSTDROP',
  );
  assert.ok(lowMin.voucherError?.includes('Minimal belanja'));
});

test('filterAndSortProducts filters by category, size, query, and sorts by price', () => {
  const polos = filterAndSortProducts(PRODUCTS, {
    search: '',
    category: 'Polo',
    size: 'Semua',
    brand: 'Semua',
    sort: 'harga-rendah',
  });
  assert.equal(polos.length, 2);
  assert.equal(polos[0].id, 'lucius-sovereign-camo');

  const queryMatch = filterAndSortProducts(PRODUCTS, {
    search: 'lavender',
    category: 'Semua',
    size: 'Semua',
    brand: 'Semua',
    sort: 'terbaru',
  });
  assert.equal(queryMatch.length, 1);
  assert.equal(queryMatch[0].id, 'thxnsmn-purple-knit');
});

test('recommendSize returns expected streetwear sizing', () => {
  assert.equal(recommendSize(164, 54).size, 'M');
  assert.equal(recommendSize(173, 66).size, 'L');
  assert.equal(recommendSize(182, 82).size, 'XL');
});

test('validateCheckoutCustomer catches missing or invalid fields', () => {
  const invalid = validateCheckoutCustomer({
    fullName: 'A',
    whatsapp: '123',
    email: 'bukan-email',
    address: 'Pendek',
    city: 'J',
    postalCode: '123',
    note: '',
  });
  assert.ok(invalid.fullName);
  assert.ok(invalid.whatsapp);
  assert.ok(invalid.email);
  assert.ok(invalid.address);
  assert.ok(invalid.city);
  assert.ok(invalid.postalCode);

  const valid = validateCheckoutCustomer({
    fullName: 'Raka Pratama',
    whatsapp: '081234567890',
    email: 'raka@example.com',
    address: 'Jl. Melati No. 14 RT 02 RW 05',
    city: 'Bandung',
    postalCode: '40115',
    note: 'Tolong bungkus rapi',
  });
  assert.deepEqual(valid, {});
});

test('generateOrderId and buildOrderSummaryText format cleanly', () => {
  const id = generateOrderId(new Date('2026-12-30T10:00:00Z'), '4829');
  assert.equal(id, 'Z014-261230-4829');

  const summary = buildOrderSummaryText({
    id,
    createdAt: '2026-12-30T10:00:00Z',
    expiresAt: '2026-12-30T10:15:00Z',
    items: [
      {
        productId: 'chmb-puff-hoodie',
        name: 'CHMB Puff Logo Hoodie',
        brand: 'Chambre de la Vain',
        size: 'L',
        quantity: 1,
        unitPrice: 485000,
        image: '/assets/products/chmb-hoodie-front.jpg',
      },
    ],
    customer: {
      fullName: 'Raka Pratama',
      whatsapp: '081234567890',
      email: '',
      address: 'Jl. Melati No. 14',
      city: 'Bandung',
      postalCode: '40115',
      note: '',
    },
    shipping: SHIPPING_OPTIONS[0],
    paymentMethod: 'qris',
    voucherCode: 'ZERO14',
    subtotal: 485000,
    discount: 48500,
    total: 454500,
    status: 'menunggu_pembayaran',
  });

  assert.ok(summary.includes('Z014-261230-4829'));
  assert.ok(summary.includes('ID1026591050830'));
  assert.ok(summary.includes('Rp454.500'));
});

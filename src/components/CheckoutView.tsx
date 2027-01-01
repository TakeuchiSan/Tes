import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Copy,
  CreditCard,
  ExternalLink,
  QrCode,
  ShieldCheck,
  Truck,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { SHIPPING_OPTIONS, STORE_PROFILE } from '../data/products';
import type {
  CartItem,
  CustomerInfo,
  OrderRecord,
  PaymentMethodId,
  Product,
} from '../types/store';
import {
  buildOrderSummaryText,
  calculateCartTotals,
  formatRupiah,
  generateOrderId,
  validateCheckoutCustomer,
} from '../utils/storeLogic';

interface CheckoutViewProps {
  items: CartItem[];
  products: Product[];
  voucherCode: string | null;
  onApplyVoucher: (code: string | null) => void;
  onBackToCatalog: () => void;
  onCreateOrder: (order: OrderRecord) => void;
  onConfirmPayment: (orderId: string) => void;
  onViewOrderTracking: (orderId: string) => void;
}

const INITIAL_CUSTOMER: CustomerInfo = {
  fullName: '',
  whatsapp: '',
  email: '',
  address: '',
  city: '',
  postalCode: '',
  note: '',
};

const PAYMENT_OPTIONS: Array<{
  id: PaymentMethodId;
  title: string;
  subtitle: string;
  badge: string;
  available: boolean;
}> = [
  {
    id: 'qris',
    title: 'QRIS Resmi 014zone',
    subtitle: 'Scan dari semua e-wallet & m-banking (GoPay, OVO, DANA, BCA, BRI, dll). Verifikasi manual.',
    badge: 'Aktif',
    available: true,
  },
  {
    id: 'shopee_req',
    title: 'Shopee by Request',
    subtitle: 'Kami buatkan etalase khusus sesuai total pesanan di toko Shopee resmi ZEROONEFOUR.',
    badge: 'Aktif',
    available: true,
  },
  {
    id: 'bank_transfer',
    title: 'Transfer Bank Manual',
    subtitle: 'Nomor rekening akan dikirim melalui konfirmasi WhatsApp / DM @014zone setelah order dibuat.',
    badge: 'Manual',
    available: true,
  },
  {
    id: 'gateway_soon',
    title: 'Payment Gateway Otomatis',
    subtitle: 'Virtual Account, E-Wallet instan, dan verifikasi otomatis sedang menunggu integrasi pembaruan.',
    badge: 'Segera Hadir',
    available: false,
  },
];

export function CheckoutView({
  items,
  products,
  voucherCode,
  onApplyVoucher,
  onBackToCatalog,
  onCreateOrder,
  onConfirmPayment,
  onViewOrderTracking,
}: CheckoutViewProps) {
  const [customer, setCustomer] = useState<CustomerInfo>(INITIAL_CUSTOMER);
  const [errors, setErrors] = useState<Partial<Record<keyof CustomerInfo, string>>>({});
  const [selectedShippingId, setSelectedShippingId] = useState(SHIPPING_OPTIONS[0].id);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethodId>('qris');
  const [voucherInput, setVoucherInput] = useState(voucherCode ?? '');
  const [completedOrder, setCompletedOrder] = useState<OrderRecord | null>(null);
  const [copiedSummary, setCopiedSummary] = useState(false);
  const [copiedNmid, setCopiedNmid] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(900);

  const shipping = SHIPPING_OPTIONS.find((s) => s.id === selectedShippingId) ?? SHIPPING_OPTIONS[0];
  const totals = calculateCartTotals(items, products, shipping, voucherCode);

  useEffect(() => {
    if (!completedOrder || completedOrder.status !== 'menunggu_pembayaran') return;
    const timer = window.setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(timer);
  }, [completedOrder]);

  const formatTimer = (secs: number) => {
    const m = Math.floor(secs / 60)
      .toString()
      .padStart(2, '0');
    const s = (secs % 60).toString().padStart(2, '0');
    return `${m}:${s}`;
  };

  const handleFieldChange = (field: keyof CustomerInfo, value: string) => {
    setCustomer((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) {
      setErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutCustomer(customer);
    if (Object.keys(validation).length > 0) {
      setErrors(validation);
      return;
    }

    const now = new Date();
    const expires = new Date(now.getTime() + 15 * 60 * 1000);
    const orderItems = items
      .map((item) => {
        const product = products.find((p) => p.id === item.productId);
        if (!product) return null;
        return {
          productId: product.id,
          name: product.name,
          brand: product.brand,
          size: item.size,
          quantity: item.quantity,
          unitPrice: product.price,
          image: product.images[0],
        };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const newOrder: OrderRecord = {
      id: generateOrderId(now),
      createdAt: now.toISOString(),
      expiresAt: expires.toISOString(),
      items: orderItems,
      customer: { ...customer },
      shipping,
      paymentMethod,
      voucherCode: totals.appliedVoucher?.code ?? null,
      subtotal: totals.subtotal,
      discount: totals.discount,
      total: totals.total,
      status: 'menunggu_pembayaran',
    };

    onCreateOrder(newOrder);
    setCompletedOrder(newOrder);
    setSecondsLeft(900);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Confirmation screen
  if (completedOrder) {
    const summaryText = buildOrderSummaryText(completedOrder);
    const isConfirmed = completedOrder.status !== 'menunggu_pembayaran';

    return (
      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 animate-fade-in-up">
        <div className="bg-white border border-zinc-200 p-6 sm:p-10">
          <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4 pb-6 border-b border-zinc-200">
            <div>
              <div className="inline-flex items-center gap-2 text-emerald-700 text-xs font-medium">
                <CheckCircle2 className="w-4 h-4" />
                <span>{isConfirmed ? 'Konfirmasi Pembayaran Terkirim' : 'Pesanan Berhasil Dibuat'}</span>
              </div>
              <h1 className="mt-2 font-display font-bold text-2xl sm:text-3xl text-[#111113]">
                Order {completedOrder.id}
              </h1>
              <p className="mt-1 text-sm text-zinc-600">
                Terima kasih, {completedOrder.customer.fullName}. Detail pesananmu sudah tersimpan di menu Cek Pesanan.
              </p>
            </div>
            {!isConfirmed && (
              <div className="bg-zinc-100 px-4 py-2.5 text-left sm:text-right shrink-0">
                <p className="text-[11px] text-zinc-500 flex items-center sm:justify-end gap-1">
                  <Clock className="w-3.5 h-3.5" />
                  <span>Batas bayar</span>
                </p>
                <p className="font-mono font-semibold text-lg text-[#111113] tabular-nums">
                  {formatTimer(secondsLeft)}
                </p>
              </div>
            )}
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            {/* Payment Instructions */}
            <div className="md:col-span-6 space-y-4">
              {completedOrder.paymentMethod === 'qris' && (
                <div className="border border-zinc-200 bg-[#FAFAFA] p-5 text-center">
                  <p className="text-xs font-semibold text-[#111113] mb-3">
                    Scan QRIS Resmi {STORE_PROFILE.qrisMerchant}
                  </p>
                  <div className="bg-white border border-zinc-200 p-3 inline-block">
                    <img
                      src={STORE_PROFILE.qrisImage}
                      alt="QRIS resmi 014zone NMID ID1026591050830"
                      referrerPolicy="no-referrer"
                      className="w-56 h-auto mx-auto object-contain"
                    />
                  </div>
                  <div className="mt-4 flex items-center justify-center gap-2 text-xs text-zinc-600">
                    <span className="font-mono">NMID: {STORE_PROFILE.qrisNmid}</span>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(STORE_PROFILE.qrisNmid).catch(() => {});
                        setCopiedNmid(true);
                        setTimeout(() => setCopiedNmid(false), 1800);
                      }}
                      className="text-[#111113] underline underline-offset-2 inline-flex items-center gap-1"
                    >
                      {copiedNmid ? <Check className="w-3 h-3" /> : <Copy className="w-3 h-3" />}
                      <span>{copiedNmid ? 'Disalin' : 'Salin'}</span>
                    </button>
                  </div>
                  <p className="mt-2 text-[11px] text-zinc-500">
                    Pastikan nominal transfer sesuai total tagihan di sebelah kanan.
                  </p>
                </div>
              )}

              {completedOrder.paymentMethod === 'shopee_req' && (
                <div className="border border-zinc-200 bg-[#FAFAFA] p-6 space-y-3">
                  <p className="font-display font-semibold text-base text-[#111113]">
                    Langkah Shopee by Request
                  </p>
                  <ol className="text-xs text-zinc-600 space-y-2 list-decimal pl-4 leading-relaxed">
                    <li>Salin ringkasan pesanan di bawah ini.</li>
                    <li>Kirim ke DM Instagram {STORE_PROFILE.handle} agar kami siapkan etalase khusus.</li>
                    <li>Lanjutkan pembayaran langsung di toko Shopee resmi kami.</li>
                  </ol>
                  <a
                    href={STORE_PROFILE.shopeeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 h-10 px-4 bg-[#111113] text-white text-xs font-medium rounded-sm inline-flex items-center gap-2 hover:bg-zinc-800"
                  >
                    <span>Buka Shopee {STORE_PROFILE.shortName}</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              )}

              {completedOrder.paymentMethod === 'bank_transfer' && (
                <div className="border border-zinc-200 bg-[#FAFAFA] p-6 space-y-3">
                  <p className="font-display font-semibold text-base text-[#111113]">
                    Transfer Bank Manual
                  </p>
                  <p className="text-xs text-zinc-600 leading-relaxed">
                    Nomor rekening resmi (BCA / SeaBank / BRI) dapat disesuaikan pada pembaruan
                    payment gateway berikutnya. Sementara itu, salin format order di bawah lalu kirim
                    ke DM {STORE_PROFILE.handle} untuk menerima nomor rekening tujuan.
                  </p>
                </div>
              )}

              <div className="flex flex-col sm:flex-row gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    navigator.clipboard?.writeText(summaryText).catch(() => {});
                    setCopiedSummary(true);
                    setTimeout(() => setCopiedSummary(false), 2000);
                  }}
                  className="flex-1 h-10 px-4 border border-[#111113] text-[#111113] text-xs font-semibold rounded-sm hover:bg-zinc-100 inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {copiedSummary ? <Check className="w-4 h-4 text-emerald-700" /> : <Copy className="w-4 h-4" />}
                  <span>{copiedSummary ? 'Format Disalin' : 'Salin Format Order'}</span>
                </button>

                {!isConfirmed && (
                  <button
                    type="button"
                    onClick={() => {
                      onConfirmPayment(completedOrder.id);
                      setCompletedOrder((prev) =>
                        prev ? { ...prev, status: 'menunggu_verifikasi' } : prev,
                      );
                    }}
                    className="flex-1 h-10 px-4 bg-[#111113] text-white text-xs font-semibold rounded-sm hover:bg-zinc-800 whitespace-nowrap"
                  >
                    Saya Sudah Bayar
                  </button>
                )}
              </div>
            </div>

            {/* Order Recap */}
            <div className="md:col-span-6 space-y-5">
              <div>
                <h2 className="font-display font-semibold text-sm text-[#111113] pb-2 border-b border-zinc-200">
                  Ringkasan Item
                </h2>
                <div className="divide-y divide-zinc-100 mt-2">
                  {completedOrder.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="py-3 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-12 h-12 object-contain bg-zinc-50 border border-zinc-100 p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-[#111113] truncate">{item.name}</p>
                          <p className="text-zinc-500">
                            Size {item.size} · x{item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono text-[#111113] tabular-nums shrink-0">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="border-t border-zinc-200 pt-4 space-y-1.5 text-xs">
                <div className="flex justify-between text-zinc-600">
                  <span>Subtotal</span>
                  <span className="font-mono tabular-nums">{formatRupiah(completedOrder.subtotal)}</span>
                </div>
                {completedOrder.discount > 0 && (
                  <div className="flex justify-between text-emerald-700">
                    <span>Diskon ({completedOrder.voucherCode})</span>
                    <span className="font-mono tabular-nums">
                      -{formatRupiah(completedOrder.discount)}
                    </span>
                  </div>
                )}
                <div className="flex justify-between text-zinc-600">
                  <span>Ongkir ({completedOrder.shipping.name})</span>
                  <span className="font-mono tabular-nums">
                    {completedOrder.total - (completedOrder.subtotal - completedOrder.discount) === 0
                      ? 'Gratis'
                      : formatRupiah(
                          completedOrder.total - (completedOrder.subtotal - completedOrder.discount),
                        )}
                  </span>
                </div>
                <div className="flex justify-between text-base font-bold text-[#111113] pt-2 border-t border-zinc-200">
                  <span>Total Bayar</span>
                  <span className="font-mono tabular-nums">{formatRupiah(completedOrder.total)}</span>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => onViewOrderTracking(completedOrder.id)}
                  className="h-10 px-5 bg-[#111113] text-white text-xs font-semibold rounded-sm hover:bg-zinc-800"
                >
                  Lihat di Cek Pesanan
                </button>
                <button
                  type="button"
                  onClick={onBackToCatalog}
                  className="h-10 px-4 text-xs font-medium text-zinc-600 hover:text-[#111113] underline underline-offset-4"
                >
                  Kembali Belanja
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  // Empty cart fallback
  if (items.length === 0) {
    return (
      <section className="max-w-3xl mx-auto px-4 sm:px-6 py-16 text-center">
        <h1 className="font-display font-bold text-2xl text-[#111113]">
          Tidak ada item untuk checkout
        </h1>
        <p className="mt-2 text-sm text-zinc-600">
          Tambahkan produk dari katalog ZEROONEFOUR terlebih dahulu.
        </p>
        <button
          type="button"
          onClick={onBackToCatalog}
          className="mt-6 h-11 px-6 bg-[#111113] text-white text-sm font-semibold rounded-sm hover:bg-zinc-800"
        >
          Lihat Katalog
        </button>
      </section>
    );
  }

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
      <button
        type="button"
        onClick={onBackToCatalog}
        className="inline-flex items-center gap-2 text-xs font-medium text-zinc-600 hover:text-[#111113] mb-6"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali ke katalog</span>
      </button>

      <h1 className="font-display font-bold text-2xl sm:text-3xl text-[#111113] mb-8">
        Checkout &amp; Pembayaran
      </h1>

      <form onSubmit={handleSubmit} noValidate className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left Form Steps */}
        <div className="lg:col-span-7 space-y-8">
          {/* Step 1: Alamat Pengiriman */}
          <div className="bg-white border border-zinc-200 p-6 sm:p-7 space-y-5">
            <h2 className="font-display font-bold text-base text-[#111113] pb-3 border-b border-zinc-100">
              01. Data Penerima &amp; Alamat
            </h2>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="fullName" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Nama Lengkap *
                </label>
                <input
                  id="fullName"
                  type="text"
                  value={customer.fullName}
                  onChange={(e) => handleFieldChange('fullName', e.target.value)}
                  placeholder="Contoh: Raka Pratama"
                  className={`w-full h-10 px-3 text-sm bg-white border rounded-sm focus:outline-none ${
                    errors.fullName ? 'border-red-500' : 'border-zinc-300 focus:border-[#111113]'
                  }`}
                />
                {errors.fullName && <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>}
              </div>

              <div>
                <label htmlFor="whatsapp" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Nomor WhatsApp *
                </label>
                <input
                  id="whatsapp"
                  type="tel"
                  value={customer.whatsapp}
                  onChange={(e) => handleFieldChange('whatsapp', e.target.value)}
                  placeholder="081234567890"
                  className={`w-full h-10 px-3 text-sm bg-white border rounded-sm focus:outline-none ${
                    errors.whatsapp ? 'border-red-500' : 'border-zinc-300 focus:border-[#111113]'
                  }`}
                />
                {errors.whatsapp && <p className="mt-1 text-xs text-red-600">{errors.whatsapp}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="email" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Email (Opsional)
              </label>
              <input
                id="email"
                type="email"
                value={customer.email}
                onChange={(e) => handleFieldChange('email', e.target.value)}
                placeholder="nama@email.com"
                className={`w-full h-10 px-3 text-sm bg-white border rounded-sm focus:outline-none ${
                  errors.email ? 'border-red-500' : 'border-zinc-300 focus:border-[#111113]'
                }`}
              />
              {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
            </div>

            <div>
              <label htmlFor="address" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Alamat Lengkap *
              </label>
              <textarea
                id="address"
                rows={3}
                value={customer.address}
                onChange={(e) => handleFieldChange('address', e.target.value)}
                placeholder="Nama jalan, nomor rumah, RT/RW, kelurahan, patokan"
                className={`w-full p-3 text-sm bg-white border rounded-sm focus:outline-none ${
                  errors.address ? 'border-red-500' : 'border-zinc-300 focus:border-[#111113]'
                }`}
              />
              {errors.address && <p className="mt-1 text-xs text-red-600">{errors.address}</p>}
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="city" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Kota / Kecamatan *
                </label>
                <input
                  id="city"
                  type="text"
                  value={customer.city}
                  onChange={(e) => handleFieldChange('city', e.target.value)}
                  placeholder="Contoh: Bandung, Coblong"
                  className={`w-full h-10 px-3 text-sm bg-white border rounded-sm focus:outline-none ${
                    errors.city ? 'border-red-500' : 'border-zinc-300 focus:border-[#111113]'
                  }`}
                />
                {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
              </div>

              <div>
                <label htmlFor="postalCode" className="block text-xs font-medium text-zinc-700 mb-1.5">
                  Kode Pos *
                </label>
                <input
                  id="postalCode"
                  type="text"
                  inputMode="numeric"
                  maxLength={5}
                  value={customer.postalCode}
                  onChange={(e) => handleFieldChange('postalCode', e.target.value)}
                  placeholder="40115"
                  className={`w-full h-10 px-3 text-sm font-mono bg-white border rounded-sm focus:outline-none ${
                    errors.postalCode ? 'border-red-500' : 'border-zinc-300 focus:border-[#111113]'
                  }`}
                />
                {errors.postalCode && <p className="mt-1 text-xs text-red-600">{errors.postalCode}</p>}
              </div>
            </div>

            <div>
              <label htmlFor="note" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Catatan untuk Toko (Opsional)
              </label>
              <input
                id="note"
                type="text"
                value={customer.note}
                onChange={(e) => handleFieldChange('note', e.target.value)}
                placeholder="Misal: kirim sore, bungkus double layer"
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
              />
            </div>
          </div>

          {/* Step 2: Kurir */}
          <div className="bg-white border border-zinc-200 p-6 sm:p-7 space-y-4">
            <h2 className="font-display font-bold text-base text-[#111113] pb-3 border-b border-zinc-100 flex items-center gap-2">
              <Truck className="w-4 h-4" />
              <span>02. Kurir Pengiriman</span>
            </h2>
            <div className="space-y-2.5">
              {SHIPPING_OPTIONS.map((opt) => {
                const active = opt.id === selectedShippingId;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-center justify-between p-4 border rounded-sm cursor-pointer transition-colors ${
                      active
                        ? 'border-[#111113] bg-zinc-50'
                        : 'border-zinc-200 hover:border-zinc-400'
                    }`}
                  >
                    <div className="flex items-center gap-3">
                      <input
                        type="radio"
                        name="shipping"
                        checked={active}
                        onChange={() => setSelectedShippingId(opt.id)}
                        className="accent-[#111113]"
                      />
                      <div>
                        <p className="text-sm font-medium text-[#111113]">{opt.name}</p>
                        <p className="text-xs text-zinc-500">Estimasi {opt.eta}</p>
                      </div>
                    </div>
                    <span className="font-mono text-sm font-medium text-[#111113] tabular-nums">
                      {totals.freeShippingUnlocked ? 'Gratis' : formatRupiah(opt.cost)}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>

          {/* Step 3: Pembayaran */}
          <div className="bg-white border border-zinc-200 p-6 sm:p-7 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-zinc-100">
              <h2 className="font-display font-bold text-base text-[#111113] flex items-center gap-2">
                <CreditCard className="w-4 h-4" />
                <span>03. Metode Pembayaran</span>
              </h2>
              <span className="text-[11px] text-zinc-500">
                Payment gateway otomatis segera menyusul
              </span>
            </div>

            <div className="space-y-2.5">
              {PAYMENT_OPTIONS.map((opt) => {
                const active = paymentMethod === opt.id;
                return (
                  <label
                    key={opt.id}
                    className={`flex items-start justify-between gap-4 p-4 border rounded-sm transition-colors ${
                      !opt.available
                        ? 'border-zinc-200 bg-zinc-50/70 opacity-70 cursor-not-allowed'
                        : active
                        ? 'border-[#111113] bg-zinc-50 cursor-pointer'
                        : 'border-zinc-200 hover:border-zinc-400 cursor-pointer'
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <input
                        type="radio"
                        name="payment"
                        disabled={!opt.available}
                        checked={active}
                        onChange={() => setPaymentMethod(opt.id)}
                        className="mt-1 accent-[#111113]"
                      />
                      <div>
                        <p className="text-sm font-semibold text-[#111113] flex items-center gap-2 flex-wrap">
                          <span>{opt.title}</span>
                          {opt.id === 'qris' && <QrCode className="w-3.5 h-3.5 text-zinc-600" />}
                        </p>
                        <p className="text-xs text-zinc-500 mt-1 leading-relaxed">
                          {opt.subtitle}
                        </p>
                      </div>
                    </div>
                    <span className="text-[11px] font-medium text-zinc-600 whitespace-nowrap shrink-0">
                      {opt.badge}
                    </span>
                  </label>
                );
              })}
            </div>
          </div>
        </div>

        {/* Right Sticky Order Summary */}
        <aside className="lg:col-span-5 lg:sticky lg:top-24 bg-white border border-zinc-200 p-6 sm:p-7 space-y-5">
          <h2 className="font-display font-bold text-base text-[#111113] pb-3 border-b border-zinc-100">
            Ringkasan Pesanan
          </h2>

          <div className="divide-y divide-zinc-100 max-h-72 overflow-y-auto pr-1">
            {items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="py-3 flex items-center gap-3.5 text-xs"
                >
                  <img
                    src={product.images[0]}
                    alt={product.name}
                    referrerPolicy="no-referrer"
                    className="w-14 h-14 object-contain bg-zinc-50 border border-zinc-100 p-1 shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <p className="font-medium text-[#111113] truncate">{product.name}</p>
                    <p className="text-zinc-500">
                      {product.brand} · Size {item.size} · x{item.quantity}
                    </p>
                  </div>
                  <span className="font-mono font-medium text-[#111113] tabular-nums shrink-0">
                    {formatRupiah(product.price * item.quantity)}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="flex gap-2 pt-2 border-t border-zinc-100">
            <input
              type="text"
              value={voucherInput}
              onChange={(e) => setVoucherInput(e.target.value)}
              placeholder="Kode voucher (ZERO14)"
              aria-label="Masukkan kode voucher"
              className="flex-1 h-9 px-3 border border-zinc-300 text-xs font-mono uppercase rounded-sm focus:outline-none focus:border-[#111113]"
            />
            <button
              type="button"
              onClick={() => onApplyVoucher(voucherInput.trim().toUpperCase() || null)}
              className="h-9 px-4 border border-[#111113] text-xs font-medium text-[#111113] hover:bg-zinc-100 rounded-sm whitespace-nowrap"
            >
              Terapkan
            </button>
          </div>
          {totals.voucherError && (
            <p className="text-xs text-red-600 -mt-3">{totals.voucherError}</p>
          )}

          <div className="space-y-2 text-xs pt-2 border-t border-zinc-100">
            <div className="flex justify-between text-zinc-600">
              <span>Subtotal</span>
              <span className="font-mono tabular-nums">{formatRupiah(totals.subtotal)}</span>
            </div>
            {totals.discount > 0 && (
              <div className="flex justify-between text-emerald-700">
                <span>Diskon ({totals.appliedVoucher?.code})</span>
                <span className="font-mono tabular-nums">-{formatRupiah(totals.discount)}</span>
              </div>
            )}
            <div className="flex justify-between text-zinc-600">
              <span>Ongkir ({shipping.name})</span>
              <span className="font-mono tabular-nums">
                {totals.shippingCost === 0 ? 'Gratis' : formatRupiah(totals.shippingCost)}
              </span>
            </div>
            <div className="flex justify-between text-base font-bold text-[#111113] pt-3 border-t border-zinc-200">
              <span>Total Bayar</span>
              <span className="font-mono tabular-nums">{formatRupiah(totals.total)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="w-full h-12 bg-[#111113] text-white hover:bg-zinc-800 transition-colors text-sm font-semibold rounded-sm"
          >
            Buat Pesanan Sekarang
          </button>

          <p className="text-[11px] text-zinc-500 flex items-center justify-center gap-1.5 text-center">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span>Stok otomatis dikunci saat pesanan dibuat.</span>
          </p>
        </aside>
      </form>
    </section>
  );
}

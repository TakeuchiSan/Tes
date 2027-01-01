import { Check, Copy, Package, Search } from 'lucide-react';
import { useState } from 'react';
import { STORE_PROFILE } from '../data/products';
import type { OrderRecord, OrderStatus } from '../types/store';
import { buildOrderSummaryText, formatRupiah, getStatusLabel } from '../utils/storeLogic';

interface OrderTrackingViewProps {
  orders: OrderRecord[];
  initialSearchId?: string;
  onConfirmPayment: (orderId: string) => void;
  onGoToCatalog: () => void;
}

const STEPS: Array<{ status: OrderStatus; label: string }> = [
  { status: 'menunggu_pembayaran', label: 'Menunggu Bayar' },
  { status: 'menunggu_verifikasi', label: 'Verifikasi' },
  { status: 'dikemas', label: 'Dikemas' },
  { status: 'dikirim', label: 'Dikirim' },
];

export function OrderTrackingView({
  orders,
  initialSearchId = '',
  onConfirmPayment,
  onGoToCatalog,
}: OrderTrackingViewProps) {
  const [query, setQuery] = useState(initialSearchId);
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [expandedQrisId, setExpandedQrisId] = useState<string | null>(null);

  const visibleOrders = orders.filter((o) =>
    query.trim().length === 0
      ? true
      : o.id.toLowerCase().includes(query.trim().toLowerCase()) ||
        o.customer.fullName.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const handleCopy = (order: OrderRecord) => {
    navigator.clipboard?.writeText(buildOrderSummaryText(order)).catch(() => {});
    setCopiedId(order.id);
    setTimeout(() => setCopiedId(null), 1800);
  };

  return (
    <section className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-8">
      <div className="pb-6 border-b border-zinc-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="text-xs text-zinc-500">Riwayat &amp; Status Pesanan</p>
          <h1 className="mt-2 font-display font-bold text-3xl text-[#111113]">
            Cek Pesanan
          </h1>
        </div>
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari kode order Z014-..."
            aria-label="Cari pesanan berdasarkan kode atau nama"
            className="w-full h-10 pl-9 pr-3 text-sm bg-white border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
          />
        </div>
      </div>

      {visibleOrders.length === 0 ? (
        <div className="bg-white border border-zinc-200 p-12 text-center">
          <Package className="w-10 h-10 text-zinc-300 mx-auto mb-3" />
          <h2 className="font-display font-semibold text-lg text-[#111113]">
            {orders.length === 0
              ? 'Belum ada pesanan tersimpan'
              : 'Kode pesanan tidak ditemukan'}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-500 max-w-md mx-auto">
            {orders.length === 0
              ? 'Setelah melakukan checkout, kode pesanan dan status pembayaranmu akan otomatis muncul di sini.'
              : 'Periksa kembali kode Z014-... yang dicari atau kosongkan kolom pencarian.'}
          </p>
          <button
            type="button"
            onClick={orders.length === 0 ? onGoToCatalog : () => setQuery('')}
            className="mt-5 h-10 px-5 bg-[#111113] text-white text-xs font-semibold rounded-sm hover:bg-zinc-800"
          >
            {orders.length === 0 ? 'Jelajahi Katalog' : 'Tampilkan Semua'}
          </button>
        </div>
      ) : (
        <div className="space-y-6">
          {visibleOrders.map((order) => {
            const currentStepIdx = STEPS.findIndex((s) => s.status === order.status);
            const showQris = expandedQrisId === order.id;

            return (
              <article key={order.id} className="bg-white border border-zinc-200 p-6 space-y-5">
                <div className="flex flex-wrap items-start justify-between gap-4 pb-4 border-b border-zinc-100">
                  <div>
                    <p className="font-mono text-sm font-semibold text-[#111113]">{order.id}</p>
                    <p className="text-xs text-zinc-500 mt-0.5">
                      {new Date(order.createdAt).toLocaleString('id-ID', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}{' '}
                      · {order.customer.fullName} · {order.shipping.name}
                    </p>
                  </div>
                  <div className="text-left sm:text-right">
                    <p className="text-xs font-semibold text-[#111113]">
                      {getStatusLabel(order.status)}
                    </p>
                    <p className="font-mono text-base font-bold text-[#111113] tabular-nums mt-0.5">
                      {formatRupiah(order.total)}
                    </p>
                  </div>
                </div>

                {/* Progress Stepper */}
                <div className="grid grid-cols-4 gap-2">
                  {STEPS.map((step, idx) => {
                    const done = idx <= currentStepIdx;
                    return (
                      <div key={step.status} className="space-y-1.5">
                        <div
                          className={`h-1 w-full ${done ? 'bg-[#111113]' : 'bg-zinc-200'}`}
                        />
                        <p
                          className={`text-[11px] truncate ${
                            done ? 'font-medium text-[#111113]' : 'text-zinc-400'
                          }`}
                        >
                          {step.label}
                        </p>
                      </div>
                    );
                  })}
                </div>

                {/* Items */}
                <div className="divide-y divide-zinc-100">
                  {order.items.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="py-2.5 flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-11 h-11 object-contain bg-zinc-50 border border-zinc-100 p-1 shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="font-medium text-[#111113] truncate">{item.name}</p>
                          <p className="text-zinc-500">
                            Size {item.size} · x{item.quantity}
                          </p>
                        </div>
                      </div>
                      <span className="font-mono tabular-nums text-[#111113] shrink-0">
                        {formatRupiah(item.unitPrice * item.quantity)}
                      </span>
                    </div>
                  ))}
                </div>

                {showQris && order.paymentMethod === 'qris' && (
                  <div className="bg-[#FAFAFA] border border-zinc-200 p-4 flex flex-col sm:flex-row items-center gap-4">
                    <img
                      src={STORE_PROFILE.qrisImage}
                      alt="QRIS resmi 014zone"
                      className="w-36 h-auto bg-white border border-zinc-200 p-1.5"
                    />
                    <div className="text-xs text-zinc-600 space-y-1">
                      <p className="font-semibold text-[#111113]">
                        QRIS Merchant: {STORE_PROFILE.qrisMerchant}
                      </p>
                      <p className="font-mono">NMID: {STORE_PROFILE.qrisNmid}</p>
                      <p>Nominal transfer: {formatRupiah(order.total)}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="pt-3 border-t border-zinc-100 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => handleCopy(order)}
                    className="h-9 px-3.5 border border-zinc-300 text-xs font-medium text-[#111113] hover:border-[#111113] rounded-sm inline-flex items-center gap-1.5"
                  >
                    {copiedId === order.id ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-700" />
                        <span>Disalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Salin Format Order</span>
                      </>
                    )}
                  </button>

                  {order.paymentMethod === 'qris' && order.status === 'menunggu_pembayaran' && (
                    <button
                      type="button"
                      onClick={() => setExpandedQrisId(showQris ? null : order.id)}
                      className="h-9 px-3.5 border border-zinc-300 text-xs font-medium text-[#111113] hover:border-[#111113] rounded-sm"
                    >
                      {showQris ? 'Tutup QRIS' : 'Tampilkan QRIS'}
                    </button>
                  )}

                  {order.status === 'menunggu_pembayaran' && (
                    <button
                      type="button"
                      onClick={() => onConfirmPayment(order.id)}
                      className="h-9 px-4 bg-[#111113] text-white text-xs font-semibold rounded-sm hover:bg-zinc-800"
                    >
                      Konfirmasi Sudah Bayar
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </section>
  );
}

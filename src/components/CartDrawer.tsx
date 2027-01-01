import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useState } from 'react';
import { FREE_SHIPPING_THRESHOLD, SHIPPING_OPTIONS } from '../data/products';
import type { CartItem, Product, ProductSize } from '../types/store';
import { calculateCartTotals, formatRupiah } from '../utils/storeLogic';

interface CartDrawerProps {
  open: boolean;
  items: CartItem[];
  products: Product[];
  voucherCode: string | null;
  onClose: () => void;
  onUpdateQuantity: (productId: string, size: ProductSize, delta: number) => void;
  onRemoveItem: (productId: string, size: ProductSize) => void;
  onApplyVoucher: (code: string | null) => void;
  onCheckout: () => void;
}

export function CartDrawer({
  open,
  items,
  products,
  voucherCode,
  onClose,
  onUpdateQuantity,
  onRemoveItem,
  onApplyVoucher,
  onCheckout,
}: CartDrawerProps) {
  const [voucherInput, setVoucherInput] = useState(voucherCode ?? '');

  if (!open) return null;

  const totals = calculateCartTotals(items, products, SHIPPING_OPTIONS[0], voucherCode);
  const remainingForFreeShip = Math.max(0, FREE_SHIPPING_THRESHOLD - totals.subtotal);
  const progressPct = Math.min(100, Math.round((totals.subtotal / FREE_SHIPPING_THRESHOLD) * 100));

  const handleApply = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = voucherInput.trim().toUpperCase();
    onApplyVoucher(cleaned || null);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Tas belanja"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FAFAFA] h-full flex flex-col shadow-2xl animate-fade-in-up">
        {/* Header */}
        <div className="px-6 py-4 border-b border-zinc-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-4 h-4 text-[#111113]" />
            <h2 className="font-display font-bold text-lg text-[#111113]">
              Tas Belanja
            </h2>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              ({items.reduce((s, i) => s + i.quantity, 0)})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup tas belanja"
            className="w-9 h-9 flex items-center justify-center text-zinc-500 hover:text-[#111113] rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Free shipping indicator */}
        {items.length > 0 && (
          <div className="px-6 py-3 bg-white border-b border-zinc-200">
            <p className="text-xs text-zinc-600 tabular-nums">
              {totals.freeShippingUnlocked
                ? 'Selamat, kamu mendapatkan gratis ongkir regular.'
                : `Tambah ${formatRupiah(remainingForFreeShip)} lagi untuk gratis ongkir regular.`}
            </p>
            <div className="mt-2 h-1 bg-zinc-200 w-full overflow-hidden">
              <div
                className="h-full bg-[#111113] transition-transform duration-300 origin-left"
                style={{ transform: `scaleX(${progressPct / 100})` }}
              />
            </div>
          </div>
        )}

        {/* Item list */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
          {items.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <ShoppingBag className="w-10 h-10 text-zinc-300 mb-3" />
              <p className="font-display font-semibold text-base text-[#111113]">
                Tas belanjamu masih kosong
              </p>
              <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                Pilih hoodie, sweater, polo, atau longsleeve favoritmu dari katalog ZEROONEFOUR.
              </p>
              <button
                type="button"
                onClick={onClose}
                className="mt-5 h-10 px-5 bg-[#111113] text-white text-xs font-medium rounded-sm hover:bg-zinc-800 transition-colors"
              >
                Mulai Belanja
              </button>
            </div>
          ) : (
            items.map((item) => {
              const product = products.find((p) => p.id === item.productId);
              if (!product) return null;
              const maxStock = product.stock[item.size] || 1;
              return (
                <div
                  key={`${item.productId}-${item.size}`}
                  className="flex gap-4 bg-white border border-zinc-200 p-3.5"
                >
                  <div className="w-20 h-20 bg-zinc-50 border border-zinc-100 shrink-0 flex items-center justify-center">
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1.5"
                    />
                  </div>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] text-zinc-500 truncate">
                          {product.brand} · Size {item.size}
                        </p>
                        <h3 className="font-display font-semibold text-sm text-[#111113] truncate">
                          {product.name}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemoveItem(item.productId, item.size)}
                        aria-label={`Hapus ${product.name} ukuran ${item.size}`}
                        className="text-zinc-400 hover:text-red-600 p-1 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-zinc-200 rounded-sm">
                        <button
                          type="button"
                          onClick={() => onUpdateQuantity(item.productId, item.size, -1)}
                          aria-label={`Kurangi jumlah ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:bg-zinc-100"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="w-7 text-center font-mono text-xs tabular-nums">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          disabled={item.quantity >= maxStock}
                          onClick={() => onUpdateQuantity(item.productId, item.size, 1)}
                          aria-label={`Tambah jumlah ${product.name}`}
                          className="w-7 h-7 flex items-center justify-center text-zinc-600 hover:bg-zinc-100 disabled:text-zinc-300 disabled:cursor-not-allowed"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums">
                        {formatRupiah(product.price * item.quantity)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Footer Summary */}
        {items.length > 0 && (
          <div className="border-t border-zinc-200 bg-white px-6 py-5 space-y-4">
            <form onSubmit={handleApply} className="space-y-1.5">
              <div className="flex gap-2">
                <div className="relative flex-1">
                  <Tag
                    aria-hidden="true"
                    className="w-3.5 h-3.5 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2"
                  />
                  <input
                    type="text"
                    value={voucherInput}
                    onChange={(e) => setVoucherInput(e.target.value)}
                    placeholder="Kode voucher (ZERO14)"
                    aria-label="Kode voucher"
                    className="w-full h-9 pl-8 pr-3 border border-zinc-300 text-xs font-mono uppercase rounded-sm focus:outline-none focus:border-[#111113]"
                  />
                </div>
                <button
                  type="submit"
                  className="h-9 px-3.5 border border-[#111113] text-xs font-medium text-[#111113] hover:bg-zinc-100 rounded-sm whitespace-nowrap"
                >
                  Pakai
                </button>
              </div>
              {totals.voucherError && (
                <p className="text-[11px] text-red-600">{totals.voucherError}</p>
              )}
              {totals.appliedVoucher && (
                <div className="flex items-center justify-between text-[11px] text-emerald-700">
                  <span>Voucher {totals.appliedVoucher.code} aktif ({totals.appliedVoucher.label})</span>
                  <button
                    type="button"
                    onClick={() => {
                      setVoucherInput('');
                      onApplyVoucher(null);
                    }}
                    className="underline"
                  >
                    Hapus
                  </button>
                </div>
              )}
            </form>

            <div className="space-y-1.5 text-xs pt-2 border-t border-zinc-100">
              <div className="flex justify-between text-zinc-600">
                <span>Subtotal</span>
                <span className="font-mono tabular-nums">{formatRupiah(totals.subtotal)}</span>
              </div>
              {totals.discount > 0 && (
                <div className="flex justify-between text-emerald-700">
                  <span>Diskon Voucher</span>
                  <span className="font-mono tabular-nums">-{formatRupiah(totals.discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-zinc-600">
                <span>Estimasi Ongkir</span>
                <span className="font-mono tabular-nums">
                  {totals.shippingCost === 0 ? 'Gratis' : formatRupiah(totals.shippingCost)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#111113] pt-2 border-t border-zinc-200">
                <span>Total Sementara</span>
                <span className="font-mono tabular-nums">{formatRupiah(totals.total)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={onCheckout}
              className="w-full h-11 bg-[#111113] text-white hover:bg-zinc-800 transition-colors text-sm font-semibold rounded-sm flex items-center justify-center gap-2"
            >
              <span>Lanjut ke Checkout</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

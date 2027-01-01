import { Heart, ShoppingBag, Trash2, X } from 'lucide-react';
import type { Product, ProductSize } from '../types/store';
import { formatRupiah, getTotalStock } from '../utils/storeLogic';

interface WishlistDrawerProps {
  open: boolean;
  products: Product[];
  wishlistIds: string[];
  onClose: () => void;
  onRemove: (productId: string) => void;
  onMoveToCart: (product: Product, size: ProductSize) => void;
  onSelectProduct: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  products,
  wishlistIds,
  onClose,
  onRemove,
  onMoveToCart,
  onSelectProduct,
}: WishlistDrawerProps) {
  if (!open) return null;

  const savedProducts = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/45 backdrop-blur-[1px]"
      role="dialog"
      aria-modal="true"
      aria-label="Produk favorit"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-md bg-[#FAFAFA] h-full flex flex-col shadow-2xl animate-fade-in-up">
        <div className="px-6 py-4 border-b border-zinc-200 bg-white flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="w-4 h-4 text-[#111113]" />
            <h2 className="font-display font-bold text-lg text-[#111113]">Favorit</h2>
            <span className="font-mono text-xs text-zinc-500 tabular-nums">
              ({savedProducts.length})
            </span>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup daftar favorit"
            className="w-9 h-9 flex items-center justify-center text-zinc-500 hover:text-[#111113] rounded-sm"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          {savedProducts.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12">
              <Heart className="w-10 h-10 text-zinc-300 mb-3" />
              <p className="font-display font-semibold text-base text-[#111113]">
                Belum ada item favorit
              </p>
              <p className="text-xs text-zinc-500 mt-1 max-w-xs">
                Tekan ikon hati pada produk untuk menyimpannya di sini sebelum stok habis.
              </p>
            </div>
          ) : (
            savedProducts.map((product) => {
              const primarySize =
                product.sizes.find((s) => product.stock[s] > 0) ?? product.sizes[0];
              const soldOut = getTotalStock(product) === 0;
              return (
                <div
                  key={product.id}
                  className="bg-white border border-zinc-200 p-3.5 flex gap-3.5"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onSelectProduct(product);
                      onClose();
                    }}
                    className="w-20 h-20 bg-zinc-50 border border-zinc-100 shrink-0 flex items-center justify-center"
                  >
                    <img
                      src={product.images[0]}
                      alt={product.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-contain p-1.5"
                    />
                  </button>
                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div className="min-w-0">
                        <p className="text-[11px] text-zinc-500">{product.brand}</p>
                        <button
                          type="button"
                          onClick={() => {
                            onSelectProduct(product);
                            onClose();
                          }}
                          className="text-left font-display font-semibold text-sm text-[#111113] hover:underline truncate block w-full"
                        >
                          {product.name}
                        </button>
                      </div>
                      <button
                        type="button"
                        onClick={() => onRemove(product.id)}
                        aria-label={`Hapus ${product.name} dari favorit`}
                        className="text-zinc-400 hover:text-red-600 p-1 shrink-0"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-mono text-sm font-medium text-[#111113] tabular-nums">
                        {formatRupiah(product.price)}
                      </span>
                      <button
                        type="button"
                        disabled={soldOut}
                        onClick={() => {
                          onMoveToCart(product, primarySize);
                          onClose();
                        }}
                        className="h-8 px-3 bg-[#111113] text-white text-xs font-medium rounded-sm hover:bg-zinc-800 disabled:bg-zinc-300 inline-flex items-center gap-1.5 whitespace-nowrap"
                      >
                        <ShoppingBag className="w-3 h-3" />
                        <span>{soldOut ? 'Habis' : `Tambah ${primarySize}`}</span>
                      </button>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

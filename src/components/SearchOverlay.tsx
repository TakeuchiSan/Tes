import { Search, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { Product } from '../types/store';
import { filterAndSortProducts, formatRupiah } from '../utils/storeLogic';

interface SearchOverlayProps {
  open: boolean;
  products: Product[];
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
}

export function SearchOverlay({
  open,
  products,
  onClose,
  onSelectProduct,
}: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const matches = filterAndSortProducts(products, {
    search: query,
    category: 'Semua',
    size: 'Semua',
    brand: 'Semua',
    sort: 'terbaru',
  });

  const quickTerms = ['CHMB', 'Thanksinsomnia', 'Lucius', 'Polo', 'Keeps'];

  return (
    <div
      className="fixed inset-0 z-50 bg-black/50 backdrop-blur-[2px] flex items-start justify-center pt-16 sm:pt-24 px-4"
      role="dialog"
      aria-modal="true"
      aria-label="Pencarian produk"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-2xl bg-white shadow-2xl border border-zinc-200 animate-fade-in-up overflow-hidden">
        <div className="flex items-center gap-3 px-5 py-3.5 border-b border-zinc-200">
          <Search className="w-5 h-5 text-zinc-400 shrink-0" />
          <input
            ref={inputRef}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Cari hoodie, sweater, polo, atau brand..."
            aria-label="Ketik kata kunci pencarian"
            className="flex-1 text-sm sm:text-base text-[#111113] placeholder:text-zinc-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup pencarian"
            className="w-8 h-8 flex items-center justify-center text-zinc-500 hover:text-[#111113]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="px-5 py-3 bg-[#FAFAFA] border-b border-zinc-100 flex flex-wrap items-center gap-2 text-xs">
          <span className="text-zinc-500">Populer:</span>
          {quickTerms.map((term) => (
            <button
              key={term}
              type="button"
              onClick={() => setQuery(term)}
              className="px-2.5 py-1 bg-white border border-zinc-200 hover:border-[#111113] text-zinc-700 rounded-sm transition-colors"
            >
              {term}
            </button>
          ))}
        </div>

        <div className="max-h-[55vh] overflow-y-auto divide-y divide-zinc-100">
          {matches.length === 0 ? (
            <div className="p-10 text-center text-sm text-zinc-500">
              Tidak ditemukan produk untuk &ldquo;{query}&rdquo;.
            </div>
          ) : (
            matches.map((product) => (
              <button
                key={product.id}
                type="button"
                onClick={() => {
                  onSelectProduct(product);
                  onClose();
                }}
                className="w-full px-5 py-3.5 flex items-center gap-4 text-left hover:bg-zinc-50 transition-colors"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="w-14 h-14 object-contain bg-white border border-zinc-100 p-1 shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <p className="text-[11px] text-zinc-500">
                    {product.brand} · {product.category} · Size {product.sizes.join('/')}
                  </p>
                  <p className="font-display font-semibold text-sm text-[#111113] truncate">
                    {product.name}
                  </p>
                </div>
                <span className="font-mono text-sm font-medium text-[#111113] tabular-nums shrink-0">
                  {formatRupiah(product.price)}
                </span>
              </button>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

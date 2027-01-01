import { Heart, Plus } from 'lucide-react';
import { useState } from 'react';
import type { Product, ProductSize } from '../types/store';
import { formatRupiah, getTotalStock } from '../utils/storeLogic';

interface ProductCardProps {
  product: Product;
  isWishlisted: boolean;
  onSelect: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, size: ProductSize) => void;
}

export function ProductCard({
  product,
  isWishlisted,
  onSelect,
  onToggleWishlist,
  onQuickAdd,
}: ProductCardProps) {
  const [hovered, setHovered] = useState(false);
  const [imgError, setImgError] = useState(false);
  const hasBackImage = product.images.length > 1;
  const activeImage = hovered && hasBackImage ? product.images[1] : product.images[0];
  const totalStock = getTotalStock(product);
  const primarySize = product.sizes.find((s) => product.stock[s] > 0) ?? product.sizes[0];
  const isSoldOut = totalStock === 0;

  return (
    <article
      className="group flex flex-col bg-white border border-zinc-200/80 transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_32px_-16px_rgba(0,0,0,0.16)]"
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {/* Image area */}
      <div className="relative aspect-square bg-white overflow-hidden border-b border-zinc-100">
        <button
          type="button"
          onClick={() => onSelect(product)}
          aria-label={`Lihat detail ${product.name}`}
          className="w-full h-full block focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-zinc-900"
        >
          {!imgError ? (
            <img
              src={activeImage}
              alt={`${product.name} — ${product.brand}`}
              onError={() => setImgError(true)}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain p-5 transition-transform duration-300 ease-out group-hover:scale-[1.03]"
            />
          ) : (
            <div className="w-full h-full bg-zinc-100 flex flex-col items-center justify-center p-6 text-center">
              <span className="font-display font-semibold text-sm text-zinc-700">
                {product.brand}
              </span>
              <span className="text-xs text-zinc-500 mt-1">{product.name}</span>
            </div>
          )}
        </button>

        {/* Quiet single top-left status text (no pill spam) */}
        <span className="pointer-events-none absolute top-3.5 left-3.5 text-[11px] font-medium tracking-wide text-zinc-600">
          {isSoldOut ? 'Habis' : product.condition}
        </span>

        {/* Wishlist icon button */}
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Hapus ${product.name} dari favorit`
              : `Simpan ${product.name} ke favorit`
          }
          aria-pressed={isWishlisted}
          className={`absolute top-2.5 right-2.5 w-9 h-9 flex items-center justify-center rounded-sm transition-colors ${
            isWishlisted
              ? 'text-red-600 bg-white/95'
              : 'text-zinc-400 hover:text-[#111113] bg-white/80 hover:bg-white'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Subtle front/back indicator text */}
        {hasBackImage && (
          <span className="pointer-events-none absolute bottom-3 left-3.5 text-[11px] text-zinc-400 transition-opacity duration-200">
            {hovered ? 'Belakang' : 'Depan / Belakang'}
          </span>
        )}

        {/* Quick add button on bottom right */}
        {!isSoldOut && (
          <button
            type="button"
            onClick={() => onQuickAdd(product, primarySize)}
            aria-label={`Tambah cepat ${product.name} ukuran ${primarySize} ke tas`}
            className="absolute bottom-2.5 right-2.5 h-9 px-3 bg-[#111113] text-white text-xs font-medium flex items-center gap-1.5 rounded-sm opacity-100 md:opacity-0 md:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity duration-200 hover:bg-zinc-800 whitespace-nowrap"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Size {primarySize}</span>
          </button>
        )}
      </div>

      {/* Metadata zone — uniform vertical baseline */}
      <div className="p-4 sm:p-5 flex flex-col flex-1 justify-between gap-3">
        <div>
          <p className="text-xs text-zinc-500 flex items-center gap-1.5 truncate">
            <span>{product.brand}</span>
            <span aria-hidden="true">·</span>
            <span>{product.category}</span>
          </p>
          <button
            type="button"
            onClick={() => onSelect(product)}
            className="mt-1 text-left w-full focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-zinc-900"
          >
            <h3 className="font-display font-semibold text-[15px] sm:text-base text-[#111113] leading-snug group-hover:underline underline-offset-4">
              {product.name}
            </h3>
          </button>
        </div>

        <div className="pt-2 border-t border-zinc-100 flex items-baseline justify-between gap-2">
          <div className="flex items-baseline gap-2">
            <span className="font-mono font-medium text-sm sm:text-[15px] text-[#111113] tabular-nums">
              {formatRupiah(product.price)}
            </span>
            {product.originalPrice && (
              <span className="font-mono text-xs text-zinc-400 line-through tabular-nums">
                {formatRupiah(product.originalPrice)}
              </span>
            )}
          </div>
          <span className="text-xs text-zinc-500 whitespace-nowrap tabular-nums">
            Size {product.sizes.join('/')} · {isSoldOut ? 'Stok 0' : `Sisa ${totalStock}`}
          </span>
        </div>
      </div>
    </article>
  );
}

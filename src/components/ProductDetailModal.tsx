import { Check, ExternalLink, Heart, Share2, ShoppingBag, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { STORE_PROFILE } from '../data/products';
import type { Product, ProductSize } from '../types/store';
import { formatRupiah } from '../utils/storeLogic';

interface ProductDetailModalProps {
  product: Product | null;
  isWishlisted: boolean;
  onClose: () => void;
  onAddToCart: (product: Product, size: ProductSize) => void;
  onBuyNow: (product: Product, size: ProductSize) => void;
  onToggleWishlist: (productId: string) => void;
}

export function ProductDetailModal({
  product,
  isWishlisted,
  onClose,
  onAddToCart,
  onBuyNow,
  onToggleWishlist,
}: ProductDetailModalProps) {
  const [imageIdx, setImageIdx] = useState(0);
  const [selectedSize, setSelectedSize] = useState<ProductSize>('L');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!product) return;
    setImageIdx(0);
    const availableSize = product.sizes.find((s) => product.stock[s] > 0) ?? product.sizes[0];
    setSelectedSize(availableSize);
    setCopied(false);
  }, [product]);

  useEffect(() => {
    if (!product) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  const stockForSize = product.stock[selectedSize] ?? 0;
  const dims = product.measurements[selectedSize];

  const handleShare = () => {
    const text = `${product.name} (${product.brand}) — ${formatRupiah(product.price)} di ZEROONEFOUR (${STORE_PROFILE.handle})`;
    navigator.clipboard?.writeText(text).catch(() => {});
    setCopied(true);
    setTimeout(() => setCopied(false), 1800);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/55 backdrop-blur-[2px] p-0 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="pdp-title"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-[#FAFAFA] w-full max-w-4xl max-h-[92vh] overflow-y-auto shadow-2xl animate-fade-in-up grid grid-cols-1 md:grid-cols-12">
        {/* Left Gallery */}
        <div className="md:col-span-6 bg-white p-5 sm:p-8 flex flex-col justify-between border-b md:border-b-0 md:border-r border-zinc-200">
          <div className="flex items-center justify-between text-xs text-zinc-500">
            <span className="font-mono">{product.sku}</span>
            <span>{product.condition}</span>
          </div>

          <div className="my-4 aspect-square flex items-center justify-center bg-white">
            <img
              src={product.images[imageIdx] ?? product.images[0]}
              alt={`${product.name} — ${product.imageLabels[imageIdx] ?? 'Foto'}`}
              referrerPolicy="no-referrer"
              className="w-full h-full object-contain p-2"
            />
          </div>

          {/* Thumbnail / Angle Switcher */}
          <div className="flex items-center justify-center gap-2.5 pt-2">
            {product.images.map((img, idx) => {
              const active = idx === imageIdx;
              return (
                <button
                  key={img}
                  type="button"
                  onClick={() => setImageIdx(idx)}
                  aria-label={`Lihat ${product.imageLabels[idx] ?? `foto ${idx + 1}`}`}
                  className={`px-3 py-2 border flex items-center gap-2 text-xs transition-colors rounded-sm ${
                    active
                      ? 'border-[#111113] bg-[#111113] text-white'
                      : 'border-zinc-200 bg-white text-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    aria-hidden="true"
                    className="w-6 h-6 object-contain bg-white rounded-[1px]"
                  />
                  <span>{product.imageLabels[idx] ?? `Foto ${idx + 1}`}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Purchase Module */}
        <div className="md:col-span-6 p-6 sm:p-8 flex flex-col justify-between gap-6">
          <div>
            <div className="flex items-start justify-between gap-3">
              <div>
                <p className="text-xs text-zinc-500">
                  {product.brand} ({product.brandHandle}) · {product.category}
                </p>
                <h2
                  id="pdp-title"
                  className="mt-1.5 font-display font-bold text-2xl leading-tight text-[#111113]"
                >
                  {product.name}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Tutup detail produk"
                className="w-9 h-9 shrink-0 flex items-center justify-center text-zinc-500 hover:text-[#111113] hover:bg-zinc-200/70 rounded-sm transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="mt-4 flex items-baseline gap-2.5">
              <span className="font-mono font-semibold text-2xl text-[#111113] tabular-nums">
                {formatRupiah(product.price)}
              </span>
              {product.originalPrice && (
                <span className="font-mono text-sm text-zinc-400 line-through tabular-nums">
                  {formatRupiah(product.originalPrice)}
                </span>
              )}
            </div>

            <p className="mt-4 text-sm leading-relaxed text-zinc-600">{product.description}</p>

            {/* Size selector */}
            <div className="mt-6">
              <div className="flex items-center justify-between text-xs mb-2.5">
                <span className="font-medium text-[#111113]">Pilih Ukuran</span>
                <span className="text-zinc-500 tabular-nums">
                  {stockForSize > 0 ? `Tersisa ${stockForSize} unit` : 'Stok habis'}
                </span>
              </div>
              <div className="flex flex-wrap gap-2">
                {product.sizes.map((size) => {
                  const qty = product.stock[size];
                  const active = selectedSize === size;
                  return (
                    <button
                      key={size}
                      type="button"
                      disabled={qty === 0}
                      onClick={() => setSelectedSize(size)}
                      className={`h-10 min-w-[64px] px-4 text-sm font-medium border rounded-sm transition-colors tabular-nums ${
                        active
                          ? 'bg-[#111113] text-white border-[#111113]'
                          : qty === 0
                          ? 'bg-zinc-100 text-zinc-400 border-zinc-200 cursor-not-allowed line-through'
                          : 'bg-white text-[#111113] border-zinc-300 hover:border-[#111113]'
                      }`}
                    >
                      {size}
                    </button>
                  );
                })}
              </div>
              {dims && (
                <p className="mt-2.5 text-xs font-mono text-zinc-500 tabular-nums">
                  Lebar Dada {dims.chest} cm · Panjang {dims.length} cm · Lengan {dims.sleeve} cm
                </p>
              )}
            </div>

            {/* Specs */}
            <ul className="mt-6 pt-5 border-t border-zinc-200 space-y-1.5 text-xs text-zinc-600">
              {product.details.map((line) => (
                <li key={line} className="flex items-start gap-2">
                  <span aria-hidden="true" className="text-zinc-400">—</span>
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Actions */}
          <div className="space-y-2.5 pt-4 border-t border-zinc-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
              <button
                type="button"
                disabled={stockForSize === 0}
                onClick={() => {
                  onAddToCart(product, selectedSize);
                  onClose();
                }}
                className="h-11 px-4 bg-[#111113] text-white text-sm font-semibold rounded-sm hover:bg-zinc-800 disabled:bg-zinc-300 disabled:cursor-not-allowed transition-colors inline-flex items-center justify-center gap-2"
              >
                <ShoppingBag className="w-4 h-4" />
                <span>Tambah ke Tas</span>
              </button>

              <button
                type="button"
                disabled={stockForSize === 0}
                onClick={() => {
                  onBuyNow(product, selectedSize);
                  onClose();
                }}
                className="h-11 px-4 bg-white text-[#111113] border border-[#111113] text-sm font-semibold rounded-sm hover:bg-zinc-100 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
              >
                Beli Sekarang
              </button>
            </div>

            <div className="flex items-center justify-between pt-1 text-xs">
              <div className="flex items-center gap-4">
                <button
                  type="button"
                  onClick={() => onToggleWishlist(product.id)}
                  className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-[#111113] transition-colors"
                >
                  <Heart
                    className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-red-600 text-red-600' : ''}`}
                  />
                  <span>{isWishlisted ? 'Tersimpan' : 'Favoritkan'}</span>
                </button>
                <button
                  type="button"
                  onClick={handleShare}
                  className="inline-flex items-center gap-1.5 text-zinc-600 hover:text-[#111113] transition-colors"
                >
                  {copied ? (
                    <>
                      <Check className="w-3.5 h-3.5 text-emerald-600" />
                      <span>Disalin</span>
                    </>
                  ) : (
                    <>
                      <Share2 className="w-3.5 h-3.5" />
                      <span>Salin Info</span>
                    </>
                  )}
                </button>
              </div>

              <a
                href={STORE_PROFILE.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-zinc-600 hover:text-[#111113] underline underline-offset-4"
              >
                <span>Shopee by Req</span>
                <ExternalLink className="w-3 h-3" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

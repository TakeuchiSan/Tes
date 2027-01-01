import { ArrowRight } from 'lucide-react';
import { STORE_PROFILE } from '../data/products';
import type { Product } from '../types/store';
import { formatRupiah } from '../utils/storeLogic';

interface HeroSectionProps {
  featuredProducts: Product[];
  onExploreCatalog: () => void;
  onOpenArchive: () => void;
  onSelectProduct: (product: Product) => void;
}

export function HeroSection({
  featuredProducts,
  onExploreCatalog,
  onOpenArchive,
  onSelectProduct,
}: HeroSectionProps) {
  const heroPrimary = featuredProducts[0]; // CHMB Hoodie
  const heroSecondary = featuredProducts[1]; // THXNSMN Purple Knit
  const heroTertiary = featuredProducts[2]; // Lucius Camo Polo

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-10 pb-10 sm:pb-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-stretch">
        {/* Left Editorial Column */}
        <div className="lg:col-span-5 flex flex-col justify-between bg-[#111113] text-white p-7 sm:p-10 lg:p-12">
          <div>
            <div className="flex items-center gap-3 text-xs text-zinc-400">
              <span>{STORE_PROFILE.handle}</span>
              <span aria-hidden="true">·</span>
              <span>Kurasi &amp; Arsip Streetwear</span>
            </div>

            <div className="mt-7 mb-6">
              <img
                src={STORE_PROFILE.logoWhite}
                alt="ZEROONEFOUR emblem"
                className="h-12 sm:h-14 w-auto object-contain"
                referrerPolicy="no-referrer"
              />
            </div>

            <h1
              className="font-display font-bold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.08] tracking-tight text-white"
              style={{ textWrap: 'balance' }}
            >
              Pilihan streetwear original, siap kirim hari ini.
            </h1>

            <p className="mt-5 text-sm sm:text-[15px] leading-relaxed text-zinc-300 max-w-md">
              Koleksi terbatas dari Chambre de la Vain, Thanksinsomnia, Lucius Studios, dan Keeps.
              Dipesan langsung dengan pembayaran QRIS {STORE_PROFILE.qrisMerchant} atau Shopee by Request.
            </p>
          </div>

          <div className="mt-8 pt-6 border-t border-zinc-800 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={onExploreCatalog}
              className="h-11 px-6 bg-white text-[#111113] hover:bg-zinc-200 transition-colors text-sm font-semibold rounded-sm inline-flex items-center gap-2 whitespace-nowrap"
            >
              <span>Jelajahi Katalog</span>
              <ArrowRight className="w-4 h-4" />
            </button>

            <button
              type="button"
              onClick={onOpenArchive}
              className="h-11 px-4 text-zinc-200 hover:text-white underline underline-offset-4 text-sm font-medium transition-colors whitespace-nowrap"
            >
              Lihat Arsip &amp; Packing
            </button>
          </div>
        </div>

        {/* Right Showcase Mosaic Column — crisp real garments on gallery white */}
        <div className="lg:col-span-7 grid grid-cols-2 gap-4 sm:gap-5">
          {heroPrimary && (
            <button
              type="button"
              onClick={() => onSelectProduct(heroPrimary)}
              className="group col-span-2 sm:col-span-1 row-span-2 relative bg-white border border-zinc-200/90 p-5 sm:p-7 flex flex-col justify-between text-left transition-all duration-200 hover:border-zinc-400"
            >
              <div className="flex items-center justify-between text-xs text-zinc-500">
                <span>{heroPrimary.brand}</span>
                <span className="font-mono tabular-nums">Size {heroPrimary.sizes[0]}</span>
              </div>
              <div className="my-2 flex-1 flex items-center justify-center min-h-[240px] sm:min-h-[320px]">
                <img
                  src={heroPrimary.images[0]}
                  alt={heroPrimary.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[380px] w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.04]"
                />
              </div>
              <div className="pt-3 border-t border-zinc-100 flex items-baseline justify-between gap-2">
                <span className="font-display font-semibold text-sm sm:text-base text-[#111113] group-hover:underline underline-offset-4 truncate">
                  {heroPrimary.name}
                </span>
                <span className="font-mono text-sm text-[#111113] tabular-nums shrink-0">
                  {formatRupiah(heroPrimary.price)}
                </span>
              </div>
            </button>
          )}

          {heroSecondary && (
            <button
              type="button"
              onClick={() => onSelectProduct(heroSecondary)}
              className="group bg-white border border-zinc-200/90 p-4 sm:p-5 flex flex-col justify-between text-left transition-all duration-200 hover:border-zinc-400"
            >
              <div className="flex items-center justify-between text-[11px] sm:text-xs text-zinc-500">
                <span className="truncate">{heroSecondary.brand}</span>
                <span className="font-mono tabular-nums shrink-0">Size {heroSecondary.sizes[0]}</span>
              </div>
              <div className="my-1.5 flex-1 flex items-center justify-center min-h-[130px] sm:min-h-[175px]">
                <img
                  src={heroSecondary.images[0]}
                  alt={heroSecondary.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[210px] w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="pt-2 border-t border-zinc-100 flex items-baseline justify-between gap-2">
                <span className="font-display font-semibold text-xs sm:text-sm text-[#111113] truncate group-hover:underline underline-offset-4">
                  {heroSecondary.name}
                </span>
                <span className="font-mono text-xs text-[#111113] tabular-nums shrink-0">
                  {formatRupiah(heroSecondary.price)}
                </span>
              </div>
            </button>
          )}

          {heroTertiary && (
            <button
              type="button"
              onClick={() => onSelectProduct(heroTertiary)}
              className="group bg-white border border-zinc-200/90 p-4 sm:p-5 flex flex-col justify-between text-left transition-all duration-200 hover:border-zinc-400"
            >
              <div className="flex items-center justify-between text-[11px] sm:text-xs text-zinc-500">
                <span className="truncate">{heroTertiary.brand}</span>
                <span className="font-mono tabular-nums shrink-0">Size {heroTertiary.sizes[0]}</span>
              </div>
              <div className="my-1.5 flex-1 flex items-center justify-center min-h-[130px] sm:min-h-[175px]">
                <img
                  src={heroTertiary.images[0]}
                  alt={heroTertiary.name}
                  referrerPolicy="no-referrer"
                  className="max-h-[210px] w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.05]"
                />
              </div>
              <div className="pt-2 border-t border-zinc-100 flex items-baseline justify-between gap-2">
                <span className="font-display font-semibold text-xs sm:text-sm text-[#111113] truncate group-hover:underline underline-offset-4">
                  {heroTertiary.name}
                </span>
                <span className="font-mono text-xs text-[#111113] tabular-nums shrink-0">
                  {formatRupiah(heroTertiary.price)}
                </span>
              </div>
            </button>
          )}
        </div>
      </div>

      {/* Store Trust Strip (4 clean aligned columns below hero split) */}
      <div className="mt-6 grid grid-cols-2 lg:grid-cols-4 border-y border-zinc-200 divide-y lg:divide-y-0 lg:divide-x divide-zinc-200 bg-white">
        <div className="px-5 py-4">
          <p className="font-mono text-sm font-medium text-[#111113] tabular-nums">
            {STORE_PROFILE.followers}
          </p>
          <p className="text-xs text-zinc-500 mt-0.5">Pengikut aktif Instagram {STORE_PROFILE.handle}</p>
        </div>
        <div className="px-5 py-4">
          <p className="font-mono text-sm font-medium text-[#111113] tabular-nums">
            {STORE_PROFILE.posts}
          </p>
          <p className="text-xs text-zinc-500 mt-0.5">Postingan kurasi &amp; bukti pengiriman</p>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm font-medium text-[#111113]">QRIS &amp; Shopee Ready</p>
          <p className="text-xs text-zinc-500 mt-0.5">Payment gateway otomatis segera hadir</p>
        </div>
        <div className="px-5 py-4">
          <p className="text-sm font-medium text-[#111113]">Packing Hitam 014zone</p>
          <p className="text-xs text-zinc-500 mt-0.5">Pengiriman rapi tiap hari kerja</p>
        </div>
      </div>
    </section>
  );
}

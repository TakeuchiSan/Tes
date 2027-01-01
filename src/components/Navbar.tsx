import { Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import { useState } from 'react';
import { STORE_PROFILE } from '../data/products';
import type { ActivePage } from '../types/store';

interface NavbarProps {
  activePage: ActivePage;
  onNavigate: (page: ActivePage) => void;
  cartCount: number;
  wishlistCount: number;
  onOpenCart: () => void;
  onOpenWishlist: () => void;
  onOpenSearch: () => void;
  orderCount: number;
}

const NAV_ITEMS: Array<{ id: ActivePage; label: string }> = [
  { id: 'katalog', label: 'Katalog' },
  { id: 'arsip', label: 'Arsip' },
  { id: 'panduan', label: 'Cara Order' },
  { id: 'pesanan', label: 'Cek Pesanan' },
  { id: 'tentang', label: 'Tentang' },
];

export function Navbar({
  activePage,
  onNavigate,
  cartCount,
  wishlistCount,
  onOpenCart,
  onOpenWishlist,
  onOpenSearch,
  orderCount,
}: NavbarProps) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNav = (page: ActivePage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-[#FAFAFA]/95 backdrop-blur-md border-b border-zinc-200/80">
      {bannerVisible && (
        <div className="bg-[#111113] text-zinc-100 h-9 px-4 flex items-center justify-between text-xs tracking-wide">
          <div className="w-6 shrink-0" aria-hidden="true" />
          <p className="truncate text-center font-medium">
            Gratis ongkir minimal Rp600.000 · Gunakan kode{' '}
            <span className="font-mono underline underline-offset-2">ZERO14</span> untuk diskon 10%
          </p>
          <button
            type="button"
            onClick={() => setBannerVisible(false)}
            aria-label="Tutup pengumuman promo"
            className="w-6 h-6 shrink-0 flex items-center justify-center text-zinc-400 hover:text-white transition-colors"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-2 sm:gap-4 lg:gap-8">
        {/* Zone 1: Brand mark (oval IG logo + clean wordmark) */}
        <button
          type="button"
          onClick={() => handleNav('beranda')}
          className="flex items-center gap-2 sm:gap-2.5 shrink-0 whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900"
          aria-label="Kembali ke beranda ZEROONEFOUR"
        >
          <img
            src={STORE_PROFILE.logoBlack}
            alt="Logo ZEROONEFOUR"
            className="h-7 sm:h-8 w-auto object-contain shrink-0"
            referrerPolicy="no-referrer"
          />
          <span className="font-display font-bold text-sm sm:text-lg tracking-tight text-[#111113] hidden sm:inline">
            {STORE_PROFILE.name}
          </span>
        </button>

        {/* Zone 2: Single-line navigation links */}
        <nav
          className="hidden md:flex items-center gap-6 lg:gap-8"
          aria-label="Navigasi utama"
        >
          {NAV_ITEMS.map((item) => {
            const isActive = activePage === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-zinc-900 ${
                  isActive
                    ? 'text-[#111113]'
                    : 'text-zinc-500 hover:text-[#111113]'
                }`}
              >
                {item.label}
                {item.id === 'pesanan' && orderCount > 0 ? (
                  <span className="ml-1 font-mono text-xs text-zinc-500 tabular-nums">
                    ({orderCount})
                  </span>
                ) : null}
                <span
                  aria-hidden="true"
                  className={`absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#111113] transition-transform origin-left duration-200 ${
                    isActive ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
              </button>
            );
          })}
        </nav>

        {/* Zone 3: Search, Wishlist & Bag primary action */}
        <div className="flex items-center gap-1 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={onOpenSearch}
            aria-label="Cari produk"
            className="w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-zinc-700 hover:text-[#111113] hover:bg-zinc-200/60 transition-colors rounded-sm shrink-0"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>

          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`Favorit (${wishlistCount} item)`}
            className="relative w-9 h-9 sm:w-10 sm:h-10 flex items-center justify-center text-zinc-700 hover:text-[#111113] hover:bg-zinc-200/60 transition-colors rounded-sm shrink-0"
          >
            <Heart className="w-[18px] h-[18px]" />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 min-w-[16px] h-4 px-1 bg-[#111113] text-white font-mono text-[10px] leading-4 text-center rounded-full tabular-nums">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Buka tas belanja (${cartCount} item)`}
            className="h-9 sm:h-10 px-3 sm:px-4 bg-[#111113] text-white hover:bg-zinc-800 transition-colors rounded-sm flex items-center gap-1.5 sm:gap-2 text-xs sm:text-sm font-medium whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-4 h-4 shrink-0" />
            <span className="hidden sm:inline">Tas</span>
            <span className="font-mono tabular-nums">({cartCount})</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden w-9 h-9 flex items-center justify-center text-zinc-800 hover:bg-zinc-200/60 rounded-sm transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile slide-down menu */}
      {mobileMenuOpen && (
        <nav
          aria-label="Menu navigasi mobile"
          className="md:hidden border-t border-zinc-200 bg-[#FAFAFA] px-4 py-3 animate-fade-in-up"
        >
          <div className="flex flex-col divide-y divide-zinc-200/70">
            <button
              type="button"
              onClick={() => handleNav('beranda')}
              className={`py-3 text-left text-sm font-medium ${
                activePage === 'beranda' ? 'text-[#111113] font-semibold' : 'text-zinc-600'
              }`}
            >
              Beranda
            </button>
            {NAV_ITEMS.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className={`py-3 text-left text-sm font-medium flex items-center justify-between ${
                  activePage === item.id ? 'text-[#111113] font-semibold' : 'text-zinc-600'
                }`}
              >
                <span>{item.label}</span>
                {item.id === 'pesanan' && orderCount > 0 && (
                  <span className="font-mono text-xs text-zinc-500 tabular-nums">
                    {orderCount} pesanan
                  </span>
                )}
              </button>
            ))}
          </div>
        </nav>
      )}
    </header>
  );
}

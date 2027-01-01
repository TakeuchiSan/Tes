import { ExternalLink } from 'lucide-react';
import { STORE_PROFILE } from '../data/products';
import type { ActivePage } from '../types/store';

interface FooterProps {
  onNavigate: (page: ActivePage) => void;
}

export function Footer({ onNavigate }: FooterProps) {
  const go = (page: ActivePage) => {
    onNavigate(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#111113] text-zinc-300 mt-14 border-t border-zinc-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 sm:py-16 grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-5 space-y-4">
          <img
            src={STORE_PROFILE.logoWhite}
            alt="ZEROONEFOUR"
            className="h-10 w-auto object-contain"
          />
          <p className="text-sm text-zinc-400 max-w-sm leading-relaxed">
            Kurasi dan arsip streetwear original ({STORE_PROFILE.shortName} / {STORE_PROFILE.handle}).
            Bagian dari {STORE_PROFILE.collective}, dikelola oleh {STORE_PROFILE.owner}.
          </p>
        </div>

        <div className="md:col-span-3 space-y-3 text-sm">
          <h3 className="font-display font-semibold text-white">Menu Toko</h3>
          <ul className="space-y-2 text-zinc-400">
            <li>
              <button type="button" onClick={() => go('katalog')} className="hover:text-white transition-colors">
                Katalog Produk
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('arsip')} className="hover:text-white transition-colors">
                Arsip &amp; Packing
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('panduan')} className="hover:text-white transition-colors">
                Cara Order &amp; Size Guide
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('pesanan')} className="hover:text-white transition-colors">
                Cek Pesanan
              </button>
            </li>
            <li>
              <button type="button" onClick={() => go('tentang')} className="hover:text-white transition-colors">
                Tentang Kami
              </button>
            </li>
          </ul>
        </div>

        <div className="md:col-span-4 space-y-3 text-sm">
          <h3 className="font-display font-semibold text-white">Kanal Resmi &amp; Pembayaran</h3>
          <ul className="space-y-2 text-zinc-400">
            <li>
              <a
                href={STORE_PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <span>Instagram {STORE_PROFILE.handle}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li>
              <a
                href={STORE_PROFILE.shopeeUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 hover:text-white transition-colors"
              >
                <span>Shopee {STORE_PROFILE.shopeeLabel}</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </a>
            </li>
            <li className="text-xs text-zinc-500 pt-2">
              Pembayaran aktif: QRIS {STORE_PROFILE.qrisMerchant} (NMID {STORE_PROFILE.qrisNmid})
              &amp; Shopee by Request. Payment gateway otomatis menunggu pembaruan berikutnya.
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-zinc-800/80">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-zinc-500">
          <p>© {new Date().getFullYear()} {STORE_PROFILE.name} ({STORE_PROFILE.handle}). Hak cipta dilindungi.</p>
          <p>Dikemas rapi dengan poly mailer hitam eksklusif.</p>
        </div>
      </div>
    </footer>
  );
}

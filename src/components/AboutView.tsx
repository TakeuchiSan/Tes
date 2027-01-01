import { CheckCircle2, ExternalLink, Instagram } from 'lucide-react';
import { useState } from 'react';
import { STORE_PROFILE } from '../data/products';

export function AboutView() {
  const [name, setName] = useState('');
  const [contact, setContact] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSent(true);
    setName('');
    setContact('');
    setMessage('');
    setTimeout(() => setSent(false), 3500);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
        <div className="lg:col-span-6 space-y-5">
          <img
            src={STORE_PROFILE.logoBlack}
            alt="Logo ZEROONEFOUR"
            className="h-12 w-auto object-contain"
          />
          <h1 className="font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111113]">
            Tentang ZEROONEFOUR
          </h1>
          <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600">
            ZEROONEFOUR (dikenal juga sebagai <span className="font-medium text-[#111113]">zer014</span> atau{' '}
            <span className="font-medium text-[#111113]">{STORE_PROFILE.handle}</span>) adalah toko kurasi
            streetwear dan arsip pakaian yang dikelola oleh {STORE_PROFILE.owner} dan menjadi bagian
            dari kolektif {STORE_PROFILE.collective}.
          </p>
          <p className="text-sm sm:text-[15px] leading-relaxed text-zinc-600">
            Kami fokus menghadirkan potongan pilihan—hoodie, knit sweater, polo, dan longsleeve—dengan
            kondisi transparan, foto asli, serta proses pengiriman yang rapi. Website ini disiapkan
            sebagai katalog utama dan pusat pemesanan resmi, sambil menunggu integrasi payment gateway
            otomatis pada pembaruan selanjutnya.
          </p>

          <div className="pt-3 flex flex-wrap gap-3">
            <a
              href={STORE_PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-5 bg-[#111113] text-white text-xs sm:text-sm font-medium rounded-sm inline-flex items-center gap-2 hover:bg-zinc-800"
            >
              <Instagram className="w-4 h-4" />
              <span>Instagram {STORE_PROFILE.handle}</span>
            </a>
            <a
              href={STORE_PROFILE.shopeeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="h-10 px-5 border border-[#111113] text-[#111113] text-xs sm:text-sm font-medium rounded-sm inline-flex items-center gap-2 hover:bg-zinc-100"
            >
              <span>Shopee Store</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>
        </div>

        <div className="lg:col-span-6 grid grid-cols-2 gap-4 items-stretch">
          <div className="bg-white border border-zinc-200 overflow-hidden">
            <img
              src={STORE_PROFILE.packingImage}
              alt="Dokumentasi packing ZEROONEFOUR"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover min-h-[260px]"
            />
          </div>
          <div className="bg-white border border-zinc-200 p-4 flex flex-col justify-between">
            <img
              src={STORE_PROFILE.qrisImage}
              alt="QRIS resmi 014zone"
              referrerPolicy="no-referrer"
              className="w-full h-auto object-contain"
            />
            <div className="pt-3 border-t border-zinc-100 text-[11px] text-zinc-500">
              <p className="font-semibold text-[#111113]">Merchant: {STORE_PROFILE.qrisMerchant}</p>
              <p className="font-mono mt-0.5">NMID: {STORE_PROFILE.qrisNmid}</p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact / Inquiry */}
      <div className="bg-white border border-zinc-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5 space-y-2">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111113]">
            Hubungi Tim Kami
          </h2>
          <p className="text-sm text-zinc-600 leading-relaxed">
            Punya pertanyaan tentang kondisi detail, negosiasi wajar, atau kerja sama? Kirim pesan
            melalui formulir ini atau langsung DM ke {STORE_PROFILE.handle}.
          </p>
        </div>
        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Nama kamu"
              aria-label="Nama kamu"
              className="h-10 px-3 text-sm border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
            />
            <input
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="WhatsApp / @instagram"
              aria-label="Kontak WhatsApp atau Instagram"
              className="h-10 px-3 text-sm border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
            />
          </div>
          <textarea
            rows={3}
            required
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Tulis pertanyaan atau pesan kamu..."
            aria-label="Pesan"
            className="w-full p-3 text-sm border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
          />
          {sent && (
            <p className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Pesan tercatat. Untuk respons paling cepat, kirim juga ke DM {STORE_PROFILE.handle}.</span>
            </p>
          )}
          <button
            type="submit"
            className="h-10 px-6 bg-[#111113] text-white text-sm font-semibold rounded-sm hover:bg-zinc-800"
          >
            Kirim Pesan
          </button>
        </form>
      </div>
    </section>
  );
}

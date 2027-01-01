import { CheckCircle2 } from 'lucide-react';
import { useState } from 'react';
import { ARCHIVE_ITEMS, STORE_PROFILE } from '../data/products';
import type { ProductSize, RestockRequest } from '../types/store';

interface ArchiveViewProps {
  requests: RestockRequest[];
  onSubmitRequest: (req: Omit<RestockRequest, 'id' | 'createdAt'>) => void;
}

export function ArchiveView({ requests, onSubmitRequest }: ArchiveViewProps) {
  const [productName, setProductName] = useState('');
  const [size, setSize] = useState<ProductSize>('L');
  const [contact, setContact] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (productName.trim().length < 3) {
      setError('Tulis nama baju atau brand yang ingin dicari.');
      return;
    }
    if (contact.trim().length < 4) {
      setError('Masukkan username Instagram atau nomor WhatsApp.');
      return;
    }
    setError('');
    onSubmitRequest({
      productName: productName.trim(),
      size,
      contact: contact.trim(),
    });
    setProductName('');
    setContact('');
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 3000);
  };

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      {/* Header */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center pb-10 border-b border-zinc-200">
        <div className="lg:col-span-8">
          <p className="text-xs text-zinc-500">
            {STORE_PROFILE.handle} · Highlight Arsip &amp; Bukti Kirim
          </p>
          <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111113]">
            Arsip Drop &amp; Packing
          </h1>
          <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 max-w-2xl leading-relaxed">
            Dokumentasi kurasi yang sudah terjual dan pengiriman batch sebelumnya (TF Only III,
            TF Only IV, dan Shopee by Request). Setiap paket dikirim rapi dengan poly mailer hitam
            khas ZEROONEFOUR.
          </p>
        </div>
        <div className="lg:col-span-4 flex lg:justify-end items-center gap-4">
          <img
            src={STORE_PROFILE.fistEmblem}
            alt="Emblem highlight arsip ZEROONEFOUR"
            referrerPolicy="no-referrer"
            className="w-24 h-24 rounded-full object-cover border border-zinc-200 bg-black"
          />
          <div className="text-xs text-zinc-600 space-y-1">
            <p className="font-semibold text-[#111113]">Highlight Aktif</p>
            <p>AVAILABLE · TF ONLY IV</p>
            <p>SHOPEE BY REQ · TF ONLY III</p>
          </div>
        </div>
      </div>

      {/* Archive Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {ARCHIVE_ITEMS.map((item) => (
          <article key={item.id} className="bg-white border border-zinc-200 flex flex-col">
            <div className="aspect-[4/3] bg-zinc-50 border-b border-zinc-100 overflow-hidden flex items-center justify-center">
              <img
                src={item.image}
                alt={item.title}
                referrerPolicy="no-referrer"
                className={`w-full h-full ${
                  item.id === 'arc-01' ? 'object-cover' : 'object-contain p-5 bg-white'
                }`}
              />
            </div>
            <div className="p-5 flex-1 flex flex-col justify-between gap-3">
              <div>
                <p className="text-xs text-zinc-500 flex items-center justify-between gap-2">
                  <span>{item.subtitle}</span>
                  <span className="font-medium text-zinc-700">{item.status}</span>
                </p>
                <h2 className="mt-1.5 font-display font-semibold text-base text-[#111113]">
                  {item.title}
                </h2>
                <p className="mt-2 text-xs leading-relaxed text-zinc-600">{item.note}</p>
              </div>
            </div>
          </article>
        ))}
      </div>

      {/* Restock / Titip Cari Form */}
      <div className="bg-white border border-zinc-200 p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-5">
          <h2 className="font-display font-bold text-xl sm:text-2xl text-[#111113]">
            Request Restock / Cari Item
          </h2>
          <p className="mt-2 text-sm text-zinc-600 leading-relaxed">
            Lagi cari brand atau ukuran tertentu dari drop sebelumnya? Tinggalkan catatan di sini
            supaya tim {STORE_PROFILE.handle} bisa kabari ketika barang kembali tersedia.
          </p>
          {requests.length > 0 && (
            <div className="mt-6 pt-5 border-t border-zinc-200">
              <p className="text-xs font-semibold text-[#111113] mb-2">
                Permintaan tersimpan ({requests.length})
              </p>
              <ul className="space-y-1.5 text-xs text-zinc-600">
                {requests.slice(0, 4).map((r) => (
                  <li key={r.id} className="flex justify-between gap-2">
                    <span className="truncate">
                      {r.productName} (Size {r.size})
                    </span>
                    <span className="font-mono text-zinc-400 shrink-0">{r.contact}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>

        <form onSubmit={handleSubmit} className="lg:col-span-7 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-4">
            <div className="sm:col-span-8">
              <label htmlFor="req-product" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Nama Barang / Brand
              </label>
              <input
                id="req-product"
                type="text"
                value={productName}
                onChange={(e) => setProductName(e.target.value)}
                placeholder="Contoh: Hoodie CHMB hitam atau Polo Lucius"
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
              />
            </div>
            <div className="sm:col-span-4">
              <label htmlFor="req-size" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Ukuran
              </label>
              <select
                id="req-size"
                value={size}
                onChange={(e) => setSize(e.target.value as ProductSize)}
                className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
              >
                <option value="M">Size M</option>
                <option value="L">Size L</option>
                <option value="XL">Size XL</option>
              </select>
            </div>
          </div>

          <div>
            <label htmlFor="req-contact" className="block text-xs font-medium text-zinc-700 mb-1.5">
              Instagram atau WhatsApp
            </label>
            <input
              id="req-contact"
              type="text"
              value={contact}
              onChange={(e) => setContact(e.target.value)}
              placeholder="@username atau 0812..."
              className="w-full h-10 px-3 text-sm bg-white border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113]"
            />
          </div>

          {error && <p className="text-xs text-red-600">{error}</p>}
          {submitted && (
            <p className="text-xs text-emerald-700 flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4" />
              <span>Permintaan restock berhasil disimpan.</span>
            </p>
          )}

          <button
            type="submit"
            className="h-10 px-6 bg-[#111113] text-white text-sm font-semibold rounded-sm hover:bg-zinc-800 transition-colors"
          >
            Kirim Permintaan
          </button>
        </form>
      </div>
    </section>
  );
}

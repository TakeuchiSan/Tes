import { ChevronDown, Ruler } from 'lucide-react';
import { useState } from 'react';
import { FAQ_ITEMS, SIZE_GUIDE_ROWS, STORE_PROFILE } from '../data/products';
import { recommendSize } from '../utils/storeLogic';

export function GuideView() {
  const [heightCm, setHeightCm] = useState('172');
  const [weightKg, setWeightKg] = useState('65');
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const rec = recommendSize(Number(heightCm), Number(weightKg));

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14 space-y-14">
      <div className="pb-8 border-b border-zinc-200 max-w-2xl">
        <p className="text-xs text-zinc-500">Panduan Belanja &amp; Ukuran</p>
        <h1 className="mt-2 font-display font-bold text-3xl sm:text-4xl tracking-tight text-[#111113]">
          Cara Order &amp; Size Guide
        </h1>
        <p className="mt-3 text-sm sm:text-[15px] text-zinc-600 leading-relaxed">
          Alur pemesanan transparan dari pemilihan item hingga konfirmasi pembayaran melalui QRIS
          resmi {STORE_PROFILE.qrisMerchant} atau Shopee by Request.
        </p>
      </div>

      {/* 4 Order Steps */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
        {[
          {
            step: '01',
            title: 'Pilih Item & Ukuran',
            desc: 'Cek foto depan/belakang, kondisi, dan dimensi cm pada halaman detail produk sebelum masuk ke tas.',
          },
          {
            step: '02',
            title: 'Isi Alamat & Kurir',
            desc: 'Masukkan data penerima, pilih J&T / JNE / SiCepat, dan gunakan kode voucher bila memenuhi minimal belanja.',
          },
          {
            step: '03',
            title: 'Bayar via QRIS / Shopee',
            desc: `Scan QRIS resmi ${STORE_PROFILE.qrisMerchant} atau ajukan etalase Shopee by Request. Payment gateway otomatis menyusul.`,
          },
          {
            step: '04',
            title: 'Konfirmasi & Pengiriman',
            desc: `Salin format order ke WA/DM ${STORE_PROFILE.handle}. Paket dikirim hari kerja menggunakan poly mailer hitam eksklusif.`,
          },
        ].map((item) => (
          <div key={item.step} className="bg-white border border-zinc-200 p-6">
            <span className="font-mono text-xs text-zinc-400">{item.step}</span>
            <h2 className="mt-2 font-display font-bold text-base text-[#111113]">{item.title}</h2>
            <p className="mt-2 text-xs leading-relaxed text-zinc-600">{item.desc}</p>
          </div>
        ))}
      </div>

      {/* Size Recommender + Table */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white border border-zinc-200 p-6 sm:p-7 space-y-5">
          <div className="flex items-center gap-2">
            <Ruler className="w-4 h-4 text-[#111113]" />
            <h2 className="font-display font-bold text-lg text-[#111113]">
              Rekomendasi Ukuran
            </h2>
          </div>
          <p className="text-xs text-zinc-600">
            Masukkan tinggi dan berat badan untuk perkiraan ukuran streetwear yang nyaman.
          </p>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label htmlFor="guide-height" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Tinggi (cm)
              </label>
              <input
                id="guide-height"
                type="number"
                min={140}
                max={210}
                value={heightCm}
                onChange={(e) => setHeightCm(e.target.value)}
                className="w-full h-10 px-3 font-mono text-sm border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113] tabular-nums"
              />
            </div>
            <div>
              <label htmlFor="guide-weight" className="block text-xs font-medium text-zinc-700 mb-1.5">
                Berat (kg)
              </label>
              <input
                id="guide-weight"
                type="number"
                min={35}
                max={140}
                value={weightKg}
                onChange={(e) => setWeightKg(e.target.value)}
                className="w-full h-10 px-3 font-mono text-sm border border-zinc-300 rounded-sm focus:outline-none focus:border-[#111113] tabular-nums"
              />
            </div>
          </div>

          <div className="bg-[#FAFAFA] border border-zinc-200 p-4">
            <p className="text-xs text-zinc-500">Saran ukuran</p>
            <p className="mt-1 font-display font-bold text-2xl text-[#111113]">
              Size {rec.size}
            </p>
            <p className="mt-1 text-xs text-zinc-600 leading-relaxed">{rec.reason}</p>
          </div>
        </div>

        <div className="lg:col-span-7 bg-white border border-zinc-200 overflow-hidden">
          <div className="px-6 py-4 border-b border-zinc-200">
            <h2 className="font-display font-bold text-lg text-[#111113]">
              Tabel Ukuran Katalog (cm)
            </h2>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="bg-zinc-50 border-b border-zinc-200 text-zinc-500">
                  <th className="py-3 px-4 font-medium">Item</th>
                  <th className="py-3 px-4 font-medium">Size</th>
                  <th className="py-3 px-4 font-medium">Dada</th>
                  <th className="py-3 px-4 font-medium">Panjang</th>
                  <th className="py-3 px-4 font-medium">Lengan</th>
                  <th className="py-3 px-4 font-medium">Fit</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-zinc-100">
                {SIZE_GUIDE_ROWS.map((row) => (
                  <tr key={row.category} className="hover:bg-zinc-50/70">
                    <td className="py-3 px-4 font-medium text-[#111113] whitespace-nowrap">
                      {row.category}
                    </td>
                    <td className="py-3 px-4 font-mono tabular-nums">{row.size}</td>
                    <td className="py-3 px-4 font-mono tabular-nums">{row.chest}</td>
                    <td className="py-3 px-4 font-mono tabular-nums">{row.length}</td>
                    <td className="py-3 px-4 font-mono tabular-nums">{row.sleeve}</td>
                    <td className="py-3 px-4 text-zinc-600 whitespace-nowrap">{row.fit}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* FAQ */}
      <div className="max-w-3xl">
        <h2 className="font-display font-bold text-2xl text-[#111113] mb-5">
          Pertanyaan Umum
        </h2>
        <div className="border-t border-zinc-200 divide-y divide-zinc-200">
          {FAQ_ITEMS.map((item, idx) => {
            const isOpen = openFaq === idx;
            return (
              <div key={item.question}>
                <button
                  type="button"
                  onClick={() => setOpenFaq(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full py-4 flex items-center justify-between gap-4 text-left font-medium text-sm sm:text-[15px] text-[#111113] hover:text-zinc-600 transition-colors"
                >
                  <span>{item.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 shrink-0 text-zinc-500 transition-transform duration-200 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <p className="pb-5 text-sm leading-relaxed text-zinc-600 pr-8">
                    {item.answer}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

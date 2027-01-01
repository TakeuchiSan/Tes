import type { Product, ShippingOption, VoucherRule } from '../types/store';

export const STORE_PROFILE = {
  name: 'ZEROONEFOUR',
  shortName: 'zer014',
  handle: '@014zone',
  owner: '@zfrandzmra_',
  collective: '@lvg.popl',
  shopeeUrl: 'https://id.shp.ee/WKUn9oFg',
  shopeeLabel: 'id.shp.ee/WKUn9oFg',
  instagramUrl: 'https://www.instagram.com/014zone/',
  qrisMerchant: '014zone',
  qrisNmid: 'ID1026591050830',
  qrisTerminal: 'A01',
  qrisImage: '/assets/brand/qris-014zone.jpg',
  logoBlack: '/assets/brand/zeroonefour-oval-black.png',
  logoWhite: '/assets/brand/zeroonefour-oval-white.png',
  logoSquare: '/assets/brand/zeroonefour-logo.png',
  fistEmblem: '/assets/brand/zeroonefour-fist.png',
  packingImage: '/assets/brand/packing-archive.jpg',
  followers: '1,742',
  posts: '268',
  location: 'Indonesia',
};

export const PRODUCTS: Product[] = [
  {
    id: 'chmb-puff-hoodie',
    sku: 'Z014-CHMB-01',
    name: 'CHMB Puff Logo Hoodie',
    brand: 'Chambre de la Vain',
    brandHandle: '@chambredelavain',
    category: 'Hoodie',
    color: 'Hitam',
    price: 485000,
    originalPrice: 550000,
    sizes: ['L'],
    stock: { M: 0, L: 2, XL: 0 },
    condition: 'New Lengkap',
    availabilityLabel: 'Stok tersedia',
    images: [
      '/assets/products/chmb-hoodie-front.jpg',
      '/assets/products/chmb-hoodie-back.jpg',
    ],
    imageLabels: ['Tampak Depan', 'Tampak Belakang'],
    description:
      'Hoodie hitam potongan boxy dengan sablon timbul "CHMB" di bagian depan dan detail bintang serta tulisan "chambre de la vain" di punggung. Kondisi baru lengkap dengan tag bawaan.',
    details: [
      'Kondisi: New Lengkap (tag & polybag)',
      'Sablon puff timbul depan & belakang',
      'Potongan relaxed boxy fit',
      'Material fleece katun tebal & lembut',
      'Saku kanguru depan dengan rib rapat',
    ],
    measurements: {
      M: { chest: 58, length: 68, sleeve: 60 },
      L: { chest: 61, length: 71, sleeve: 62 },
      XL: { chest: 64, length: 74, sleeve: 64 },
    },
    instagramDate: '11 Agustus',
    featured: true,
  },
  {
    id: 'thxnsmn-purple-knit',
    sku: 'Z014-THXN-02',
    name: 'THXNSMN Dream Knit Sweater',
    brand: 'Thanksinsomnia',
    brandHandle: '@thanksinsomnia',
    category: 'Sweater',
    color: 'Ungu Lavender',
    price: 395000,
    sizes: ['L'],
    stock: { M: 0, L: 1, XL: 0 },
    condition: 'Ready Lagi',
    availabilityLabel: 'Stok terbatas',
    images: ['/assets/products/thxnsmn-purple-front.jpg'],
    imageLabels: ['Tampak Depan'],
    description:
      'Sweater rajut warna ungu lavender dari Thanksinsomnia dengan ilustrasi rajut karakter penuh di bagian depan serta detail teks THXNSMN di bagian bawah. Nyaman dipakai harian maupun layering.',
    details: [
      'Kondisi: Ready lagi, kurasi siap kirim',
      'Grafis jacquard rajut halus bukan sablon',
      'Kerah crewneck rib elastis tidak mudah melar',
      'Warna ungu lavender solid & bersih',
      'Fit santai cocok untuk pria maupun wanita',
    ],
    measurements: {
      M: { chest: 56, length: 67, sleeve: 59 },
      L: { chest: 59, length: 70, sleeve: 61 },
      XL: { chest: 62, length: 73, sleeve: 63 },
    },
    instagramDate: '1 Agustus',
    featured: true,
  },
  {
    id: 'lucius-sovereign-camo',
    sku: 'Z014-LUCS-03',
    name: 'Sovereign Urban Camo Polo',
    brand: 'Lucius Studios',
    brandHandle: '@lucius.studios',
    category: 'Polo',
    color: 'Abu Camo',
    price: 345000,
    originalPrice: 399000,
    sizes: ['L'],
    stock: { M: 0, L: 2, XL: 0 },
    condition: 'New',
    availabilityLabel: 'Stok tersedia',
    images: [
      '/assets/products/lucius-camo-front.jpg',
      '/assets/products/lucius-camo-back.jpg',
    ],
    imageLabels: ['Tampak Depan', 'Tampak Belakang'],
    description:
      'Polo motif kamuflase monokrom abu-putih dari Lucius Studios dengan emblem dada bordir-stud "Lx" dan tipografi besar "Sovereign" beraksen rhinestone di punggung.',
    details: [
      'Kondisi: New (baru, belum pernah dipakai)',
      'Motif arctic camo monokrom menyeluruh',
      'Kerah dan ujung lengan abu-abu solid',
      'Aksen stud & grafis "Sovereign" di punggung',
      'Label kerah Lucius merah original',
    ],
    measurements: {
      M: { chest: 53, length: 70, sleeve: 22 },
      L: { chest: 56, length: 73, sleeve: 23 },
      XL: { chest: 59, length: 76, sleeve: 24 },
    },
    instagramDate: '1 Agustus',
    featured: true,
  },
  {
    id: 'lucius-xerxes-black',
    sku: 'Z014-LUCS-04',
    name: 'Xerxes Rhinestone Zip Polo',
    brand: 'Lucius Studios',
    brandHandle: '@lucius.studios',
    category: 'Polo',
    color: 'Hitam',
    price: 365000,
    sizes: ['M'],
    stock: { M: 1, L: 0, XL: 0 },
    condition: 'New',
    availabilityLabel: 'Stok terakhir',
    images: [
      '/assets/products/lucius-black-front.jpg',
      '/assets/products/lucius-black-back.jpg',
    ],
    imageLabels: ['Tampak Depan', 'Tampak Belakang'],
    description:
      'Polo setengah resleting warna hitam pekat dari Lucius Studios dengan detail kristal stud "LUCIUS" dan logo "Lx" di dada, ditambah grafis besar "LUCIUS Xerxes Los Angeles" di punggung.',
    details: [
      'Kondisi: New (baru, siap kirim)',
      'Bukaaan leher half-zip metal perak rapi',
      'Aplikator stud rhinestone depan & belakang',
      'Bahan katun pique adem & jatuh rapi',
      'Cutting regular modern streetwear',
    ],
    measurements: {
      M: { chest: 52, length: 69, sleeve: 22 },
      L: { chest: 55, length: 72, sleeve: 23 },
      XL: { chest: 58, length: 75, sleeve: 24 },
    },
    instagramDate: '6 Juli',
    featured: true,
  },
  {
    id: 'keeps-graphic-longsleeve',
    sku: 'Z014-KEEP-05',
    name: 'Keeps Graphic Longsleeve',
    brand: 'Keeps',
    brandHandle: '@014zone',
    category: 'Longsleeve',
    color: 'Hitam / Pink',
    price: 265000,
    sizes: ['M'],
    stock: { M: 2, L: 0, XL: 0 },
    condition: 'Ready',
    availabilityLabel: 'Stok tersedia',
    images: ['/assets/products/keeps-longsleeve.jpg'],
    imageLabels: ['Tampak Depan'],
    description:
      'Kaos lengan panjang hitam dari Keeps dengan sablon grafis bernuansa pastel pink di dada serta detail motif memanjang sepanjang lengan kanan. Cocok dipakai santai maupun malam hari.',
    details: [
      'Kondisi: Ready kurasi ZEROONEFOUR',
      'Sablon depan & aksen lengan kanan',
      'Ujung lengan rib elastis nyaman',
      'Katun combed ringan dan menyerap keringat',
      'Siap kirim dengan packing hitam eksklusif 014zone',
    ],
    measurements: {
      M: { chest: 53, length: 70, sleeve: 61 },
      L: { chest: 56, length: 73, sleeve: 63 },
      XL: { chest: 59, length: 76, sleeve: 65 },
    },
    instagramDate: '23 November',
    featured: false,
  },
];

export const ARCHIVE_ITEMS = [
  {
    id: 'arc-01',
    title: 'Batch Packing TF Only IV',
    subtitle: 'Arsip Pengiriman · Juli',
    note: 'Pengiriman serentak pesanan transfer langsung menggunakan poly mailer hitam eksklusif ZEROONEFOUR.',
    image: '/assets/brand/packing-archive.jpg',
    status: 'Terkirim',
  },
  {
    id: 'arc-02',
    title: 'Chambre de la Vain — Drop Sebelumnya',
    subtitle: 'Arsip · TF Only III',
    note: 'Unit ukuran M & L batch pertama habis terjual melalui DM Instagram dan Shopee by Request.',
    image: '/assets/products/chmb-hoodie-back.jpg',
    status: 'Terjual',
  },
  {
    id: 'arc-03',
    title: 'Lucius Studios — Sovereign Camo',
    subtitle: 'Arsip · Restock Terbatas',
    note: 'Polo kamuflase yang paling banyak dicari dari kurasi @014zone.',
    image: '/assets/products/lucius-camo-back.jpg',
    status: 'Arsip',
  },
];

export const SHIPPING_OPTIONS: ShippingOption[] = [
  {
    id: 'jnt-reg',
    name: 'J&T Express Regular',
    eta: '2–3 hari kerja',
    cost: 18000,
  },
  {
    id: 'jne-reg',
    name: 'JNE Regular',
    eta: '2–4 hari kerja',
    cost: 20000,
  },
  {
    id: 'sicepat-best',
    name: 'SiCepat BEST (Cepat)',
    eta: '1–2 hari kerja',
    cost: 28000,
  },
];

export const FREE_SHIPPING_THRESHOLD = 600000;

export const VOUCHERS: VoucherRule[] = [
  {
    code: 'ZERO14',
    label: 'Diskon 10% member zer014',
    type: 'percent',
    value: 10,
    minSubtotal: 250000,
  },
  {
    code: 'FIRSTDROP',
    label: 'Potongan Rp25.000 pesanan pertama',
    type: 'fixed',
    value: 25000,
    minSubtotal: 300000,
  },
  {
    code: 'GRATISONGKIR',
    label: 'Gratis ongkir regular',
    type: 'free_shipping',
    value: 0,
    minSubtotal: 350000,
  },
];

export const SIZE_GUIDE_ROWS = [
  { category: 'Hoodie (CHMB)', size: 'L', chest: '61 cm', length: '71 cm', sleeve: '62 cm', fit: 'Boxy relaxed' },
  { category: 'Sweater (THXNSMN)', size: 'L', chest: '59 cm', length: '70 cm', sleeve: '61 cm', fit: 'Relaxed knit' },
  { category: 'Polo (Lucius Camo)', size: 'L', chest: '56 cm', length: '73 cm', sleeve: '23 cm', fit: 'Regular fit' },
  { category: 'Polo (Lucius Black)', size: 'M', chest: '52 cm', length: '69 cm', sleeve: '22 cm', fit: 'Regular fit' },
  { category: 'Longsleeve (Keeps)', size: 'M', chest: '53 cm', length: '70 cm', sleeve: '61 cm', fit: 'Regular fit' },
];

export const FAQ_ITEMS = [
  {
    question: 'Apakah semua barang di ZEROONEFOUR original?',
    answer:
      'Ya. Setiap unit dikurasi langsung oleh tim @014zone dengan kondisi sesuai deskripsi (New Lengkap, New, atau Ready Lagi). Foto yang ditampilkan adalah foto katalog dan dokumentasi asli barang kami.',
  },
  {
    question: 'Bagaimana sistem pembayaran saat ini?',
    answer:
      'Saat ini pembayaran aktif menggunakan QRIS resmi 014zone (NMID: ID1026591050830) dengan konfirmasi manual via WhatsApp/DM Instagram, serta Shopee by Request. Integrasi payment gateway otomatis (Virtual Account, E-Wallet, kartu) sedang disiapkan pada pembaruan berikutnya.',
  },
  {
    question: 'Apakah bisa transaksi lewat Shopee?',
    answer:
      'Bisa banget. Pilih metode "Shopee by Request" saat checkout, lalu kirim kode pesanan ke DM @014zone atau langsung buka tautan Shopee resmi kami di id.shp.ee/WKUn9oFg untuk dibuatkan etalase checkout.',
  },
  {
    question: 'Berapa lama proses pengemasan dan pengiriman?',
    answer:
      'Pesanan yang sudah terkonfirmasi sebelum pukul 16.00 WIB diproses dan dikemas hari yang sama menggunakan poly mailer hitam eksklusif ZEROONEFOUR.',
  },
  {
    question: 'Bisa tukar ukuran jika kebesaran atau kekecilan?',
    answer:
      'Karena stok kurasi bersifat terbatas (rata-rata 1–2 unit per ukuran), mohon cocokkan detail ukuran dada dan panjang di halaman produk atau gunakan rekomendasi ukuran di menu Cara Order sebelum melakukan pembayaran.',
  },
];

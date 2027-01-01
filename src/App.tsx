/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { AboutView } from './components/AboutView';
import { ArchiveView } from './components/ArchiveView';
import { CartDrawer } from './components/CartDrawer';
import { CatalogSection } from './components/CatalogSection';
import { CheckoutView } from './components/CheckoutView';
import { Footer } from './components/Footer';
import { GuideView } from './components/GuideView';
import { HeroSection } from './components/HeroSection';
import { Navbar } from './components/Navbar';
import { OrderTrackingView } from './components/OrderTrackingView';
import { ProductDetailModal } from './components/ProductDetailModal';
import { SearchOverlay } from './components/SearchOverlay';
import { WishlistDrawer } from './components/WishlistDrawer';
import { PRODUCTS, STORE_PROFILE } from './data/products';
import type {
  ActivePage,
  CartItem,
  OrderRecord,
  Product,
  ProductCategory,
  ProductSize,
  RestockRequest,
  SortOption,
} from './types/store';
import { getCartCount } from './utils/storeLogic';

const STORAGE_KEYS = {
  cart: 'z014_cart_v1',
  wishlist: 'z014_wishlist_v1',
  orders: 'z014_orders_v1',
  voucher: 'z014_voucher_v1',
  requests: 'z014_restock_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [activePage, setActivePage] = useState<ActivePage>('beranda');
  const [cart, setCart] = useState<CartItem[]>(() => readStorage(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() =>
    readStorage(STORAGE_KEYS.wishlist, []),
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage(STORAGE_KEYS.orders, []),
  );
  const [restockRequests, setRestockRequests] = useState<RestockRequest[]>(() =>
    readStorage(STORAGE_KEYS.requests, []),
  );
  const [voucherCode, setVoucherCode] = useState<string | null>(() =>
    readStorage(STORAGE_KEYS.voucher, null),
  );

  // Filter states
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState<ProductCategory>('Semua');
  const [sizeFilter, setSizeFilter] = useState<'Semua' | ProductSize>('Semua');
  const [brandFilter, setBrandFilter] = useState('Semua');
  const [sort, setSort] = useState<SortOption>('terbaru');

  // Overlays & modals
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [trackingQuery, setTrackingQuery] = useState('');
  const [toast, setToast] = useState<string | null>(null);

  // Persist to localStorage
  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {}
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {}
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {}
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.requests, JSON.stringify(restockRequests));
    } catch {}
  }, [restockRequests]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.voucher, JSON.stringify(voucherCode));
    } catch {}
  }, [voucherCode]);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (product: Product, size: ProductSize) => {
    const maxStock = product.stock[size] || 1;
    setCart((prev) => {
      const idx = prev.findIndex((i) => i.productId === product.id && i.size === size);
      if (idx >= 0) {
        const nextQty = Math.min(maxStock, prev[idx].quantity + 1);
        const clone = [...prev];
        clone[idx] = { ...clone[idx], quantity: nextQty };
        return clone;
      }
      return [...prev, { productId: product.id, size, quantity: 1 }];
    });
    showToast(`${product.name} (Size ${size}) masuk ke tas`);
  };

  const handleBuyNow = (product: Product, size: ProductSize) => {
    handleAddToCart(product, size);
    setActivePage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleUpdateQuantity = (productId: string, size: ProductSize, delta: number) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    const maxStock = product?.stock[size] || 1;
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.productId !== productId || item.size !== size) return item;
          const next = item.quantity + delta;
          if (next <= 0) return null;
          return { ...item, quantity: Math.min(maxStock, next) };
        })
        .filter((x): x is CartItem => x !== null),
    );
  };

  const handleRemoveItem = (productId: string, size: ProductSize) => {
    setCart((prev) => prev.filter((i) => !(i.productId === productId && i.size === size)));
  };

  const handleToggleWishlist = (productId: string) => {
    const product = PRODUCTS.find((p) => p.id === productId);
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      if (exists) {
        if (product) showToast(`${product.name} dihapus dari favorit`);
        return prev.filter((id) => id !== productId);
      }
      if (product) showToast(`${product.name} disimpan ke favorit`);
      return [...prev, productId];
    });
  };

  const handleResetFilters = () => {
    setSearch('');
    setCategory('Semua');
    setSizeFilter('Semua');
    setBrandFilter('Semua');
    setSort('terbaru');
  };

  const handleCreateOrder = (order: OrderRecord) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setVoucherCode(null);
    showToast(`Pesanan ${order.id} berhasil dibuat`);
  };

  const handleConfirmPayment = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) =>
        o.id === orderId ? { ...o, status: 'menunggu_verifikasi' } : o,
      ),
    );
    showToast(`Konfirmasi bayar ${orderId} terkirim`);
  };

  const handleSubmitRestock = (req: Omit<RestockRequest, 'id' | 'createdAt'>) => {
    const entry: RestockRequest = {
      ...req,
      id: `REQ-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setRestockRequests((prev) => [entry, ...prev]);
    showToast('Permintaan restock tersimpan');
  };

  const handleNavigate = (page: ActivePage) => {
    if (page !== 'pesanan') setTrackingQuery('');
    setActivePage(page);
  };

  const cartCount = getCartCount(cart);
  const featuredProducts = PRODUCTS.filter((p) => p.featured);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFA] text-[#111113]">
      <Navbar
        activePage={activePage}
        onNavigate={handleNavigate}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        onOpenCart={() => setCartOpen(true)}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenSearch={() => setSearchOpen(true)}
        orderCount={orders.length}
      />

      <main className="flex-1">
        {activePage === 'beranda' && (
          <>
            <HeroSection
              featuredProducts={featuredProducts}
              onExploreCatalog={() => {
                document.getElementById('katalog')?.scrollIntoView({ behavior: 'smooth' });
              }}
              onOpenArchive={() => handleNavigate('arsip')}
              onSelectProduct={(p) => setSelectedProduct(p)}
            />

            <CatalogSection
              products={PRODUCTS}
              wishlist={wishlist}
              search={search}
              category={category}
              size={sizeFilter}
              brand={brandFilter}
              sort={sort}
              onSearchChange={setSearch}
              onCategoryChange={setCategory}
              onSizeChange={setSizeFilter}
              onBrandChange={setBrandFilter}
              onSortChange={setSort}
              onResetFilters={handleResetFilters}
              onSelectProduct={(p) => setSelectedProduct(p)}
              onToggleWishlist={handleToggleWishlist}
              onQuickAdd={handleAddToCart}
            />

            {/* Single compact editorial story & packing section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 bg-white border border-zinc-200 items-stretch">
                <div className="lg:col-span-5 overflow-hidden bg-zinc-100">
                  <img
                    src={STORE_PROFILE.packingImage}
                    alt="Proses packing pesanan ZEROONEFOUR"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover max-h-[420px] lg:max-h-none"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 lg:p-12 flex flex-col justify-between gap-6">
                  <div>
                    <p className="text-xs text-zinc-500">
                      Dokumentasi {STORE_PROFILE.handle} · {STORE_PROFILE.collective}
                    </p>
                    <h2 className="mt-2 font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#111113]">
                      Dikurasi teliti, dikemas rapi dengan identitas 014zone.
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-zinc-600 max-w-xl">
                      Setiap pesanan dicek ulang sebelum masuk ke poly mailer hitam eksklusif. Untuk
                      saat ini pembayaran menggunakan QRIS resmi {STORE_PROFILE.qrisMerchant} atau
                      Shopee by Request sembari menunggu pembaruan payment gateway otomatis.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <button
                      type="button"
                      onClick={() => handleNavigate('panduan')}
                      className="h-10 px-5 bg-[#111113] text-white text-sm font-medium rounded-sm hover:bg-zinc-800 inline-flex items-center gap-2"
                    >
                      <span>Lihat Cara Order</span>
                      <ArrowRight className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => handleNavigate('arsip')}
                      className="h-10 px-3 text-sm font-medium text-zinc-700 hover:text-[#111113] underline underline-offset-4"
                    >
                      Buka Arsip Lengkap
                    </button>
                  </div>
                </div>
              </div>
            </section>
          </>
        )}

        {activePage === 'katalog' && (
          <CatalogSection
            products={PRODUCTS}
            wishlist={wishlist}
            search={search}
            category={category}
            size={sizeFilter}
            brand={brandFilter}
            sort={sort}
            onSearchChange={setSearch}
            onCategoryChange={setCategory}
            onSizeChange={setSizeFilter}
            onBrandChange={setBrandFilter}
            onSortChange={setSort}
            onResetFilters={handleResetFilters}
            onSelectProduct={(p) => setSelectedProduct(p)}
            onToggleWishlist={handleToggleWishlist}
            onQuickAdd={handleAddToCart}
            heading="Semua Katalog"
            subheading="Temukan hoodie, sweater rajut, polo, dan longsleeve pilihan ZEROONEFOUR."
          />
        )}

        {activePage === 'arsip' && (
          <ArchiveView requests={restockRequests} onSubmitRequest={handleSubmitRestock} />
        )}

        {activePage === 'panduan' && <GuideView />}

        {activePage === 'pesanan' && (
          <OrderTrackingView
            orders={orders}
            initialSearchId={trackingQuery}
            onConfirmPayment={handleConfirmPayment}
            onGoToCatalog={() => handleNavigate('katalog')}
          />
        )}

        {activePage === 'tentang' && <AboutView />}

        {activePage === 'checkout' && (
          <CheckoutView
            items={cart}
            products={PRODUCTS}
            voucherCode={voucherCode}
            onApplyVoucher={setVoucherCode}
            onBackToCatalog={() => handleNavigate('katalog')}
            onCreateOrder={handleCreateOrder}
            onConfirmPayment={handleConfirmPayment}
            onViewOrderTracking={(orderId) => {
              setTrackingQuery(orderId);
              setActivePage('pesanan');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}
      </main>

      <Footer onNavigate={handleNavigate} />

      {/* Overlays & Drawers */}
      <ProductDetailModal
        product={selectedProduct}
        isWishlisted={selectedProduct ? wishlist.includes(selectedProduct.id) : false}
        onClose={() => setSelectedProduct(null)}
        onAddToCart={handleAddToCart}
        onBuyNow={handleBuyNow}
        onToggleWishlist={handleToggleWishlist}
      />

      <CartDrawer
        open={cartOpen}
        items={cart}
        products={PRODUCTS}
        voucherCode={voucherCode}
        onClose={() => setCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onApplyVoucher={setVoucherCode}
        onCheckout={() => {
          setCartOpen(false);
          setActivePage('checkout');
          window.scrollTo({ top: 0, behavior: 'smooth' });
        }}
      />

      <WishlistDrawer
        open={wishlistOpen}
        products={PRODUCTS}
        wishlistIds={wishlist}
        onClose={() => setWishlistOpen(false)}
        onRemove={handleToggleWishlist}
        onMoveToCart={handleAddToCart}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      <SearchOverlay
        open={searchOpen}
        products={PRODUCTS}
        onClose={() => setSearchOpen(false)}
        onSelectProduct={(p) => setSelectedProduct(p)}
      />

      {/* Toast Feedback */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-5 right-5 z-50 bg-[#111113] text-white px-4 py-3 text-xs sm:text-sm font-medium shadow-xl rounded-sm flex items-center gap-2 animate-fade-in-up max-w-[calc(100vw-2.5rem)]"
        >
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="truncate">{toast}</span>
        </div>
      )}
    </div>
  );
}

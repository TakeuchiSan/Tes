import { RotateCcw, Search } from 'lucide-react';
import type { Product, ProductCategory, ProductSize, SortOption } from '../types/store';
import { filterAndSortProducts } from '../utils/storeLogic';
import { ProductCard } from './ProductCard';

interface CatalogSectionProps {
  products: Product[];
  wishlist: string[];
  search: string;
  category: ProductCategory;
  size: 'Semua' | ProductSize;
  brand: string;
  sort: SortOption;
  onSearchChange: (value: string) => void;
  onCategoryChange: (value: ProductCategory) => void;
  onSizeChange: (value: 'Semua' | ProductSize) => void;
  onBrandChange: (value: string) => void;
  onSortChange: (value: SortOption) => void;
  onResetFilters: () => void;
  onSelectProduct: (product: Product) => void;
  onToggleWishlist: (productId: string) => void;
  onQuickAdd: (product: Product, size: ProductSize) => void;
  heading?: string;
  subheading?: string;
}

const CATEGORIES: ProductCategory[] = ['Semua', 'Hoodie', 'Sweater', 'Polo', 'Longsleeve'];
const SIZES: Array<'Semua' | ProductSize> = ['Semua', 'M', 'L'];

export function CatalogSection({
  products,
  wishlist,
  search,
  category,
  size,
  brand,
  sort,
  onSearchChange,
  onCategoryChange,
  onSizeChange,
  onBrandChange,
  onSortChange,
  onResetFilters,
  onSelectProduct,
  onToggleWishlist,
  onQuickAdd,
  heading = 'Katalog Tersedia',
  subheading = 'Semua stok yang tampil siap dipesan dan dikemas dari kurasi @014zone.',
}: CatalogSectionProps) {
  const brands = ['Semua', ...Array.from(new Set(products.map((p) => p.brand)))];
  const filtered = filterAndSortProducts(products, {
    search,
    category,
    size,
    brand,
    sort,
  });

  const hasActiveFilters =
    search.trim().length > 0 || category !== 'Semua' || size !== 'Semua' || brand !== 'Semua';

  return (
    <section
      id="katalog"
      className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 sm:py-14"
    >
      {/* Section Header */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-zinc-200">
        <div>
          <h2 className="font-display font-bold text-2xl sm:text-3xl tracking-tight text-[#111113]">
            {heading}
          </h2>
          <p className="mt-1.5 text-sm text-zinc-600">{subheading}</p>
        </div>
        <p className="text-xs font-mono text-zinc-500 tabular-nums whitespace-nowrap">
          Menampilkan {filtered.length} dari {products.length} item
        </p>
      </div>

      {/* Filter & Toolbar */}
      <div className="py-5 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        {/* Category Segmented Tabs */}
        <div
          role="tablist"
          aria-label="Filter kategori produk"
          className="flex items-center gap-1 overflow-x-auto pb-1 lg:pb-0"
        >
          {CATEGORIES.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onCategoryChange(cat)}
                className={`px-3.5 py-2 text-xs sm:text-sm font-medium rounded-sm whitespace-nowrap shrink-0 transition-colors ${
                  active
                    ? 'bg-[#111113] text-white'
                    : 'bg-zinc-200/60 text-zinc-700 hover:bg-zinc-200 hover:text-[#111113]'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Controls: Search, Size, Brand, Sort */}
        <div className="flex flex-wrap items-center gap-2.5">
          <div className="relative flex-1 sm:flex-none sm:w-52 min-w-[160px]">
            <Search
              aria-hidden="true"
              className="w-4 h-4 text-zinc-400 absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
            />
            <input
              type="search"
              value={search}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Cari item atau brand..."
              aria-label="Cari produk di katalog"
              className="w-full h-9 pl-9 pr-3 bg-white border border-zinc-300 text-xs sm:text-sm text-[#111113] placeholder:text-zinc-400 rounded-sm focus:outline-none focus:border-[#111113] transition-colors"
            />
          </div>

          <select
            value={size}
            onChange={(e) => onSizeChange(e.target.value as 'Semua' | ProductSize)}
            aria-label="Filter ukuran"
            className="h-9 px-3 bg-white border border-zinc-300 text-xs sm:text-sm text-[#111113] rounded-sm focus:outline-none focus:border-[#111113]"
          >
            {SIZES.map((s) => (
              <option key={s} value={s}>
                {s === 'Semua' ? 'Semua Ukuran' : `Size ${s}`}
              </option>
            ))}
          </select>

          <select
            value={brand}
            onChange={(e) => onBrandChange(e.target.value)}
            aria-label="Filter brand"
            className="h-9 px-3 bg-white border border-zinc-300 text-xs sm:text-sm text-[#111113] rounded-sm focus:outline-none focus:border-[#111113]"
          >
            {brands.map((b) => (
              <option key={b} value={b}>
                {b === 'Semua' ? 'Semua Brand' : b}
              </option>
            ))}
          </select>

          <select
            value={sort}
            onChange={(e) => onSortChange(e.target.value as SortOption)}
            aria-label="Urutkan produk"
            className="h-9 px-3 bg-white border border-zinc-300 text-xs sm:text-sm text-[#111113] rounded-sm focus:outline-none focus:border-[#111113]"
          >
            <option value="terbaru">Pilihan Unggulan</option>
            <option value="harga-rendah">Harga Terendah</option>
            <option value="harga-tinggi">Harga Tertinggi</option>
            <option value="nama">Nama A–Z</option>
          </select>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={onResetFilters}
              className="h-9 px-3 text-xs font-medium text-zinc-600 hover:text-[#111113] inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}
        </div>
      </div>

      {/* Product Grid or Empty State */}
      {filtered.length > 0 ? (
        <div className="mt-2 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-6">
          {filtered.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              isWishlisted={wishlist.includes(product.id)}
              onSelect={onSelectProduct}
              onToggleWishlist={onToggleWishlist}
              onQuickAdd={onQuickAdd}
            />
          ))}
        </div>
      ) : (
        <div className="mt-4 bg-white border border-zinc-200 p-12 text-center">
          <p className="font-display font-semibold text-lg text-[#111113]">
            Tidak ada produk yang cocok
          </p>
          <p className="text-sm text-zinc-500 mt-1.5">
            Coba ganti kata kunci pencarian atau reset filter kategori dan ukuran.
          </p>
          <button
            type="button"
            onClick={onResetFilters}
            className="mt-5 h-10 px-5 bg-[#111113] text-white text-sm font-medium rounded-sm hover:bg-zinc-800 transition-colors"
          >
            Tampilkan Semua Produk
          </button>
        </div>
      )}
    </section>
  );
}

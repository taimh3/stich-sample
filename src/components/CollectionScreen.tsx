import { useState, useMemo } from 'react';
import { Filter, ChevronDown, Check, X } from 'lucide-react';
import { Product, FilterState } from '../types';
import ProductCard from './ProductCard';
import { CATEGORIES_WITH_COUNTS } from '../data';

interface CollectionScreenProps {
  products: Product[];
  genderFilter: 'all' | 'men' | 'women' | 'accessories';
  setGenderFilter: (gender: 'all' | 'men' | 'women' | 'accessories') => void;
  onViewDetails: (productId: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onAddToCartDirect: (product: Product, size: string) => void;
}

export default function CollectionScreen({
  products,
  genderFilter,
  setGenderFilter,
  onViewDetails,
  onToggleWishlist,
  wishlistIds,
  onAddToCartDirect
}: CollectionScreenProps) {
  // Advanced filter states
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [sortOption, setSortOption] = useState<'newest' | 'price-asc' | 'price-desc' | 'popular'>('newest');
  const [maxPrice, setMaxPrice] = useState<number>(6000000);
  
  // Mobile filter drawer state
  const [isFilterDrawerOpen, setIsFilterDrawerOpen] = useState(false);

  // Available filters gathered from products data
  const sizesList = ['XS', 'S', 'M', 'L', 'XL', 'OS', '35', '36', '37', '38', '39'];
  const colorsList = [
    { name: 'Trắng', hex: '#FFFFFF' },
    { name: 'Đen', hex: '#000000' },
    { name: 'Be / Cát / Lạc Đà', hex: '#D2B48C' },
    { name: 'Xám', hex: '#8B8C8E' },
    { name: 'Xanh Chàm / Navy', hex: '#1D2A44' }
  ];

  const handleToggleSize = (size: string) => {
    setSelectedSizes((prev) =>
      prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size]
    );
  };

  const handleToggleColor = (colorName: string) => {
    setSelectedColors((prev) =>
      prev.includes(colorName) ? prev.filter((c) => c !== colorName) : [...prev, colorName]
    );
  };

  const handleClearFilters = () => {
    setSelectedCategory('all');
    setSelectedSizes([]);
    setSelectedColors([]);
    setMaxPrice(6000000);
    setGenderFilter('all');
  };

  // Filtered and sorted products computations
  const filteredProducts = useMemo(() => {
    return products
      .filter((p) => {
        // Gender filter
        if (genderFilter !== 'all') {
          if (genderFilter === 'accessories') {
            return p.category === 'bag' || p.category === 'shoes' || p.category === 'accessories';
          }
          return p.gender === genderFilter || p.gender === 'unisex';
        }
        return true;
      })
      .filter((p) => {
        // Category filter
        if (selectedCategory !== 'all') {
          return p.category === selectedCategory;
        }
        return true;
      })
      .filter((p) => {
        // Sizes filter
        if (selectedSizes.length > 0) {
          return p.sizes.some((sz) => selectedSizes.includes(sz));
        }
        return true;
      })
      .filter((p) => {
        // Colors filter
        if (selectedColors.length > 0) {
          return p.colors.some((c) =>
            selectedColors.some(
              (selColor) =>
                c.name.toLowerCase().includes(selColor.toLowerCase()) ||
                (selColor === 'Trắng' && (c.name.includes('Trắng') || c.name.includes('Kem') || c.name.includes('Sữa'))) ||
                (selColor === 'Đen' && (c.name.includes('Đen') || c.name.includes('Noir'))) ||
                (selColor === 'Be / Cát / Lạc Đà' && (c.name.includes('Be') || c.name.includes('Cát') || c.name.includes('Lạc Đà') || c.name.includes('Cognac') || c.name.includes('Nâu'))) ||
                (selColor === 'Xanh Chàm / Navy' && (c.name.includes('Xanh Chàm') || c.name.includes('Chàm') || c.name.includes('Navy') || c.name.includes('Xanh Khói')))
            )
          );
        }
        return true;
      })
      .filter((p) => {
        // Price slider limit
        return p.price <= maxPrice;
      })
      .sort((a, b) => {
        // Sorting operations
        if (sortOption === 'price-asc') return a.price - b.price;
        if (sortOption === 'price-desc') return b.price - a.price;
        if (sortOption === 'popular') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
        // Default ('newest') sorts by newest items first
        return (b.isNew ? 1 : 0) - (a.isNew ? 1 : 0);
      });
  }, [products, genderFilter, selectedCategory, selectedSizes, selectedColors, maxPrice, sortOption]);

  const activeGenderLabel = useMemo(() => {
    if (genderFilter === 'men') return 'SẢN PHẨM NAM';
    if (genderFilter === 'women') return 'SẢN PHẨM NỮ';
    if (genderFilter === 'accessories') return 'PHỤ KIỆN XA XỈ';
    return 'BỘ SƯU TẬP';
  }, [genderFilter]);

  const FilterContent = () => (
    <div className="flex flex-col gap-8 select-none">
      {/* Category Accordion Item */}
      <div>
        <h4 className="font-sans text-[10px] tracking-[0.2em] font-bold text-indigo-400 uppercase mb-4">Các dòng sản phẩm</h4>
        <div className="flex flex-col gap-2.5">
          {CATEGORIES_WITH_COUNTS.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setSelectedCategory(cat.id)}
              className={`text-left font-sans text-xs tracking-wider uppercase cursor-pointer py-1.5 border-b border-transparent hover:border-white/10 transition-colors flex justify-between items-center ${
                selectedCategory === cat.id ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <span>{cat.name}</span>
              <span className="text-[10px] text-neutral-400 font-normal">
                ({products.filter((p) => cat.id === 'all' ? true : p.category === cat.id).length})
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Gender Accordion Item */}
      <div>
        <h4 className="font-sans text-[10px] tracking-[0.2em] font-bold text-indigo-400 uppercase mb-4">Khách hàng</h4>
        <div className="flex flex-col gap-2">
          {['all', 'men', 'women', 'accessories'].map((g) => (
            <button
              key={g}
              onClick={() => setGenderFilter(g as 'all' | 'men' | 'women' | 'accessories')}
              className={`text-left font-sans text-xs tracking-wider uppercase cursor-pointer py-1 flex items-center gap-2 ${
                genderFilter === g ? 'text-white font-semibold' : 'text-neutral-400 hover:text-white'
              }`}
            >
              <span className={`w-1.5 h-1.5 rounded-full ${genderFilter === g ? 'bg-indigo-400' : 'bg-transparent border border-white/20'}`} />
              {g === 'all' ? 'TẤT CẢ PHÂN PHỔI' : g === 'men' ? 'NAM GIỚI (MENSWEAR)' : g === 'women' ? 'NỮ GIỚI (WOMENSWEAR)' : 'PHỤ KIỆN XA XỈ'}
            </button>
          ))}
        </div>
      </div>

      {/* Sizes matrix */}
      <div>
        <h4 className="font-sans text-[10px] tracking-[0.2em] font-bold text-indigo-400 uppercase mb-4">Size sản phẩm</h4>
        <div className="grid grid-cols-4 gap-1.5">
          {sizesList.map((sz) => {
            const isSelected = selectedSizes.includes(sz);
            return (
              <button
                key={sz}
                onClick={() => handleToggleSize(sz)}
                className={`w-full py-2.5 text-[10px] font-sans font-bold text-center border transition-all cursor-pointer ${
                  isSelected
                    ? 'border-indigo-500 bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 rounded-lg'
                    : 'border-white/10 text-neutral-300 hover:border-white/25 bg-white/5 rounded-lg'
                }`}
              >
                {sz}
              </button>
            );
          })}
        </div>
      </div>

      {/* Color swatches */}
      <div>
        <h4 className="font-sans text-[10px] tracking-[0.2em] font-bold text-indigo-400 uppercase mb-4">Tông màu sắc</h4>
        <div className="flex flex-col gap-3">
          {colorsList.map((c) => {
            const isSelected = selectedColors.includes(c.name);
            return (
              <button
                key={c.name}
                onClick={() => handleToggleColor(c.name)}
                className="flex items-center gap-3 w-full text-left cursor-pointer group"
              >
                <div
                  className={`w-5 h-5 rounded-full border flex items-center justify-center transition-transform group-hover:scale-105 ${
                    c.hex === '#FFFFFF' ? 'border-white/20' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: c.hex }}
                >
                  {isSelected && (
                    <Check size={10} className={'text-indigo-400'} />
                  )}
                </div>
                <span
                  className={`font-sans text-xs tracking-wider ${
                    isSelected ? 'text-white font-semibold' : 'text-neutral-400 group-hover:text-white'
                  }`}
                >
                  {c.name}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Price filter slider */}
      <div>
        <div className="flex justify-between items-center mb-4">
          <h4 className="font-sans text-[10px] tracking-[0.2em] font-bold text-indigo-400 uppercase">Mức giá tối đa</h4>
          <span className="font-sans text-xs font-semibold text-indigo-300 font-mono">
            {maxPrice.toLocaleString('vi-VN')}₫
          </span>
        </div>
        <input
          type="range"
          min={500000}
          max={6000000}
          step={100000}
          value={maxPrice}
          onChange={(e) => setMaxPrice(Number(e.target.value))}
          className="w-full accent-indigo-500 bg-white/10 h-1 cursor-pointer rounded-lg"
        />
        <div className="flex justify-between text-[10px] text-neutral-400 mt-2 font-mono">
          <span>500.000₫</span>
          <span>6.000.000₫</span>
        </div>
      </div>

      {/* Clear button */}
      <button
        onClick={handleClearFilters}
        className="w-full bg-[#1e293b]/70 text-neutral-200 hover:bg-indigo-500 hover:text-white transition-all font-sans font-bold text-[10px] tracking-widest py-3 uppercase border border-white/10 rounded-xl cursor-pointer"
      >
        LÀM SẠCH BỘ LỌC
      </button>
    </div>
  );

  return (
    <div className="pt-28 pb-20 min-h-screen relative z-10 select-none">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Banner Section Header */}
        <div className="flex flex-col border-b border-white/10 pb-6 mb-10 select-none">
          <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 mb-1.5 uppercase">L'ÉLÉGANCE CRÉATIONS</span>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-white uppercase tracking-wide">
            {activeGenderLabel}
          </h2>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mt-3">
            <p className="font-sans text-xs text-neutral-300 max-w-2xl leading-relaxed">
              Những tuyệt phẩm dệt tay xa xỉ, hội tụ trọn vẹn tinh duyên thiết kế tối giản đương đại kết hợp cùng phom dáng kinh điển của L'ÉLÉGANCE Flagship.
            </p>
            <div className="flex items-center gap-2 self-start sm:self-center bg-white/5 border border-white/10 px-3.5 py-2 rounded-xl backdrop-blur-md">
              <label htmlFor="sort-slct" className="font-sans text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Sắp xếp:</label>
              <select
                id="sort-slct"
                value={sortOption}
                onChange={(e) => setSortOption(e.target.value as any)}
                className="font-sans text-xs text-white border-none bg-transparent outline-none cursor-pointer font-semibold uppercase focus:ring-0"
              >
                <option value="newest" className="bg-[#0f172a] text-white">MỚI NHẤT</option>
                <option value="price-asc" className="bg-[#0f172a] text-white">GIÁ TĂNG DẦN</option>
                <option value="price-desc" className="bg-[#0f172a] text-white">GIÁ GIẢM DẦN</option>
                <option value="popular" className="bg-[#0f172a] text-white">BẢO CHẠY NHẤT</option>
              </select>
            </div>
          </div>
        </div>

        {/* Catalog distribution Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Left Column: Fixed Desktop filters */}
          <div className="hidden lg:block lg:col-span-1 border-r border-white/10 pr-6">
            <FilterContent />
          </div>

          {/* Right Column: Dynamic items grid */}
          <div className="lg:col-span-3">
            
            {/* Filter tags summary bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 mb-8 bg-white/5 p-4 border border-white/10 rounded-2xl backdrop-blur-xl">
              <div className="flex items-center gap-2">
                <span className="font-sans text-[10px] font-bold text-neutral-400 tracking-wider uppercase">Kết quả lọc:</span>
                <span className="font-sans text-xs font-semibold text-white font-mono bg-[#0f172a]/60 border border-white/10 px-2.5 py-0.5 rounded-lg shadow-sm">
                  {filteredProducts.length} sản phẩm
                </span>
                {selectedCategory !== 'all' && (
                  <span className="font-sans text-[10px] font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full flex items-center gap-1">
                    Loại: {selectedCategory.toUpperCase()}
                  </span>
                )}
                {selectedSizes.length > 0 && (
                  <span className="font-sans text-[10px] font-semibold text-indigo-300 bg-indigo-500/10 border border-indigo-500/20 px-2.5 py-0.5 rounded-full">
                    Size ({selectedSizes.length})
                  </span>
                )}
              </div>

              {/* Mobile Filter actions trigger button */}
              <button
                onClick={() => setIsFilterDrawerOpen(true)}
                className="lg:hidden flex items-center gap-1 bg-indigo-500 hover:bg-indigo-600 text-white px-4 py-2 font-sans font-bold text-[10px] tracking-widest uppercase cursor-pointer border-none rounded-xl transition-all shadow-md shadow-indigo-500/20"
              >
                <Filter size={10} /> BỘ LỌC
              </button>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-24 select-none">
                <span className="text-neutral-400 font-serif text-3xl font-bold block mb-3">SORRY</span>
                <p className="font-sans text-sm text-neutral-300 mb-6">Không tìm thấy sản phẩm phù hợp với các tiêu chí bộ lọc đã chọn.</p>
                <button
                  onClick={handleClearFilters}
                  className="bg-indigo-500 hover:bg-indigo-600 text-white px-8 py-3.5 text-[10px] tracking-widest font-semibold font-sans transition-all uppercase border-none rounded-xl cursor-pointer"
                >
                  XÓA BỘ LỌC VÀ COI LẠI
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-3 gap-x-6 gap-y-12">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="animate-fade-in">
                    <ProductCard
                      product={product}
                      onViewDetails={onViewDetails}
                      onToggleWishlist={onToggleWishlist}
                      isWishlisted={wishlistIds.includes(product.id)}
                      onAddToCartDirect={onAddToCartDirect}
                    />
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

      </div>

      {/* Mobile filter drawer overlay panel */}
      {isFilterDrawerOpen && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-md flex justify-end lg:hidden animate-fade-in">
          <div className="bg-[#0f172a]/90 backdrop-blur-2xl w-4/5 max-w-sm h-full flex flex-col p-6 shadow-2xl relative border-l border-white/10 text-white">
            <div className="flex justify-between items-center pb-4 border-b border-white/10 mb-6">
              <span className="font-serif text-sm font-bold tracking-wider text-white uppercase">BỘ LỌC TỐI GIẢN</span>
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="p-1 px-2.5 text-neutral-400 hover:text-white cursor-pointer uppercase font-sans text-xs font-bold"
              >
                X
              </button>
            </div>
            
            <div className="flex-1 overflow-y-auto pr-1 hide-scrollbar">
              <FilterContent />
            </div>

            <div className="mt-6 pt-4 border-t border-white/10">
              <button
                onClick={() => setIsFilterDrawerOpen(false)}
                className="w-full bg-indigo-500 hover:bg-indigo-650 text-white py-3.5 font-sans font-bold text-xs tracking-widest uppercase border-none rounded-xl cursor-pointer"
              >
                ÁP DỤNG & XEM ({filteredProducts.length}) SẢN PHẨM
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

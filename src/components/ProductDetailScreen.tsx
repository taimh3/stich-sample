import { useState, useMemo } from 'react';
import { Heart, ShoppingBag, Plus, Minus, ChevronDown, ChevronUp, Star, ArrowLeft, RefreshCw, Box } from 'lucide-react';
import { Product, ColorOption } from '../types';
import RelatedItems from './RelatedItems';

interface ProductDetailScreenProps {
  product: Product;
  allProducts: Product[];
  onBackToCollection: () => void;
  onAddToCart: (product: Product, size: string, color: ColorOption, quantity: number) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  wishlistIds: string[];
  onViewDetails: (productId: string) => void;
}

export default function ProductDetailScreen({
  product,
  allProducts,
  onBackToCollection,
  onAddToCart,
  onToggleWishlist,
  isWishlisted,
  wishlistIds,
  onViewDetails
}: ProductDetailScreenProps) {
  // Gallery state
  const [activeImageIndex, setActiveImageIndex] = useState(0);

  // Selector choices states
  const [selectedColor, setSelectedColor] = useState<ColorOption>(product.colors[0]);
  const [selectedSize, setSelectedSize] = useState<string>(product.sizes[0] || 'S');
  const [quantity, setQuantity] = useState(1);

  // Accordion drawer states
  const [openSection, setOpenSection] = useState<'details' | 'care' | 'shipping' | 'reviews' | null>('details');

  const toggleSection = (section: 'details' | 'care' | 'shipping' | 'reviews') => {
    setOpenSection(openSection === section ? null : section);
  };

  const handleIncrement = () => setQuantity((q) => q + 1);
  const handleDecrement = () => setQuantity((q) => Math.max(1, q - 1));

  const handleAddClick = () => {
    if (!product.inStock) return;
    onAddToCart(product, selectedSize, selectedColor, quantity);
    // Custom notification state can be handled in App context
  };

  // Mock luxury customer reviews matching fashion context
  const reviews = useMemo(() => [
    {
      author: 'Nguyễn Minh H.',
      rating: 5,
      date: '12/05/2026',
      content: 'Chất vải lụa tơ tằm nguyên bản cực tốt, phom sờ siêu đứng và mướt tay, mặc vào mát mẻ và tôn dáng khôn tả. Dịch vụ gói hộp quà thêu sáp thật trang trọng, xứng đáng thương hiệu xa xỉ bậc nhất.'
    },
    {
      author: 'Thảo Trang Tr.',
      rating: 5,
      date: '28/04/2026',
      content: 'Giao hàng siêu tốc trong vòng 1 tiếng rưỡi tại quận 3. Đường kim mũi chỉ rất đều và giấu chỉ tinh tế chuẩn may đo. Sẽ ủng hộ thêm đầm Silk Midi đợt sau.'
    },
    {
      author: 'David N.',
      rating: 4,
      date: '10/04/2026',
      content: 'Elegant layout and solid tailored shoulders. A masterpiece for minimalist wardrobe. Highly recommended.'
    }
  ], []);

  return (
    <div className="pt-24 pb-16 bg-transparent min-h-screen relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Navigation Breadcrumbs bar */}
        <div className="py-4 border-b border-white/10 flex items-center justify-between mb-8 select-none">
          <button
            onClick={onBackToCollection}
            className="group flex items-center gap-2 font-sans text-[10px] tracking-widest font-bold text-neutral-400 hover:text-white hover:underline cursor-pointer border-none bg-transparent uppercase"
          >
            <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
            VỀ BỘ SƯU TẬP
          </button>
          
          <div className="hidden sm:flex gap-1.5 items-center font-sans text-[10px] text-neutral-400 tracking-wider">
            <span>L'ÉLÉGANCE</span>
            <span>/</span>
            <span className="uppercase">{product.category}</span>
            <span>/</span>
            <span className="text-white font-semibold truncate uppercase max-w-[150px]">{product.name}</span>
          </div>
        </div>

        {/* Primary details content blocks split */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start mb-16">
          
          {/* Left: Swapping Gallery block (takes 7 cols) */}
          <div className="lg:col-span-7 grid grid-cols-1 md:grid-cols-12 gap-4">
            
            {/* Column 1: Vertical list of thumbs - Desktop only */}
            <div className="hidden md:flex md:col-span-2 flex-col gap-3 select-none">
              {product.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`aspect-[3/4] w-full overflow-hidden bg-white/5 border relative transition-all rounded-xl ${
                    activeImageIndex === idx ? 'border-indigo-400 opacity-100 scale-95' : 'border-transparent opacity-60 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt={`Thumb ${idx}`} className="w-full h-full object-cover rounded-xl" />
                </button>
              ))}
            </div>

            {/* Column 2: Large primary zoom viewer photo */}
            <div className="md:col-span-10 relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 rounded-2xl shadow-2xl flex items-center justify-center p-1 backdrop-blur-md">
              <img
                src={product.images[activeImageIndex] || product.images[0]}
                alt={product.name}
                className="w-full h-full object-cover transition-all rounded-xl"
              />
              
              {/* Floating badges on top corner */}
              <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
                {!product.inStock && (
                  <span className="bg-[#0f172a]/95 text-white border border-white/15 font-sans font-bold text-[9px] tracking-widest px-3 py-1.5 uppercase rounded shadow-lg">
                    HẾT HÀNG TẬM THỜI
                  </span>
                )}
                {product.inStock && product.isNew && (
                  <span className="bg-indigo-500 text-white font-sans font-bold text-[9px] tracking-widest px-3 py-1.5 uppercase rounded shadow-lg shadow-indigo-500/30">
                    HÀNG MỚI
                  </span>
                )}
              </div>
            </div>

            {/* Micro thumbnail slider indicator for Mobile */}
            <div className="flex md:hidden gap-2 items-center justify-center py-2 select-none">
              {product.images.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`w-2 h-2 rounded-full transition-all ${
                    activeImageIndex === idx ? 'bg-[#818cf8] w-4' : 'bg-neutral-600'
                  }`}
                  aria-label={`Slide ${idx}`}
                />
              ))}
            </div>
          </div>

          {/* Right: Specifications choice controls (takes 5 cols) */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            
            {/* Title & Price header */}
            <div className="select-none">
              <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 block mb-1 uppercase">AUTHENTIC COUTURE</span>
              <h1 className="font-serif text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide leading-tight mb-2.5">
                {product.name}
              </h1>
              
              {/* Luxury rating star */}
              <div className="flex items-center gap-1.5 mb-3.5">
                <div className="flex text-amber-400">
                  {[1, 2, 3, 4, 5].map((s) => (
                    <Star key={s} size={11} fill="currentColor" stroke="none" />
                  ))}
                </div>
                <span className="font-sans text-[10px] text-neutral-300 font-semibold tracking-wider">
                  4.8 STARS (3 KIỆT TÁC ĐÁNH GIÁ VIP)
                </span>
              </div>

              <div className="flex items-baseline gap-3">
                <span className="font-sans text-xl sm:text-2xl font-bold text-indigo-300 font-mono tracking-wide">
                  {product.price.toLocaleString('vi-VN')}₫
                </span>
                <span className="font-sans text-[10px] text-neutral-400 tracking-wider">
                  ĐÃ BAO GỒM THUẾ VAT 8%
                </span>
              </div>
            </div>

            {/* Description intro */}
            <p className="font-sans text-xs text-neutral-300 leading-relaxed border-b border-white/10 pb-5">
              {product.description}
            </p>

            {/* Colors Choice segment */}
            <div className="select-none">
              <div className="flex justify-between items-center mb-2.5">
                <span className="font-sans text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                  Màu sắc:
                </span>
                <span className="font-sans text-xs text-indigo-300 font-semibold uppercase">
                  {selectedColor.name}
                </span>
              </div>
              
              <div className="flex gap-3">
                {product.colors.map((color) => {
                  const isSelected = selectedColor.name === color.name;
                  return (
                    <button
                      key={color.name}
                      onClick={() => setSelectedColor(color)}
                      className={`w-8 h-8 rounded-full border flex items-center justify-center transition-all cursor-pointer ${
                        isSelected ? 'border-indigo-500 scale-110 ring-2 ring-indigo-500/20' : 'border-white/20 hover:border-white/40'
                      }`}
                      title={color.name}
                    >
                      <span
                        className="w-5 h-5 rounded-full block border border-white/10"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size Choice segment */}
            <div className="select-none">
              <div className="flex justify-between items-center mb-2.5">
                <span className="font-sans text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                  Kích Thước (Size)
                </span>
                <button
                  type="button"
                  onClick={() => toggleSection('care')}
                  className="font-sans text-[10px] font-bold text-indigo-400 hover:text-indigo-300 cursor-pointer uppercase border-none bg-transparent"
                >
                  Hướng dẫn chọn size
                </button>
              </div>

              <div className="flex gap-2">
                {product.sizes.map((sz) => {
                  const isSelected = selectedSize === sz;
                  return (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`w-12 h-11 text-xs font-sans font-bold flex items-center justify-center transition-all border cursor-pointer ${
                        isSelected
                          ? 'border-indigo-500 bg-indigo-500 text-white shadow-lg shadow-indigo-500/20 rounded-lg'
                          : 'border-white/10 text-neutral-300 hover:border-white/30 bg-white/5 rounded-lg'
                      }`}
                    >
                      {sz}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Quantity select counter */}
            {product.inStock && (
              <div className="select-none flex flex-col gap-2.5">
                <span className="font-sans text-[10px] font-bold text-neutral-400 tracking-wider uppercase">
                  Số lượng (Quantity)
                </span>
                <div className="flex items-center border border-white/10 bg-white/5 rounded-lg w-32 justify-between">
                  <button
                    onClick={handleDecrement}
                    className="p-2.5 text-neutral-400 hover:text-white cursor-pointer"
                    disabled={quantity <= 1}
                  >
                    <Minus size={12} />
                  </button>
                  <span className="font-semibold text-white text-xs font-mono">{quantity}</span>
                  <button onClick={handleIncrement} className="p-2.5 text-neutral-400 hover:text-white cursor-pointer">
                    <Plus size={12} />
                  </button>
                </div>
              </div>
            )}

            {/* CTAs main buttons group */}
            <div className="flex gap-3.5 mt-2">
              <button
                onClick={handleAddClick}
                disabled={!product.inStock}
                className={`flex-1 py-4 font-sans font-bold text-xs tracking-widest uppercase flex items-center justify-center gap-2 border border-white/5 transition-all cursor-pointer ${
                  product.inStock
                    ? 'bg-indigo-500 hover:bg-indigo-600 text-white rounded-xl shadow-lg shadow-indigo-500/20'
                    : 'bg-white/5 text-neutral-500 rounded-xl cursor-not-allowed'
                }`}
              >
                <ShoppingBag size={14} />
                {product.inStock ? 'THÊM VÀO GIỎ HÀNG' : 'HẾT HÀNG TẠM THỜI'}
              </button>

              <button
                onClick={() => onToggleWishlist(product)}
                className={`w-14 border flex items-center justify-center transition-all cursor-pointer ${
                  isWishlisted
                    ? 'border-red-500/30 text-red-500 bg-red-500/10 rounded-xl'
                    : 'border-white/10 text-neutral-400 bg-white/5 hover:border-white/30 hover:text-white rounded-xl'
                }`}
                title={isWishlisted ? 'Xoá khỏi danh sách yêu thích' : 'Lưu vào danh sách yêu thích'}
              >
                <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} />
              </button>
            </div>

            {/* Guarantee banners */}
            <div className="grid grid-cols-2 gap-4 border-t border-b border-neutral-100 py-4 font-sans text-[10px] text-neutral-400 uppercase select-none">
              <div className="flex items-center gap-2">
                <Box size={14} className="text-[#c5a059]" />
                <span>Bao gói hộp quà vân sáp cao cấp</span>
              </div>
              <div className="flex items-center gap-2">
                <RefreshCw size={14} className="text-[#c5a059]" />
                <span>Đổi sản phẩm dễ dàng trong 15 ngày</span>
              </div>
            </div>

            {/* Accordion list box */}
            <div className="space-y-1 mt-2">
              
              {/* Spec list accordion */}
              <div className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md overflow-hidden shadow-md">
                <button
                  type="button"
                  onClick={() => toggleSection('details')}
                  className="w-full p-4 text-left flex justify-between items-center font-serif text-xs font-bold text-white uppercase cursor-pointer"
                >
                  <span>CHI TIẾT SẢN PHẨM & FORM DÁNG</span>
                  {openSection === 'details' ? <ChevronUp size={14} className="text-indigo-400" /> : <ChevronDown size={14} />}
                </button>
                {openSection === 'details' && (
                  <div className="p-4 pt-0 border-t border-white/10 text-neutral-300 bg-transparent font-sans text-xs leading-relaxed py-3.5">
                    <ul className="list-disc pl-4 space-y-1.5 pt-2">
                      {product.details.map((dt, i) => (
                        <li key={i}>{dt}</li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Material guide care accordion */}
              <div className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md overflow-hidden shadow-md">
                <button
                  type="button"
                  onClick={() => toggleSection('care')}
                  className="w-full p-4 text-left flex justify-between items-center font-serif text-xs font-bold text-white uppercase cursor-pointer"
                >
                  <span>CÁCH BẢO QUẢN THỜI TRANG XA XỈ</span>
                  {openSection === 'care' ? <ChevronUp size={14} className="text-indigo-400" /> : <ChevronDown size={14} />}
                </button>
                {openSection === 'care' && (
                  <div className="p-4 pt-0 border-t border-white/10 text-neutral-300 bg-transparent font-sans text-xs leading-relaxed py-3.5">
                    <p className="mb-2 font-semibold text-white uppercase">Hướng dẫn của thợ lành nghề:</p>
                    <p>{product.stylingTips}</p>
                    <div className="bg-amber-500/5 border border-amber-500/20 p-3.5 mt-3 font-semibold text-amber-300 uppercase text-[10px] rounded-xl leading-relaxed">
                      KHUYÊN DÙNG: KHÔNG GIẶT VỚI CHẤT TẨY MẠNH. KHÔNG PHƠI TRỰC TIẾP DƯỚI NẮNG GAY GẮT ĐỂ GIỮ ÁNH SỢI TỰ NHIÊN.
                    </div>
                  </div>
                )}
              </div>

              {/* Shipping info accordion */}
              <div className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md overflow-hidden shadow-md">
                <button
                  type="button"
                  onClick={() => toggleSection('shipping')}
                  className="w-full p-4 text-left flex justify-between items-center font-serif text-xs font-bold text-white uppercase cursor-pointer"
                >
                  <span>DỊCH VỤ VẬN CHUYỂN & GIAO VIP</span>
                  {openSection === 'shipping' ? <ChevronUp size={14} className="text-indigo-400" /> : <ChevronDown size={14} />}
                </button>
                {openSection === 'shipping' && (
                  <div className="p-4 pt-0 border-t border-white/10 text-neutral-300 bg-transparent font-sans text-xs leading-relaxed py-3.5">
                    <p>{product.shippingInfo}</p>
                    <p className="mt-2 text-white">
                      Hỗ trợ giao hàng nhanh nội thành Hà Nội & TP. HCM trong vòng 2 giờ (Vui lòng chọn Hoả Tốc).
                    </p>
                  </div>
                )}
              </div>

              {/* Reviews rating accordion */}
              <div className="border border-white/10 rounded-2xl bg-white/5 backdrop-blur-md overflow-hidden shadow-md">
                <button
                  type="button"
                  onClick={() => toggleSection('reviews')}
                  className="w-full p-4 text-left flex justify-between items-center font-serif text-xs font-bold text-white uppercase cursor-pointer"
                >
                  <span>ĐÁNH GIÁ THỰC TẾ VIP ({reviews.length})</span>
                  {openSection === 'reviews' ? <ChevronUp size={14} className="text-indigo-400" /> : <ChevronDown size={14} />}
                </button>
                {openSection === 'reviews' && (
                  <div className="p-4 pt-0 border-t border-white/10 text-neutral-300 bg-transparent font-sans text-xs flex flex-col gap-4 py-3.5 divide-y divide-white/10">
                    {reviews.map((rv, i) => (
                      <div key={i} className="pt-3.5 first:pt-0">
                        <div className="flex justify-between items-center mb-1.5 font-sans text-[10px]">
                          <strong className="text-white font-semibold uppercase">{rv.author}</strong>
                          <span className="text-neutral-400 font-mono">{rv.date}</span>
                        </div>
                        <div className="flex text-amber-400 mb-2 font-mono">
                          {Array.from({ length: rv.rating }).map((_, st) => (
                            <Star key={st} size={10} fill="currentColor" stroke="none" />
                          ))}
                        </div>
                        <p className="text-neutral-300 leading-relaxed font-sans">{rv.content}</p>
                      </div>
                    ))}
                  </div>
                )}
              </div>

            </div>

          </div>
        </div>

        {/* Related suggestions block */}
        <RelatedItems
          currentCategory={product.category}
          currentProductId={product.id}
          allProducts={allProducts}
          onViewDetails={onViewDetails}
          onToggleWishlist={onToggleWishlist}
          wishlistIds={wishlistIds}
          onAddToCartDirect={(p, size) => onAddToCart(p, size, p.colors[0], 1)}
        />

      </div>
    </div>
  );
}

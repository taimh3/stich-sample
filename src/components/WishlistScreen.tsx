import { Heart, ShoppingBag, ArrowLeft } from 'lucide-react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface WishlistScreenProps {
  wishlistItems: Product[];
  onBackToShopping: () => void;
  onViewDetails: (productId: string) => void;
  onToggleWishlist: (product: Product) => void;
  onAddToCartDirect: (product: Product, size: string) => void;
}

export default function WishlistScreen({
  wishlistItems,
  onBackToShopping,
  onViewDetails,
  onToggleWishlist,
  onAddToCartDirect
}: WishlistScreenProps) {
  return (
    <div className="pt-28 pb-16 min-h-[90vh]">
      <div className="max-w-7xl mx-auto px-6 sm:px-8">
        
        {/* Navigation back and title */}
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center border-b border-neutral-100 pb-6 mb-10 gap-4">
          <div>
            <button
              onClick={onBackToShopping}
              className="group flex items-center gap-2 font-sans text-[10px] tracking-widest font-bold text-neutral-400 hover:text-black hover:underline cursor-pointer border-none bg-transparent mb-2.5 uppercase"
            >
              <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
              QUAY LẠI MUA SẮM
            </button>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-black uppercase tracking-wide">
              DANH SÁCH YÊU THÍCH ({wishlistItems.length})
            </h2>
          </div>
          <p className="font-sans text-xs text-neutral-500 max-w-sm sm:text-right">
            Nơi lưu giữ những tuyệt phẩm thời trang bạn tâm đắc nhất. Đừng chần chừ sở hữu trước khi hết hàng.
          </p>
        </div>

        {/* Wishlist Items grid */}
        {wishlistItems.length === 0 ? (
          <div className="flex flex-col justify-center items-center py-20 text-center select-none gap-5">
            <Heart size={56} className="text-neutral-300 stroke-[1.2]" />
            <h4 className="font-serif text-sm font-bold tracking-wider text-black">DANH SÁCH LƯU TRỮ ĐANG TRỐNG...</h4>
            <p className="font-sans text-xs text-neutral-400 max-w-sm leading-relaxed">
              Dành chút thời gian lướt qua bộ sưu tập váy đầm, lụa, áo măng tô hay phụ kiện tinh tế của chúng tôi để tìm kiếm tình yêu đầu tiên của bạn.
            </p>
            <button
              onClick={onBackToShopping}
              className="bg-black text-white px-8 py-3.5 text-[10px] tracking-widest font-semibold font-sans hover:bg-neutral-800 transition-all uppercase"
            >
              KHÁM PHÁ CÁC SẢN PHẨM MỚI
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
            {wishlistItems.map((product) => (
              <div key={product.id} className="relative animate-fade-in animate-duration-300">
                <ProductCard
                  product={product}
                  onViewDetails={onViewDetails}
                  onToggleWishlist={onToggleWishlist}
                  isWishlisted={true}
                  onAddToCartDirect={onAddToCartDirect}
                />
              </div>
            ))}
          </div>
        )}

      </div>
    </div>
  );
}

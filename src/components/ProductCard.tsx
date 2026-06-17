import React from 'react';
import { Heart, ShoppingBag } from 'lucide-react';
import { Product } from '../types';

interface ProductCardProps {
  product: Product;
  onViewDetails: (productId: string) => void;
  onToggleWishlist: (product: Product) => void;
  isWishlisted: boolean;
  onAddToCartDirect?: (product: Product, size: string) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
  onToggleWishlist,
  isWishlisted,
  onAddToCartDirect
}: ProductCardProps) {
  const formattedPrice = `${product.price.toLocaleString('vi-VN')}₫`;

  return (
    <div className="group flex flex-col h-full selector-product-card relative">
      {/* Product Image and Hover Actions */}
      <div className="relative aspect-[3/4] w-full overflow-hidden bg-white/5 border border-white/10 rounded-2xl flex items-center justify-center p-1 shadow-md backdrop-blur-md">
        <img
          src={product.images[0]}
          alt={product.name}
          className="w-full h-full object-cover rounded-xl transition-transform duration-700 ease-out group-hover:scale-105"
          onClick={() => onViewDetails(product.id)}
          style={{ cursor: 'pointer' }}
          loading="lazy"
        />

        {/* Status Badges */}
        <div className="absolute top-4 left-4 flex flex-col gap-2 pointer-events-none">
          {!product.inStock && (
            <span className="bg-[#0f172a]/95 text-white border border-white/15 font-sans font-semibold text-[9px] tracking-widest px-2.5 py-1 uppercase rounded scale-95 origin-left shadow-lg">
              HẾT HÀNG
            </span>
          )}
          {product.inStock && product.isNew && (
            <span className="bg-indigo-500 text-white font-sans font-semibold text-[9px] tracking-widest px-2.5 py-1 uppercase rounded shadow-lg shadow-indigo-500/30">
              HÀNG MỚI
            </span>
          )}
          {product.inStock && product.isBestSeller && (
            <span className="bg-amber-500 text-white font-sans font-semibold text-[9px] tracking-widest px-2.5 py-1 uppercase rounded shadow-lg shadow-amber-500/30">
              BÁN CHẠY
            </span>
          )}
        </div>

        {/* Wishlist Icon (Top Right) */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            onToggleWishlist(product);
          }}
          className={`absolute top-4 right-4 w-9 h-9 bg-[#0f172a]/80 backdrop-blur-md rounded-full flex items-center justify-center border border-white/10 transition-all shadow-lg shadow-black/35 hover:scale-110 active:scale-95 ${
            isWishlisted ? 'text-red-500 border-red-500/20' : 'text-neutral-300 hover:text-white'
          }`}
          aria-label={isWishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          <Heart size={16} fill={isWishlisted ? 'currentColor' : 'none'} strokeWidth={1.5} />
        </button>

        {/* Desktop Quick View & Add-to-cart Buttons (Bottom Hover Slide) */}
        <div className="absolute bottom-4 left-0 right-0 px-4 opacity-0 translate-y-3 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-300 flex flex-col gap-2 z-10">
          {product.inStock ? (
            <div className="flex gap-1 bg-[#0f172a]/90 backdrop-blur-md p-1.5 border border-white/10 rounded-xl relative z-10 text-white">
              <span className="text-[9px] font-sans font-bold tracking-widest text-neutral-400 self-center px-1">QUICK ADD:</span>
              <div className="flex gap-1 flex-wrap justify-end ml-auto">
                {product.sizes.map((sz) => (
                  <button
                    key={sz}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (onAddToCartDirect) {
                        onAddToCartDirect(product, sz);
                      } else {
                        onViewDetails(product.id);
                      }
                    }}
                    className="w-7 h-7 text-[10px] sm:text-xs font-sans font-semibold bg-white/5 hover:bg-indigo-500 hover:text-white transition-colors border border-white/10 rounded-lg text-white/90"
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            <button
              onClick={() => onViewDetails(product.id)}
              className="w-full bg-white/10 text-white py-2.5 border border-white/10 font-sans font-semibold text-[10px] tracking-widest hover:bg-[#818cf8] hover:text-white transition-all rounded-xl uppercase"
            >
              LIÊN HỆ ĐẶT HÀNG
            </button>
          )}
          
          <button
            onClick={() => onViewDetails(product.id)}
            className="w-full bg-indigo-500/80 hover:bg-indigo-600 text-white py-2.5 font-sans font-semibold text-[10px] tracking-widest transition-all rounded-xl shadow-lg shadow-indigo-500/15 uppercase cursor-pointer"
          >
            XEM CHI TIẾT
          </button>
        </div>
      </div>

      {/* Product Information */}
      <div className="mt-4 flex flex-col select-none">
        <h4
          onClick={() => onViewDetails(product.id)}
          className="font-sans text-xs tracking-wider text-neutral-200 hover:text-white hover:underline cursor-pointer font-semibold uppercase leading-tight line-clamp-1 transition-colors"
        >
          {product.name}
        </h4>
        <div className="flex items-center gap-2 mt-1.5">
          <span className="font-sans text-xs font-semibold text-[#818cf8] tracking-wide">
            {formattedPrice}
          </span>
          {product.colors.length > 1 && (
            <div className="flex gap-1 ml-auto">
              {product.colors.map((c) => (
                <span
                  key={c.name}
                  className="w-2.5 h-2.5 rounded-full border border-white/20"
                  style={{ backgroundColor: c.hex }}
                  title={c.name}
                />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

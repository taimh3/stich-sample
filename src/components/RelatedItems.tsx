import React from 'react';
import { Product } from '../types';
import ProductCard from './ProductCard';

interface RelatedItemsProps {
  currentCategory: string;
  currentProductId: string;
  allProducts: Product[];
  onViewDetails: (productId: string) => void;
  onToggleWishlist: (product: Product) => void;
  wishlistIds: string[];
  onAddToCartDirect: (product: Product, size: string) => void;
}

export default function RelatedItems({
  currentCategory,
  currentProductId,
  allProducts,
  onViewDetails,
  onToggleWishlist,
  wishlistIds,
  onAddToCartDirect
}: RelatedItemsProps) {
  // Let's filter products matching the same category, or list up to 4 other best seller products
  let related = allProducts.filter((p) => p.id !== currentProductId && p.category === currentCategory);

  if (related.length === 0) {
    // Fallback to general best sellers or new products
    related = allProducts.filter((p) => p.id !== currentProductId).slice(0, 4);
  } else {
    // Fill up to 4 products if there are less than 4 matching categories
    if (related.length < 4) {
      const extra = allProducts.filter((p) => p.id !== currentProductId && p.category !== currentCategory).slice(0, 4 - related.length);
      related = [...related, ...extra];
    }
  }

  // Slice to limit output to exactly 4 items
  const finalRelated = related.slice(0, 4);

  return (
    <section className="py-16 border-t border-white/10 bg-transparent relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-10 select-none">
          <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 block mb-2.5 uppercase">L'ÉLÉGANCE SUGGESTS</span>
          <h3 className="font-serif text-xl sm:text-2xl font-bold text-white uppercase tracking-wide">
            CÓ THỂ BẠN CŨNG YÊU THÍCH
          </h3>
          <p className="font-sans text-xs text-neutral-300 mt-2">
            Những mảnh ghép hoàn hảo để hoàn thiện tổng thể phong cách lôi cuốn của riêng bạn.
          </p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-10">
          {finalRelated.map((product) => (
            <div key={product.id}>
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
      </div>
    </section>
  );
}

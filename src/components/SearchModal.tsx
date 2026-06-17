import { useState, useEffect, useRef } from 'react';
import { X, Search } from 'lucide-react';
import { Product } from '../types';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  products: Product[];
  onSelectProduct: (productId: string) => void;
}

export default function SearchModal({ isOpen, onClose, products, onSelectProduct }: SearchModalProps) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<Product[]>([]);
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 100);
    } else {
      setQuery('');
      setResults([]);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!query.trim()) {
      setResults([]);
      return;
    }
    const cleanQuery = query.toLowerCase().trim();
    const filtered = products.filter(
      (p) =>
        p.name.toLowerCase().includes(cleanQuery) ||
        p.description.toLowerCase().includes(cleanQuery) ||
        p.details.some((detail) => detail.toLowerCase().includes(cleanQuery))
    );
    setResults(filtered);
  }, [query, products]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/40 backdrop-blur-md flex justify-center items-start animate-fade-in">
      <div className="bg-white w-full max-h-[85vh] overflow-y-auto pb-10 border-b border-black/10 shadow-2xl">
        <div className="max-w-4xl mx-auto px-6 sm:px-8 pt-10">
          
          {/* Header block with search form */}
          <div className="flex justify-between items-center pb-6 border-b border-neutral-200">
            <h3 className="font-serif text-lg font-bold tracking-[0.15em] text-black">TÌM KIẾM SẢN PHẨM</h3>
            <button
              onClick={onClose}
              className="p-2 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
              aria-label="Close search"
            >
              <X size={20} />
            </button>
          </div>

          <div className="mt-8 flex gap-4 items-center bg-neutral-50 px-4 py-3.5 border border-neutral-200">
            <Search className="text-neutral-400" size={20} />
            <input
              ref={inputRef}
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Nhập chất liệu, tên sản phẩm hoặc kiểu dáng cần tìm..."
              className="bg-transparent border-none outline-none focus:ring-0 text-sm w-full font-sans"
            />
            {query && (
              <button
                onClick={() => setQuery('')}
                className="text-xs font-sans font-semibold text-neutral-400 hover:text-black hover:underline uppercase"
              >
                XÓA
              </button>
            )}
          </div>

          {/* Prompt/Results list */}
          <div className="mt-8">
            {query.trim() === '' ? (
              <div>
                <span className="font-sans text-[10px] tracking-[0.2em] font-bold text-neutral-400 block mb-4 uppercase">Từ khóa tìm kiếm phổ biến</span>
                <div className="flex gap-2.5 flex-wrap">
                  {['Lụa tơ tằm', 'Sơ mi', 'Quần ống rộng', 'Blazer', 'Da thật', 'Màu lạc đà'].map((term) => (
                    <button
                      key={term}
                      onClick={() => setQuery(term)}
                      className="px-4 py-2 border border-neutral-200 text-xs text-neutral-600 hover:border-black hover:text-black transition-colors font-sans"
                    >
                      {term}
                    </button>
                  ))}
                </div>
              </div>
            ) : results.length > 0 ? (
              <div>
                <span className="font-sans text-[10px] tracking-[0.2em] font-bold text-neutral-400 block mb-6 uppercase">
                  Tìm thấy {results.length} kết quả phù hợp
                </span>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
                  {results.slice(0, 6).map((product) => (
                    <div
                      key={product.id}
                      onClick={() => {
                        onSelectProduct(product.id);
                        onClose();
                      }}
                      className="flex gap-4 p-2 hover:bg-neutral-50 cursor-pointer border border-transparent hover:border-neutral-200 transition-all"
                    >
                      <div className="w-16 aspect-[3/4] bg-neutral-100 flex-shrink-0">
                        <img
                          src={product.images[0]}
                          alt={product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex flex-col justify-center">
                        <h4 className="font-sans text-xs font-semibold text-neutral-900 group-hover:text-black uppercase leading-snug line-clamp-1">
                          {product.name}
                        </h4>
                        <span className="font-sans text-xs text-neutral-500 font-semibold mt-1">
                          {product.price.toLocaleString('vi-VN')}₫
                        </span>
                        <span className="text-[10px] font-sans text-neutral-400 mt-0.5 capitalize">
                          {product.category} · {product.gender === 'women' ? 'Nữ' : product.gender === 'men' ? 'Nam' : 'Unisex'}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="text-center py-12">
                <p className="font-sans text-sm text-neutral-500">Khách hàng thông thái thân mến, không tìm thấy sản phẩm nào khớp với tìm kiếm này.</p>
                <p className="font-sans text-xs text-neutral-400 mt-1">Xin vui lòng điều chỉnh từ khoá (e.g. "lụa", "blazer", "quần").</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

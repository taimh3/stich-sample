import { useState, useEffect } from 'react';
import { ShoppingBag, ArrowRight, Heart, Sparkles, Check, Info } from 'lucide-react';
import { Product, CartItem, ColorOption, Screen } from './types';
import { PRODUCTS } from './data';

import Header from './components/Header';
import Footer from './components/Footer';
import FeaturedCategories from './components/FeaturedCategories';
import SearchModal from './components/SearchModal';
import CartSidebar from './components/CartSidebar';
import CollectionScreen from './components/CollectionScreen';
import ProductDetailScreen from './components/ProductDetailScreen';
import WishlistScreen from './components/WishlistScreen';
import CheckoutScreen from './components/CheckoutScreen';

export default function App() {
  // Navigation Routing states
  const [currentScreen, setScreen] = useState<Screen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [genderFilter, setGenderFilter] = useState<'all' | 'men' | 'women' | 'accessories'>('all');

  // E-commerce states
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [wishlistItems, setWishlistItems] = useState<Product[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);

  // Elegant notifications banner state
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Auto-clear toast banner
  useEffect(() => {
    if (notification) {
      const t = setTimeout(() => setNotification(null), 4000);
      return () => clearTimeout(t);
    }
  }, [notification]);

  const showNotification = (message: string, type: 'success' | 'info' = 'success') => {
    setNotification({ message, type });
  };

  // Cart operations
  const handleAddToCart = (product: Product, size: string, color: ColorOption, quantity: number) => {
    const compoundId = `${product.id}-${size}-${color.name}`;
    
    setCartItems((prev) => {
      const exists = prev.find((item) => item.id === compoundId);
      if (exists) {
        return prev.map((item) =>
          item.id === compoundId ? { ...item, quantity: item.quantity + quantity } : item
        );
      }
      return [...prev, { id: compoundId, product, quantity, selectedSize: size, selectedColor: color }];
    });

    showNotification(`Đã thêm ${quantity} x ${product.name} (Size ${size}) vào giỏ hàng thành công.`);
  };

  const handleAddToCartDirect = (product: Product, size: string) => {
    const defaultColor = product.colors[0];
    handleAddToCart(product, size, defaultColor, 1);
  };

  const handleUpdateQuantity = (id: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) => {
          if (item.id === id) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: Math.max(1, nextQty) };
          }
          return item;
        })
    );
  };

  const handleRemoveCartItem = (id: string) => {
    const target = cartItems.find((item) => item.id === id);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    if (target) {
      showNotification(`Đã xoá ${target.product.name} khỏi giỏ hàng.`, 'info');
    }
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  // Wishlist operations
  const handleToggleWishlist = (product: Product) => {
    setWishlistItems((prev) => {
      const exists = prev.some((item) => item.id === product.id);
      if (exists) {
        showNotification(`Đã xoá ${product.name} khỏi danh mục yêu thích.`, 'info');
        return prev.filter((item) => item.id !== product.id);
      } else {
        showNotification(`Đã thêm ${product.name} vào danh bạ yêu thích sành điệu.`);
        return [...prev, product];
      }
    });
  };

  const selectedProduct = PRODUCTS.find((p) => p.id === selectedProductId);

  // Navigate back to collection page helper
  const handleBackToCollection = () => {
    setScreen('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Scroll to top on screen transitions
  const handleSetScreen = (screen: Screen) => {
    setScreen(screen);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#0f172a] text-white font-sans flex flex-col selection:bg-indigo-500 selection:text-white overflow-x-hidden relative">
      
      {/* Background Mesh Gradients */}
      <div className="fixed top-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-600/10 rounded-full blur-[120px] pointer-events-none z-0" />
      <div className="fixed bottom-[-10%] right-[5%] w-[500px] h-[500px] bg-blue-600/10 rounded-full blur-[100px] pointer-events-none z-0" />
      <div className="fixed top-[20%] right-[10%] w-[300px] h-[300px] bg-emerald-500/5 rounded-full blur-[80px] pointer-events-none z-0" />

      {/* Toast Notification Banner */}
      {notification && (
        <div className="fixed bottom-6 right-6 z-55 max-w-sm w-full bg-white/10 backdrop-blur-2xl text-white px-5 py-4 shadow-2xl border border-white/20 rounded-2xl flex items-start gap-3 animate-fade-in shadow-indigo-950/40">
          {notification.type === 'success' ? (
            <div className="bg-[#10b981]/20 text-[#34d399] p-1.5 rounded-full flex-shrink-0 border border-[#34d399]/20 shadow-[0_0_8px_rgba(52,211,153,0.3)]">
              <Check size={14} strokeWidth={3} />
            </div>
          ) : (
            <div className="bg-white/10 text-neutral-300 p-1.5 rounded-full flex-shrink-0 border border-white/5">
              <Info size={14} />
            </div>
          )}
          <div className="flex-1">
            <p className="font-sans text-[10px] font-bold tracking-[0.15em] text-[#818cf8] uppercase leading-tight">
              {notification.type === 'success' ? 'ÉLÉGANCE UPDATE' : 'CHỈ BÁO TIN'}
            </p>
            <p className="font-sans text-[11px] text-neutral-200 leading-normal mt-1">
              {notification.message}
            </p>
          </div>
          <button
            onClick={() => setNotification(null)}
            className="text-neutral-400 hover:text-white font-semibold font-mono text-xs cursor-pointer uppercase self-center pl-2"
          >
            ĐÓNG
          </button>
        </div>
      )}

      {/* Primary Sticky Header Nav */}
      <Header
        currentScreen={currentScreen}
        setScreen={handleSetScreen}
        setGenderFilter={setGenderFilter}
        cartCount={cartItems.reduce((acc, it) => acc + it.quantity, 0)}
        wishlistCount={wishlistItems.length}
        openCart={() => setIsCartOpen(true)}
        openWishlist={() => handleSetScreen('wishlist')}
        openSearch={() => setIsSearchOpen(true)}
      />

      {/* Main viewport flow */}
      <main className="flex-1 w-full flex flex-col relative">
        
        {/* VIEW 1: HOME PAGE */}
        {currentScreen === 'home' && (
          <div className="animate-fade-in">
            
            {/* Majestic full-screen Hero Section */}
            <section className="relative h-screen select-none overflow-hidden bg-neutral-900">
              {/* Fallback majestic high-res backdrop image (Model in black couture coat looking elegant) */}
              <img
                src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?q=80&w=2000&auto=format&fit=crop"
                alt="L'ÉLÉGANCE Haute Couture"
                className="absolute inset-0 w-full h-full object-cover opacity-85 object-center scale-100 animate-pulse-slow"
              />
              
              {/* Dynamic dark vignette */}
              <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-black/20" />

              {/* Editorial texts */}
              <div className="absolute inset-x-0 bottom-16 sm:bottom-24 max-w-7xl mx-auto px-6 sm:px-8 text-white flex flex-col items-start gap-4 z-10">
                <span className="font-sans text-[10px] tracking-[0.35em] font-bold text-[#c5a059] block mb-1 uppercase">
                  L'ÉLÉGANCE AUTUMN/WINTER 2026
                </span>
                
                <h2 className="font-serif text-4xl sm:text-6xl font-normal leading-tight tracking-wide max-w-3xl">
                  KIỆT TÁC TỐI GIẢN <br />
                  <span className="font-serif italic font-light text-[#e0e0e0]">Định nghĩa sự Sang trọng</span>
                </h2>

                <p className="font-sans text-xs sm:text-sm text-neutral-300 max-w-lg leading-relaxed mt-1">
                  Khám phá những thiết kế sơ mi lụa, áo choàng len lông cừu dệt tay thủ công và phụ kiện mang tính biểu tượng xa xỉ vượt thời gian.
                </p>

                <div className="flex flex-col sm:flex-row gap-4 mt-6 w-full sm:w-auto">
                  <button
                    onClick={() => {
                      setGenderFilter('all');
                      handleSetScreen('collection');
                    }}
                    className="bg-white text-black hover:bg-[#c5a059] hover:text-white transition-all font-sans font-bold text-xs tracking-widest px-8 py-4 uppercase flex items-center justify-center gap-2 border-none cursor-pointer"
                  >
                    KHÁM PHÁ BỘ SƯU TẬP <ArrowRight size={14} />
                  </button>
                  
                  <button
                    onClick={() => {
                      setSelectedProductId('ao-so-mi-lua-cao-cap');
                      handleSetScreen('detail');
                    }}
                    className="bg-transparent text-white border border-white hover:bg-white hover:text-black transition-all font-sans font-bold text-xs tracking-widest px-8 py-4 uppercase flex items-center justify-center gap-2 cursor-pointer"
                  >
                    XEM KIỆT TÁC SƠ MI LỤA
                  </button>
                </div>
              </div>

              {/* Static values slider bar (Floating bottom right) */}
              <div className="absolute bottom-6 right-8 hidden lg:flex gap-6 text-[10px] tracking-widest text-neutral-400 font-sans font-bold select-none">
                <span>✓ 100% LỤA TƠ TẰM TỰ NHIÊN</span>
                <span>/</span>
                <span>✓ MAY THỦ CÔNG VIỆT NAM</span>
                <span>/</span>
                <span>✓ FREE SHIP ĐƠN TỪ 2 TR VNĐ</span>
              </div>
            </section>

            {/* Horizontal Brand Values statement */}
            <section className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-2xl py-10 px-6 sm:px-8 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 mt-12 mb-6 text-white shadow-2xl relative z-10">
              <div className="flex gap-4 items-start">
                <span className="font-serif text-lg text-[#c5a059] font-bold">01</span>
                <div>
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider mb-2 text-white/90">Chất Trọn Vẹn</h4>
                  <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                    Sử dụng các loại tơ tằm Mulberry, len Cashmere nội mông và da thật Togo thượng hạng hàng đầu.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="font-serif text-lg text-[#c5a059] font-bold">02</span>
                <div>
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider mb-2 text-white/90">Chế tác Thủ Công</h4>
                  <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                    Từng đường ve vai, khâu vỉa dập ly được may vá vô cùng cầu kỳ bởi bàn tay thợ lành nghề lâu năm.
                  </p>
                </div>
              </div>
              <div className="flex gap-4 items-start">
                <span className="font-serif text-lg text-[#c5a059] font-bold">03</span>
                <div>
                  <h4 className="font-serif text-sm font-bold uppercase tracking-wider mb-2 text-white/90">Đặc quyền VIP</h4>
                  <p className="font-sans text-xs text-neutral-300 leading-relaxed">
                    Miễn phí giao hỏa tốc, bảo hành vĩnh viễn phom ly, đóng hộp quà sang trọng kèm thiệp viết tay.
                  </p>
                </div>
              </div>
            </section>

            {/* NEW ARRIVALS: Grid Spotlight section */}
            <section className="py-20 px-6 sm:px-8 max-w-7xl mx-auto relative z-10">
              <div className="text-center mb-16 select-none">
                <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 block mb-2.5 uppercase">L'ÉLÉGANCE COUTURE</span>
                <h3 className="font-serif text-2xl sm:text-3.5xl font-bold text-white uppercase tracking-wide">
                  Hàng Mới Về Tuần Này
                </h3>
                <p className="font-sans text-xs text-neutral-300 max-w-lg mx-auto leading-relaxed mt-2.5">
                  Chiêm ngưỡng những phom dáng tự do phóng khoáng, khẳng định cá tính tối giản rạng ngời.
                </p>
              </div>

              {/* Scroll/overflow wrapper representing products */}
              <div className="grid grid-cols-2 md:grid-cols-4 gap-x-6 gap-y-12">
                {PRODUCTS.filter((p) => p.isNew).slice(0, 4).map((product) => (
                  <div
                    key={product.id}
                    onClick={() => {
                      setSelectedProductId(product.id);
                      handleSetScreen('detail');
                    }}
                    className="cursor-pointer group"
                  >
                    <div className="relative aspect-[3/4] overflow-hidden bg-white/5 border border-white/10 rounded-2xl p-1 shadow-lg backdrop-blur-md">
                      <img
                        src={product.images[0]}
                        alt={product.name}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 rounded-xl"
                        loading="lazy"
                      />
                      {product.isBestSeller && (
                        <span className="absolute top-4 left-4 bg-indigo-500 text-white text-[9px] font-sans font-bold px-2 py-0.5 uppercase tracking-widest rounded shadow-md">
                          BÁN CHẠY
                        </span>
                      )}
                    </div>
                    
                    <div className="mt-4 px-1">
                      <h4 className="font-sans text-xs font-semibold text-neutral-200 hover:text-[#818cf8] uppercase tracking-wider line-clamp-1 transition-colors">
                        {product.name}
                      </h4>
                      <p className="font-sans text-xs font-semibold text-[#818cf8] mt-1 font-mono">
                        {product.price.toLocaleString('vi-VN')}₫
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="text-center mt-12 select-none">
                <button
                  onClick={() => {
                    setGenderFilter('all');
                    handleSetScreen('collection');
                  }}
                  className="bg-indigo-500/80 hover:bg-indigo-500 backdrop-blur-md text-white font-sans font-bold text-xs tracking-widest px-10 py-4 uppercase border border-indigo-400/20 rounded-xl cursor-pointer transition-all shadow-lg shadow-indigo-500/20"
                >
                  XEM TOÀN BỘ SẢN PHẨM MỚI
                </button>
              </div>
            </section>

            {/* Bento Spotlight categories */}
            <FeaturedCategories setScreen={handleSetScreen} setGenderFilter={setGenderFilter} />

            {/* CURATED EDITORIAL PARALLAX / BLOCK STORY */}
            <section className="relative bg-white/5 backdrop-blur-xl py-24 px-6 sm:px-8 max-w-7xl mx-auto rounded-3xl border border-white/10 shadow-2xl overflow-hidden my-14 select-none z-10">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
                
                {/* Left block photo text overlay (Model looking outside) */}
                <div className="lg:col-span-6 relative aspect-[4/5] overflow-hidden bg-neutral-900 border border-white/10 rounded-2xl shadow-xl">
                  <img
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuCK80R9m7B9N7aR9sPZ4hWvXz0Y6s1H6t7y_9z6y6x6v8t1y9w2z8v8p6o4u2n1o0h8y8v8p6o4u2n1"
                    alt="Cocooning in silk"
                    className="w-full h-full object-cover absolute inset-0 opacity-85"
                    onError={(e) => {
                      // Fallback image if current CDN misses
                      (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?q=80&w=1200&auto=format&fit=crop";
                    }}
                  />
                  <div className="absolute inset-0 bg-black/20" />
                </div>

                {/* Right editorial description block */}
                <div className="lg:col-span-6 flex flex-col items-start gap-6 select-none pl-0 lg:pl-10">
                  <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 block uppercase">
                    ELEGANCE STATEMENT
                  </span>
                  
                  <h3 className="font-serif text-3xl sm:text-4xl font-normal text-white leading-tight">
                    "Sự đơn giản là chìa khoá của mọi nét thanh tao chân chính."
                  </h3>
                  
                  <p className="font-sans italic text-sm text-neutral-400 font-medium">
                    — Coco Chanel, Paris
                  </p>

                  <p className="font-sans text-xs sm:text-sm text-neutral-300 leading-relaxed">
                    Tại L'ÉLÉGANCE, chúng tôi không theo đuổi những xu hướng thời trang nhanh ngắn ngủi gờ sần. Chúng tôi dệt nên những sáng tạo để đồng hành cùng khí chất lôi cuốn của bạn qua hàng thập kỷ, truyền tải tinh hoa tối giản thuần khiết nguyên sơ nhất.
                  </p>

                  <button
                    onClick={() => {
                      setGenderFilter('women');
                      handleSetScreen('collection');
                    }}
                    className="border-b-2 border-white/60 pb-1.5 font-sans text-xs tracking-widest font-bold text-white hover:text-indigo-400 hover:border-indigo-400 transition-colors uppercase cursor-pointer"
                  >
                    KHÁM PHÁ CHI TIẾT CÂU CHUYỆN
                  </button>
                </div>

              </div>
            </section>

          </div>
        )}

        {/* VIEW 2: COLLECTION ARCHIVE VIEW */}
        {currentScreen === 'collection' && (
          <CollectionScreen
            products={PRODUCTS}
            genderFilter={genderFilter}
            setGenderFilter={setGenderFilter}
            onViewDetails={(id) => {
              setSelectedProductId(id);
              handleSetScreen('detail');
            }}
            onToggleWishlist={handleToggleWishlist}
            wishlistIds={wishlistItems.map((item) => item.id)}
            onAddToCartDirect={handleAddToCartDirect}
          />
        )}

        {/* VIEW 3: PRODUCT DETAIL SPECS */}
        {currentScreen === 'detail' && selectedProduct && (
          <ProductDetailScreen
            product={selectedProduct}
            allProducts={PRODUCTS}
            onBackToCollection={handleBackToCollection}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
            isWishlisted={wishlistItems.some((item) => item.id === selectedProduct.id)}
            wishlistIds={wishlistItems.map((item) => item.id)}
            onViewDetails={(id) => {
              setSelectedProductId(id);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
          />
        )}

        {/* VIEW 4: WISHLIST SCREEN */}
        {currentScreen === 'wishlist' && (
          <WishlistScreen
            wishlistItems={wishlistItems}
            onBackToShopping={() => handleSetScreen('collection')}
            onViewDetails={(id) => {
              setSelectedProductId(id);
              handleSetScreen('detail');
            }}
            onToggleWishlist={handleToggleWishlist}
            onAddToCartDirect={handleAddToCartDirect}
          />
        )}

        {/* VIEW 5: CHECKOUT FORMS CONTROL */}
        {currentScreen === 'checkout' && (
          <CheckoutScreen
            cartItems={cartItems}
            onBackToCart={() => setIsCartOpen(true)}
            onClearCart={handleClearCart}
            onBackToHome={() => handleSetScreen('home')}
          />
        )}

      </main>

      {/* Static premium footer block */}
      <Footer
        onNewsletterSubscribe={(email) => {
          showNotification(`Cảm ơn bạn đã đăng ký nhận tin tại Élegance: ${email}`);
        }}
        setGenderFilter={setGenderFilter}
        setScreen={handleSetScreen}
      />

      {/* Global auxiliary Search Dropdown Modal */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        products={PRODUCTS}
        onSelectProduct={(id) => {
          setSelectedProductId(id);
          handleSetScreen('detail');
        }}
      />

      {/* Global auxiliary Cart Drawer Sidebar */}
      <CartSidebar
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveCartItem}
        onCheckout={() => {
          handleSetScreen('checkout');
        }}
      />

      {/* Global small custom slider styling animations */}
      <style>{`
        @keyframes pulseSlow {
          0%, 100% { opacity: 0.85; transform: scale(1.0); }
          50% { opacity: 0.95; transform: scale(1.02); }
        }
        .animate-pulse-slow {
          animation: pulseSlow 15s ease-in-out infinite;
        }
      `}</style>

    </div>
  );
}
export { PRODUCTS }; // export to let other modules utilize it if needed

import { useState, useEffect } from 'react';
import { Search, Heart, ShoppingBag, Menu, X } from 'lucide-react';
import { Screen } from '../types';

interface HeaderProps {
  currentScreen: Screen;
  setScreen: (screen: Screen) => void;
  setGenderFilter: (gender: 'all' | 'men' | 'women' | 'accessories') => void;
  cartCount: number;
  wishlistCount: number;
  openCart: () => void;
  openWishlist: () => void;
  openSearch: () => void;
}

export default function Header({
  currentScreen,
  setScreen,
  setGenderFilter,
  cartCount,
  wishlistCount,
  openCart,
  openWishlist,
  openSearch
}: HeaderProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 50) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navigateToCollection = (gender: 'all' | 'men' | 'women' | 'accessories') => {
    setGenderFilter(gender);
    setScreen('collection');
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-300 border-b ${
          isScrolled || currentScreen !== 'home'
            ? 'bg-[#0f172a]/70 backdrop-blur-xl border-white/10 shadow-lg shadow-black/20'
            : 'bg-transparent border-white/10'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-8 h-20 flex justify-between items-center relative">
          
          {/* Mobile Menu Toggle */}
          <button
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden p-2 -ml-2 transition-colors text-white hover:text-[#818cf8]"
            aria-label="Toggle menu"
          >
            {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>

          {/* Left Navigation Links - Desktop */}
          <nav className="hidden md:flex gap-8 items-center h-full">
            <button
              onClick={() => navigateToCollection('all')}
              className={`font-sans text-xs tracking-widest font-semibold pb-1 cursor-pointer transition-all duration-200 uppercase ${
                currentScreen === 'collection'
                  ? 'border-b-2 border-indigo-400 text-white'
                  : 'text-white/70 hover:text-white nav-link-underline'
              }`}
            >
              BỘ SƯU TẬP
            </button>
            <button
              onClick={() => {
                navigateToCollection('all');
                // Could highlight new items
              }}
              className="font-sans text-xs tracking-widest font-semibold pb-1 cursor-pointer transition-all duration-200 uppercase text-white/70 hover:text-white nav-link-underline"
            >
              HÀNG MỚI VỀ
            </button>
            <button
              onClick={() => navigateToCollection('men')}
              className="font-sans text-xs tracking-widest font-semibold pb-1 cursor-pointer transition-all duration-200 uppercase text-white/70 hover:text-white nav-link-underline"
            >
              NAM
            </button>
            <button
              onClick={() => navigateToCollection('women')}
              className="font-sans text-xs tracking-widest font-semibold pb-1 cursor-pointer transition-all duration-200 uppercase text-white/70 hover:text-white nav-link-underline"
            >
              NỮ
            </button>
          </nav>

          {/* Center Brand Logo */}
          <button
            onClick={() => {
              setScreen('home');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="absolute left-1/2 -translate-x-1/2 text-center select-none active:scale-95 transition-transform text-white hover:text-indigo-300"
          >
            <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-[0.25em] whitespace-nowrap pl-[0.25em]">
              L'ÉLÉGANCE
            </h1>
          </button>

          {/* Right Action Buttons */}
          <div className="flex items-center gap-4 sm:gap-6">
            {/* Search Trigger */}
            <button
              onClick={openSearch}
              className="p-2 hover:text-indigo-400 active:scale-90 transition-all text-white"
            >
              <Search size={20} strokeWidth={1.5} />
            </button>

            {/* Wishlist Button */}
            <button
              onClick={openWishlist}
              className="p-2 hover:text-red-400 active:scale-90 transition-all text-white relative"
            >
              <Heart size={20} strokeWidth={1.5} />
              {wishlistCount > 0 && (
                <span className="absolute top-1 right-1 bg-indigo-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans shadow-lg shadow-indigo-500/50">
                  {wishlistCount}
                </span>
              )}
            </button>

            {/* Cart Button */}
            <button
              onClick={openCart}
              className="p-2 hover:text-indigo-400 active:scale-90 transition-all text-white relative"
            >
              <ShoppingBag size={20} strokeWidth={1.5} />
              {cartCount > 0 && (
                <span className="absolute top-1 right-1 bg-indigo-500 text-white text-[9px] w-4 h-4 rounded-full flex items-center justify-center font-bold font-sans shadow-lg shadow-indigo-500/50">
                  {cartCount}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer Navigation Menu */}
      {isMobileMenuOpen && (
        <div className="fixed inset-0 z-45 bg-black/70 backdrop-blur-md md:hidden animate-fade-in">
          <div className="bg-[#0f172a]/90 backdrop-blur-2xl w-4/5 max-w-sm h-full pt-24 px-6 flex flex-col gap-6 shadow-2xl border-r border-white/10 text-white">
            <button
              onClick={() => navigateToCollection('all')}
              className="text-left font-sans text-sm font-semibold tracking-widest text-[#818cf8] py-2 border-b border-white/10 uppercase"
            >
              TẤT CẢ DANH MỤC
            </button>
            <button
              onClick={() => {
                setScreen('home');
                setIsMobileMenuOpen(false);
              }}
              className="text-left font-sans text-sm font-semibold tracking-widest text-white/90 py-2 border-b border-white/10 uppercase"
            >
              TRANG CHỦ
            </button>
            <button
              onClick={() => navigateToCollection('men')}
              className="text-left font-sans text-sm font-semibold tracking-widest text-white/95 py-2 border-b border-white/10 uppercase"
            >
              SẢN PHẨM NAM
            </button>
            <button
              onClick={() => navigateToCollection('women')}
              className="text-left font-sans text-sm font-semibold tracking-widest text-white/95 py-2 border-b border-white/10 uppercase"
            >
              SẢN PHẨM NỮ
            </button>
            <button
              onClick={() => navigateToCollection('accessories')}
              className="text-left font-sans text-sm font-semibold tracking-widest text-white/95 py-2 border-b border-white/10 uppercase"
            >
              PHỤ KIỆN XA XỈ
            </button>
            
            <div className="mt-auto mb-10 text-neutral-400 font-sans text-[10px] tracking-widest leading-relaxed">
              <p className="font-semibold text-white mb-1">FLAGSHIP STORE</p>
              <p>88 Đồng Khởi, Quận 1, TP.HCM</p>
              <p>Hotline: +84 (0) 28 3822 1234</p>
            </div>
          </div>
        </div>
      )}
    </>
  );
}

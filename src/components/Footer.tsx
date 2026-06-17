import React, { useState } from 'react';
import { Send, Instagram, Facebook, Compass } from 'lucide-react';

interface FooterProps {
  onNewsletterSubscribe: (email: string) => void;
  setGenderFilter: (gender: 'all' | 'men' | 'women' | 'accessories') => void;
  setScreen: (screen: 'home' | 'collection' | 'detail' | 'wishlist') => void;
}

export default function Footer({ onNewsletterSubscribe, setGenderFilter, setScreen }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email.trim()) {
      onNewsletterSubscribe(email);
      setSubscribed(true);
      setEmail('');
      setTimeout(() => setSubscribed(false), 5000);
    }
  };

  const handleNavClick = (gender: 'all' | 'men' | 'women' | 'accessories') => {
    setGenderFilter(gender);
    setScreen('collection');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-950/40 backdrop-blur-xl text-white border-t border-white/10 relative z-10">
      <div className="max-w-7xl mx-auto px-6 sm:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-10">
        
        {/* Brand Info */}
        <div className="col-span-1">
          <h4 className="font-serif text-lg font-bold tracking-[0.25em] mb-6">L'ÉLÉGANCE</h4>
          <p className="font-sans text-xs text-neutral-300 leading-relaxed pr-6 mb-6">
            Thương hiệu thời trang cao cấp mang tính biểu tượng, định nghĩa lại sự sang trọng qua ngôn ngữ thiết kế tối giản, hiện đại và chất lượng vượt thời gian.
          </p>
          <div className="flex gap-4">
            <a href="#" className="p-2 bg-white/5 border border-white/10 rounded-full text-neutral-300 hover:text-indigo-400 hover:border-indigo-500/20 transition-all" aria-label="Instagram">
              <Instagram size={16} />
            </a>
            <a href="#" className="p-2 bg-white/5 border border-white/10 rounded-full text-neutral-300 hover:text-indigo-400 hover:border-indigo-500/20 transition-all" aria-label="Facebook">
              <Facebook size={16} />
            </a>
            <a href="#" className="p-2 bg-white/5 border border-white/10 rounded-full text-neutral-300 hover:text-indigo-400 hover:border-indigo-500/20 transition-all" aria-label="Website">
              <Compass size={16} />
            </a>
          </div>
        </div>

        {/* Shop Category Navigation */}
        <div>
          <h5 className="font-sans text-xs tracking-widest font-bold text-white mb-6 uppercase">CỬA HÀNG</h5>
          <ul className="flex flex-col gap-3 text-xs tracking-widest">
            <li>
              <button onClick={() => handleNavClick('all')} className="text-neutral-300 hover:text-[#818cf8] hover:underline cursor-pointer text-left uppercase transition-colors">
                Bộ sưu tập mới
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('men')} className="text-neutral-300 hover:text-[#818cf8] hover:underline cursor-pointer text-left uppercase transition-colors">
                Sản phẩm nam
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('women')} className="text-neutral-300 hover:text-[#818cf8] hover:underline cursor-pointer text-left uppercase transition-colors">
                Sản phẩm nữ
              </button>
            </li>
            <li>
              <button onClick={() => handleNavClick('accessories')} className="text-neutral-300 hover:text-[#818cf8] hover:underline cursor-pointer text-left uppercase transition-colors">
                Phụ kiện xa xỉ
              </button>
            </li>
          </ul>
        </div>

        {/* Support links */}
        <div>
          <h5 className="font-sans text-xs tracking-widest font-bold text-white mb-6 uppercase">HỖ TRỢ</h5>
          <ul className="flex flex-col gap-3 text-xs tracking-widest">
            <li>
              <a href="#" className="text-neutral-300 hover:text-[#818cf8] hover:underline uppercase block transition-colors">
                Dịch vụ khách hàng
              </a>
            </li>
            <li>
              <a href="#" className="text-neutral-300 hover:text-[#818cf8] hover:underline uppercase block transition-colors">
                Vận chuyển & Trả hàng
              </a>
            </li>
            <li>
              <a href="#" className="text-neutral-300 hover:text-[#818cf8] hover:underline uppercase block transition-colors">
                Câu hỏi thường gặp
              </a>
            </li>
            <li>
              <a href="#" className="text-neutral-300 hover:text-[#818cf8] hover:underline uppercase block transition-colors">
                Liên hệ Flagship
              </a>
            </li>
          </ul>
        </div>

        {/* Newsletter Subscription */}
        <div>
          <h5 className="font-sans text-xs tracking-widest font-bold text-white mb-6 uppercase">BẢN TIN ÉLÉGANCE</h5>
          <p className="font-sans text-xs text-neutral-300 leading-relaxed mb-4">
            Đăng ký để nhận thông báo sớm nhất về các bộ sưu tập giới hạn độc quyền và đặc quyền thành viên VIP.
          </p>
          
          <form onSubmit={handleSubmit} className="flex border-b border-white/20 pb-2 focus-within:border-indigo-400 transition-colors">
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email của bạn"
              className="bg-transparent border-none outline-none focus:ring-0 text-xs w-full py-2 placeholder-neutral-400 font-sans text-white"
              required
            />
            <button type="submit" className="text-neutral-405 hover:text-indigo-400 px-2 active:scale-90 transition-all cursor-pointer">
              <Send size={14} />
            </button>
          </form>

          {subscribed && (
            <p className="text-[10px] text-amber-400 font-sans font-semibold tracking-wider mt-2 animate-pulse uppercase">
              Cảm ơn bạn đã đăng ký nhận tin!
            </p>
          )}

          <div className="mt-4 flex items-start gap-2">
            <input
              type="checkbox"
              id="privacy-chk"
              defaultChecked
              className="mt-0.5 rounded-none border-white/20 text-indigo-500 focus:ring-indigo-500 bg-white/5 w-3.5 h-3.5"
            />
            <label htmlFor="privacy-chk" className="text-[10px] text-neutral-400 leading-relaxed font-sans cursor-pointer select-none">
              Tôi hoàn toàn đồng ý dữ liệu phục vụ các đặc quyền của L'ÉLÉGANCE.
            </label>
          </div>
        </div>
      </div>

      {/* Copyright Footer Sub-bar */}
      <div className="border-t border-white/10 py-8 px-6 sm:px-8 max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
        <p className="font-sans text-[10px] tracking-widest text-neutral-400">
          © 2026 L'ÉLÉGANCE. BẢO LƯU MỌI QUYỀN.
        </p>
        <div className="flex gap-6 select-none">
          <a href="#" className="font-sans text-[10px] tracking-widest text-neutral-400 hover:text-white transition-colors">
            ĐIỀU KHOẢN
          </a>
          <a href="#" className="font-sans text-[10px] tracking-widest text-neutral-400 hover:text-white transition-colors">
            BẢO MẬT
          </a>
          <a href="#" className="font-sans text-[10px] tracking-widest text-neutral-400 hover:text-white transition-colors">
            COOKIES
          </a>
        </div>
      </div>
    </footer>
  );
}

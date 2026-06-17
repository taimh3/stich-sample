import { X, Plus, Minus, Trash2, ShoppingBag } from 'lucide-react';
import { CartItem } from '../types';

interface CartSidebarProps {
  isOpen: boolean;
  onClose: () => void;
  cartItems: CartItem[];
  onUpdateQuantity: (id: string, delta: number) => void;
  onRemoveItem: (id: string) => void;
  onCheckout: () => void;
}

export default function CartSidebar({
  isOpen,
  onClose,
  cartItems,
  onUpdateQuantity,
  onRemoveItem,
  onCheckout
}: CartSidebarProps) {
  if (!isOpen) return null;

  // Pricing calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const isFreeShipping = subtotal >= 2000000;
  const shippingFee = subtotal === 0 ? 0 : isFreeShipping ? 0 : 50000;
  const total = subtotal + shippingFee;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 backdrop-blur-xs flex justify-end animate-fade-in">
      {/* Background click close */}
      <div className="absolute inset-0 -z-10" onClick={onClose} />

      {/* Drawer content */}
      <div className="bg-white w-full max-w-md h-full flex flex-col shadow-2xl relative animate-slide-left">
        
        {/* Header bar */}
        <div className="px-6 py-6 border-b border-neutral-100 flex justify-between items-center bg-neutral-50/50">
          <div className="flex items-center gap-2">
            <ShoppingBag size={18} />
            <h3 className="font-serif text-base font-bold tracking-wider text-black uppercase">
              GIỎ HÀNG CỦA BẠN ({cartItems.reduce((sum, item) => sum + item.quantity, 0)})
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-2 hover:bg-neutral-100 rounded-full transition-colors cursor-pointer"
            aria-label="Close cart"
          >
            <X size={18} />
          </button>
        </div>

        {/* Free shipping progress indicator bar */}
        {subtotal > 0 && (
          <div className="bg-neutral-50 border-b border-neutral-150 px-6 py-3.5 text-[10px] font-sans tracking-wide">
            {isFreeShipping ? (
              <span className="text-[#3b7a57] font-semibold">
                ✓ CHÚC MỪNG! Đơn hàng của bạn đạt điều kiện MIỄN PHÍ VẬN CHUYỂN TOÀN QUỐC.
              </span>
            ) : (
              <span className="text-neutral-500">
                Mua thêm <strong className="text-black">{(2000000 - subtotal).toLocaleString('vi-VN')}₫</strong> để được{' '}
                <strong className="text-[#c5a059]">MIỄN PHÍ VẬN CHUYỂN</strong>.
              </span>
            )}
            <div className="w-full bg-neutral-200 h-1.5 rounded-full mt-2 overflow-hidden">
              <div
                className="bg-black h-full transition-all duration-500"
                style={{ width: `${Math.min(100, (subtotal / 2000000) * 100)}%` }}
              />
            </div>
          </div>
        )}

        {/* Cart Item rows list */}
        <div className="flex-1 overflow-y-auto p-6 flex flex-col gap-5 hide-scrollbar">
          {cartItems.length === 0 ? (
            <div className="flex-1 flex flex-col justify-center items-center gap-4 text-center py-20 select-none">
              <ShoppingBag size={48} className="text-neutral-300 stroke-[1.2]" />
              <h4 className="font-serif text-sm font-bold tracking-wider">CŨNG TRỐNG TRẢI NHƯ TỦ ĐỒ...</h4>
              <p className="font-sans text-xs text-neutral-400 max-w-xs leading-relaxed">
                Đừng bỏ lỡ bộ sưu tập L'ÉLÉGANCE Couture mới nhất. Những sáng tạo tuyệt đẹp đang chờ đón bạn.
              </p>
              <button
                onClick={onClose}
                className="mt-2 bg-black text-white px-8 py-3 text-[10px] tracking-widest font-semibold font-sans hover:bg-neutral-800 transition-all uppercase"
              >
                TIẾP TỤC MUA SẮM
              </button>
            </div>
          ) : (
            cartItems.map((item) => (
              <div
                key={item.id}
                className="flex gap-4 pb-5 border-b border-neutral-100 last:border-none animate-fade-in"
              >
                {/* Thumb image */}
                <div className="w-20 aspect-[3/4] bg-[#f5f5f5] flex-shrink-0 overflow-hidden">
                  <img
                    src={item.product.images[0]}
                    alt={item.product.name}
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Info and size/color tags */}
                <div className="flex-1 flex flex-col justify-between">
                  <div>
                    <h4 className="font-sans text-xs tracking-wide font-semibold text-black uppercase leading-tight line-clamp-2">
                      {item.product.name}
                    </h4>
                    
                    {/* Selected specifics */}
                    <div className="flex gap-4 mt-2 text-[10px] font-sans text-neutral-400 tracking-wide uppercase">
                      <span>SIZE: <strong className="text-black font-semibold">{item.selectedSize}</strong></span>
                      <span className="flex items-center gap-1">
                        MÀU CONG: 
                        <span
                          className="w-2 h-2 rounded-full border border-neutral-300 inline-block"
                          style={{ backgroundColor: item.selectedColor.hex }}
                        />
                        <strong className="text-black font-semibold">{item.selectedColor.name}</strong>
                      </span>
                    </div>
                  </div>

                  {/* Quantity and removal handlers */}
                  <div className="flex items-center justify-between mt-3">
                    <div className="flex items-center border border-neutral-200">
                      <button
                        onClick={() => onUpdateQuantity(item.id, -1)}
                        className="px-2 py-1 text-neutral-500 hover:text-black hover:bg-neutral-55 transition-colors cursor-pointer"
                        disabled={item.quantity <= 1}
                      >
                        <Minus size={12} />
                      </button>
                      <span className="px-3.5 py-1 text-xs font-semibold text-black font-mono">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => onUpdateQuantity(item.id, 1)}
                        className="px-2 py-1 text-neutral-500 hover:text-black hover:bg-neutral-55 transition-colors cursor-pointer"
                      >
                        <Plus size={12} />
                      </button>
                    </div>

                    <button
                      onClick={() => onRemoveItem(item.id)}
                      className="text-neutral-400 hover:text-red-600 transition-colors cursor-pointer"
                      title="Xoá khỏi giỏ hàng"
                    >
                      <Trash2 size={14} />
                    </button>
                  </div>
                </div>

                {/* Sub-price */}
                <div className="text-right">
                  <span className="font-sans text-xs font-semibold text-black">
                    {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                  </span>
                </div>
              </div>
            ))
          )}
        </div>

        {/* Totals checkout form foot block */}
        {cartItems.length > 0 && (
          <div className="p-6 border-t border-neutral-100 bg-neutral-50/70">
            <div className="flex flex-col gap-2.5 mb-5 font-sans text-xs">
              <div className="flex justify-between text-neutral-500">
                <span>Tạm tính</span>
                <span className="text-black font-semibold font-mono">{subtotal.toLocaleString('vi-VN')}₫</span>
              </div>
              <div className="flex justify-between text-neutral-500">
                <span>Vận chuyển toàn quốc</span>
                {shippingFee === 0 ? (
                  <span className="text-[#3b7a57] font-semibold uppercase">MIỄN PHÍ</span>
                ) : (
                  <span className="text-black font-semibold font-mono">{shippingFee.toLocaleString('vi-VN')}₫</span>
                )}
              </div>
              <div className="border-t border-dashed border-neutral-200 my-2" />
              <div className="flex justify-between text-sm">
                <span className="font-serif font-bold text-black">TỔNG CỘNG</span>
                <span className="text-black font-bold font-mono text-base">{total.toLocaleString('vi-VN')}₫</span>
              </div>
            </div>

            <button
              onClick={() => {
                onCheckout();
                onClose();
              }}
              className="w-full bg-black text-white hover:bg-neutral-800 transition-all font-sans font-bold text-xs tracking-widest py-4 uppercase border-none cursor-pointer"
            >
              TIẾN HÀNH THANH TOÁN
            </button>
            <p className="text-[10px] text-center text-neutral-400 font-sans tracking-tight mt-3">
              Mọi đặc quyền thành viên VIP L'ÉLÉGANCE tự động áp dụng tại bước sau.
            </p>
          </div>
        )}
      </div>

      <style>{`
        @keyframes slideLeft {
          from { transform: translateX(100%); }
          to { transform: translateX(0); }
        }
        .animate-slide-left {
          animation: slideLeft 0.4s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }
      `}</style>
    </div>
  );
}

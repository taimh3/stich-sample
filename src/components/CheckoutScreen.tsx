import React, { useState } from 'react';
import { ShoppingBag, ArrowLeft, CreditCard, ShieldCheck, Check, Truck, Gift } from 'lucide-react';
import { CartItem } from '../types';

interface CheckoutScreenProps {
  cartItems: CartItem[];
  onBackToCart: () => void;
  onClearCart: () => void;
  onBackToHome: () => void;
}

export default function CheckoutScreen({
  cartItems,
  onBackToCart,
  onClearCart,
  onBackToHome
}: CheckoutScreenProps) {
  // Order info
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('Hồ Chí Minh');
  const [shippingMethod, setShippingMethod] = useState<'express' | 'store'>('express');
  const [paymentMethod, setPaymentMethod] = useState<'bank' | 'card' | 'cod'>('bank');
  
  // Custom states
  const [promoCode, setPromoCode] = useState('');
  const [appliedDiscount, setAppliedDiscount] = useState(0); // value or percentage
  const [promoError, setPromoError] = useState('');
  const [promoSuccess, setPromoSuccess] = useState('');
  const [wrapAsGift, setWrapAsGift] = useState(false);
  const [isSubmitSuccessful, setIsSubmitSuccessful] = useState(false);
  const [createdOrderCode, setCreatedOrderCode] = useState('');

  // Calculations
  const subtotal = cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0);
  const giftWrappingFee = wrapAsGift ? 100000 : 0;
  
  const discountAmount = Math.round(subtotal * appliedDiscount);
  const isFreeShipping = subtotal >= 2000000;
  const shippingFee = shippingMethod === 'store' ? 0 : isFreeShipping ? 0 : 50000;
  
  const total = subtotal - discountAmount + shippingFee + giftWrappingFee;

  const handleApplyPromo = () => {
    setPromoError('');
    setPromoSuccess('');
    const code = promoCode.trim().toUpperCase();
    
    if (code === 'ELEGANCE10') {
      setAppliedDiscount(0.10);
      setPromoSuccess('Áp dụng mã giảm giá 10% thành công!');
    } else if (code === 'VIPCOUTURE') {
      setAppliedDiscount(0.15);
      setPromoSuccess('Áp dụng mã đặc quyền VIP 15% thành công!');
    } else if (code === '') {
      setPromoError('Vui lòng nhập mã giảm giá.');
    } else {
      setPromoError('Mã không hợp lệ hoặc đã hết hạn.');
    }
  };

  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName || !phone || (shippingMethod === 'express' && !address)) {
      alert('Vui lòng nhập đầy đủ thông tin giao hàng!');
      return;
    }

    // Generate random luxury order ID
    const randomCode = `EEG-${Math.floor(100000 + Math.random() * 900000)}`;
    setCreatedOrderCode(randomCode);
    setIsSubmitSuccessful(true);
  };

  const handleFinish = () => {
    onClearCart();
    onBackToHome();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="pt-28 pb-20 min-h-[90vh] bg-transparent relative z-10 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-8">
        
        {/* Step headers */}
        <div className="mb-10">
          <button
            onClick={onBackToCart}
            className="group flex items-center gap-2 font-sans text-[10px] tracking-widest font-bold text-neutral-400 hover:text-white hover:underline cursor-pointer border-none bg-transparent mb-4 uppercase"
          >
            <ArrowLeft size={12} className="transition-transform group-hover:-translate-x-1" />
            QUAY LẠI GIỎ HÀNG
          </button>
          <h2 className="font-serif text-2xl sm:text-3xl font-bold text-white uppercase tracking-wide">
            THANH TOÁN ĐƠN HÀNG
          </h2>
        </div>

        {/* Success complete screen screen */}
        {isSubmitSuccessful ? (
          <div className="bg-slate-950/40 backdrop-blur-xl border border-white/10 p-8 sm:p-12 text-center max-w-2xl mx-auto shadow-2xl rounded-3xl flex flex-col justify-center items-center gap-6 animate-fade-in my-8 text-white">
            <div className="w-16 h-16 bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 rounded-full flex items-center justify-center shadow-lg shadow-emerald-500/10">
              <Check size={36} strokeWidth={2.5} />
            </div>

            <div className="select-none">
              <span className="font-sans text-[10px] tracking-[0.25em] font-bold text-indigo-400 block mb-2 uppercase">ORDER CONFIRMED</span>
              <h3 className="font-serif text-2xl font-bold text-white uppercase">ĐẶT HÀNG THÀNH CÔNG</h3>
              <p className="font-sans text-xs text-neutral-300 mt-2">
                Hệ thống lưu giữ đơn hàng của bạn với mã số:{' '}
                <strong className="text-white font-semibold font-mono">{createdOrderCode}</strong>
              </p>
            </div>

            <div className="border border-white/10 bg-white/5 p-6 w-full text-left font-sans text-xs flex flex-col gap-3 rounded-2xl backdrop-blur-md">
              <p className="font-semibold text-white uppercase tracking-wider border-b border-white/10 pb-2 flex justify-between">
                <span>Thông tin người nhận</span>
                <span className="text-neutral-400 font-normal lowercase">Order detail</span>
              </p>
              <p className="text-neutral-300">Họ và tên: <strong className="text-white font-normal">{fullName}</strong></p>
              <p className="text-neutral-300">Số điện thoại: <strong className="text-white font-normal">{phone}</strong></p>
              <p className="text-neutral-300">
                Phương thức vận chuyển:{' '}
                <strong className="text-white font-normal">
                  {shippingMethod === 'express' ? 'Giao hàng tận nơi' : 'Nhận tại cửa hàng Flagship'}
                </strong>
              </p>
              {shippingMethod === 'express' && (
                <p className="text-neutral-300">Địa chỉ giao: <strong className="text-white font-normal">{address}, {city}</strong></p>
              )}
              <p className="text-neutral-300">
                Trị giá thanh toán:{' '}
                <strong className="text-indigo-300 font-bold font-mono text-sm">{total.toLocaleString('vi-VN')}₫</strong>
              </p>
              <p className="text-neutral-300">
                Trạng thái:{' '}
                <span className="text-amber-300 font-semibold uppercase">
                  {paymentMethod === 'bank' ? 'Chờ chuyển khoản xác nhận' : paymentMethod === 'cod' ? 'Chờ xác nhận giao hàng COD' : 'Đã thanh toán qua thẻ tín dụng'}
                </span>
              </p>
            </div>

            {paymentMethod === 'bank' && (
              <div className="border border-indigo-500/20 bg-indigo-500/5 p-6 w-full text-left font-sans text-xs rounded-2xl backdrop-blur-md">
                <p className="font-bold text-indigo-400 uppercase tracking-wider border-b border-indigo-500/10 pb-2 mb-2 flex items-center gap-2">
                  <CreditCard size={14} /> HUỚNG DẪN CHUYỂN KHOẢN (BANK TRANSFER)
                </p>
                <div className="flex flex-col gap-1.5 text-neutral-350 leading-relaxed">
                  <p>Để đơn hàng được chuẩn bị sớm nhất, quý khách vui lòng thanh toán vào tài khoản:</p>
                  <p>Ngân hàng: <strong>Vietcombank (VCB) Chi nhánh HCM</strong></p>
                  <p>Số tài khoản: <strong>1018899889</strong></p>
                  <p>Chủ tài khoản: <strong>CONG TY CO PHAN L'ELEGANCE VIETNAM</strong></p>
                  <p>Số tiền: <strong className="text-white font-semibold font-mono">{total.toLocaleString('vi-VN')}₫</strong></p>
                  <p>Nội dung chuyển khoản: <strong className="text-white font-semibold font-mono">{createdOrderCode} - {phone}</strong></p>
                  <p className="text-[11px] text-indigo-400 mt-2 font-semibold">
                    * Nhân viên chăm sóc VIP sẽ gọi điện xác nhận ngay khi nhận được giao dịch.
                  </p>
                </div>
              </div>
            )}

            <button
              onClick={handleFinish}
              className="w-full bg-indigo-500 hover:bg-indigo-600 transition-all font-sans font-bold text-xs tracking-widest py-4 uppercase cursor-pointer rounded-xl h-12 flex items-center justify-center shadow-lg shadow-indigo-500/20"
            >
              TIẾP TỤC KHÁM PHÁ CỬA HÀNG
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmitOrder} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Form entries */}
            <div className="lg:col-span-7 bg-slate-950/40 backdrop-blur-xl p-6 sm:p-8 border border-white/10 rounded-3xl shadow-2xl text-white">
              
              {/* Box 1: Contact context */}
              <div className="mb-8">
                <h3 className="font-serif text-base font-bold text-white border-b border-white/10 pb-3 uppercase flex items-center gap-2">
                  <span>1. THÔNG TIN KHÁCH HÀNG</span>
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-sans font-bold text-indigo-300 tracking-wider uppercase">
                      Họ và Tên *
                    </label>
                    <input
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      required
                      placeholder="Nguyễn Văn A"
                      className="border border-white/10 px-3.5 py-3 text-xs focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 outline-none font-sans bg-white/5 text-white rounded-xl"
                    />
                  </div>
                  <div className="flex flex-col gap-1">
                    <label className="text-[10px] font-sans font-bold text-indigo-300 tracking-wider uppercase">
                      Số điện thoại di động *
                    </label>
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      required
                      placeholder="0901234567"
                      className="border border-white/10 px-3.5 py-3 text-xs focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 outline-none font-sans bg-white/5 text-white rounded-xl"
                    />
                  </div>
                  <div className="col-span-1 sm:col-span-2 flex flex-col gap-1">
                    <label className="text-[10px] font-sans font-bold text-indigo-300 tracking-wider uppercase">
                      Địa chỉ Email (Nhận hoá đơn & mã vận đơn)
                    </label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="your.email@gmail.com"
                      className="border border-white/10 px-3.5 py-3 text-xs focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 outline-none font-sans bg-white/5 text-white rounded-xl"
                    />
                  </div>
                </div>
              </div>

              {/* Box 2: Delivery options */}
              <div className="mb-8">
                <h3 className="font-serif text-base font-bold text-white border-b border-white/10 pb-3 uppercase">
                  2. PHƯƠNG THỨC GIAO HÀNG
                </h3>
                
                {/* Method selector buttons */}
                <div className="flex gap-4 mt-4">
                  <button
                    type="button"
                    onClick={() => setShippingMethod('express')}
                    className={`flex-1 p-4 border text-left flex flex-col justify-between transition-all rounded-2xl cursor-pointer ${
                      shippingMethod === 'express'
                        ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/5'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <span className="font-sans text-xs font-bold text-white uppercase flex items-center gap-1.5">
                      <Truck size={14} className="text-indigo-455" /> GIAO HÀNG TẬN NƠI
                    </span>
                    <span className="font-sans text-[10px] text-neutral-300 mt-1">
                      Toàn quốc · Miễn phí đơn từ 2 triệu VNĐ
                    </span>
                  </button>
                  <button
                    type="button"
                    onClick={() => setShippingMethod('store')}
                    className={`flex-1 p-4 border text-left flex flex-col justify-between transition-all rounded-2xl cursor-pointer ${
                      shippingMethod === 'store'
                        ? 'border-indigo-500 bg-indigo-500/10 shadow-lg shadow-indigo-500/5'
                        : 'border-white/10 bg-white/5 hover:border-white/20'
                    }`}
                  >
                    <span className="font-sans text-xs font-bold text-white uppercase flex items-center gap-1.5">
                      <ShieldCheck size={14} className="text-indigo-455" /> NHẬN TẠI FLAGSHIP
                    </span>
                    <span className="font-sans text-[10px] text-neutral-300 mt-1">
                      Quận 1, TP. HCM · Nhận hàng sau 1 tiếng
                    </span>
                  </button>
                </div>

                {shippingMethod === 'express' ? (
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-5 animate-fade-in">
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-sans font-bold text-indigo-300 tracking-wider uppercase">
                        Tỉnh / Thành phố *
                      </label>
                      <select
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        className="border border-white/10 px-3.5 py-3 text-xs focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 outline-none font-sans bg-white/5 text-white rounded-xl"
                      >
                        {['Hồ Chí Minh', 'Hà Nội', 'Đà Nẵng', 'Hải Phòng', 'Nha Trang', 'Cần Thơ', 'Đà Lạt'].map((ct) => (
                          <option key={ct} value={ct} className="bg-[#0f172a] text-white">
                            {ct}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div className="flex flex-col gap-1">
                      <label className="text-[10px] font-sans font-bold text-indigo-300 tracking-wider uppercase">
                        Số nhà, Tên đường (Địa chỉ chi tiết) *
                      </label>
                      <input
                        type="text"
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        required={shippingMethod === 'express'}
                        placeholder="Số 88 đường Đồng Khởi, Bến Nghé"
                        className="border border-white/10 px-3.5 py-3 text-xs focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 outline-none font-sans bg-white/5 text-white rounded-xl"
                      />
                    </div>
                  </div>
                ) : (
                  <div className="mt-5 p-4 bg-[#0f172a]/40 border border-indigo-500/20 rounded-2xl font-sans text-xs text-neutral-300 space-y-1.5 leading-relaxed animate-fade-in backdrop-blur-md">
                    <p className="font-bold text-white uppercase">FLAGSIP STORE L'ÉLÉGANCE BÊN ĐỒNG KHỞI</p>
                    <p>Địa chỉ: Số 88 Đồng Khởi, Phường Bến Nghé, Quận 1, Tp. Hồ Chí Minh</p>
                    <p>Giờ hoạt động: 09:00 - 22:00 hàng ngày (kể cả lễ tết)</p>
                    <p className="text-[11px] text-amber-300 font-semibold uppercase tracking-wider">
                      * Nhận túi quà xa xỉ kèm rượu champagne mời đón nồng nhiệt khi check-in tại quầy thanh toán.
                    </p>
                  </div>
                )}
              </div>

              {/* Box 3: Payment gateways */}
              <div className="mb-4">
                <h3 className="font-serif text-base font-bold text-white border-b border-white/10 pb-3 uppercase">
                  3. PHƯƠNG THỨC THANH TOÁN
                </h3>
                
                <div className="flex flex-col gap-3 mt-4">
                  <label className="flex items-start gap-3 p-4 border border-white/10 rounded-2xl bg-white/5 hover:border-white/20 transition-all cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'bank'}
                      onChange={() => setPaymentMethod('bank')}
                      className="mt-1 text-indigo-500 focus:ring-indigo-500 w-4 h-4 bg-[#0f172a]"
                    />
                    <div className="font-sans text-xs">
                      <p className="font-bold text-white uppercase">Chuyển khoản thủ công qua ngân hàng (Bank Transfer)</p>
                      <p className="text-neutral-300 text-[10px] mt-0.5">Xử lý nhanh nhất, an toàn bảo mật, tặng phiếu giảm giá cho đơn tiếp theo.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border border-white/10 rounded-2xl bg-white/5 hover:border-white/20 transition-all cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'card'}
                      onChange={() => setPaymentMethod('card')}
                      className="mt-1 text-indigo-500 focus:ring-indigo-500 w-4 h-4 bg-[#0f172a]"
                    />
                    <div className="font-sans text-xs">
                      <p className="font-bold text-white uppercase">Thẻ tín dụng Quốc tế (Visa / Mastercard / AMEX)</p>
                      <p className="text-neutral-300 text-[10px] mt-0.5">Cổng liên kết bảo mật an toàn mã hoá 256-bit.</p>
                    </div>
                  </label>

                  <label className="flex items-start gap-3 p-4 border border-white/10 rounded-2xl bg-white/5 hover:border-white/20 transition-all cursor-pointer">
                    <input
                      type="radio"
                      name="payment"
                      checked={paymentMethod === 'cod'}
                      onChange={() => setPaymentMethod('cod')}
                      className="mt-1 text-indigo-500 focus:ring-indigo-500 w-4 h-4 bg-[#0f172a]"
                    />
                    <div className="font-sans text-xs">
                      <p className="font-bold text-white uppercase">Thanh toán khi nhận hàng (COD)</p>
                      <p className="text-neutral-300 text-[10px] mt-0.5">Được mở kiểm tra hàng (đồng kiểm) cùng bưu tá trước khi chi tiền thanh toán.</p>
                    </div>
                  </label>
                </div>
              </div>

            </div>

            {/* Right Column: Order sticky bar summary */}
            <div className="lg:col-span-5 bg-slate-950/40 backdrop-blur-xl p-6 border border-white/10 rounded-3xl divide-y divide-white/10 flex flex-col gap-6 sticky top-24 shadow-2xl text-white">
              
              <div>
                <h3 className="font-serif text-sm font-bold text-white tracking-wider uppercase mb-4">
                  DANH SÁCH ĐƠN HÀNG ({cartItems.reduce((s, it) => s + it.quantity, 0)})
                </h3>
                
                {/* Scrollable list content */}
                <div className="max-h-[220px] overflow-y-auto pr-1 flex flex-col gap-4 hide-scrollbar">
                  {cartItems.map((item) => (
                    <div key={item.id} className="flex gap-3 text-xs font-sans">
                      <div className="w-11 aspect-[3/4] bg-white/5 border border-white/10 rounded overflow-hidden flex-shrink-0">
                        <img
                          src={item.product.images[0]}
                          alt={item.product.name}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <h4 className="text-white font-serif font-semibold uppercase truncate">
                          {item.product.name}
                        </h4>
                        <p className="text-[10px] text-indigo-300 mt-0.5 uppercase">
                          S: {item.selectedSize} · MÀU: {item.selectedColor.name} · SL: {item.quantity}
                        </p>
                      </div>
                      <div className="text-right flex-shrink-0">
                        <span className="font-semibold text-white">
                          {(item.product.price * item.quantity).toLocaleString('vi-VN')}₫
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Gift Wrap Package choice */}
              <div className="py-4 font-sans text-xs">
                <label className="flex items-start gap-3 cursor-pointer select-none">
                  <input
                    type="checkbox"
                    checked={wrapAsGift}
                    onChange={(e) => setWrapAsGift(e.target.checked)}
                    className="mt-0.5 rounded-none border-white/20 text-indigo-500 focus:ring-indigo-500 w-4 h-4 bg-[#0f172a]"
                  />
                  <div>
                    <p className="font-bold text-white uppercase flex items-center gap-1.5 leading-relaxed">
                      <Gift size={13} className="text-amber-400" /> ĐÓNG GÓI QUÀ TẶNG THƯỢNG HẠNG (+100.000₫)
                    </p>
                    <p className="text-neutral-300 text-[10px] mt-0.5 leading-relaxed">
                      Sử dụng chiếc hộp gỗ sồi may đo cao cấp dán vải lót satin nhung kèm ruy-băng sáp và viết thiệp viết tay chân thành từ nghệ nhân L'ÉLÉGANCE.
                    </p>
                  </div>
                </label>
              </div>

              {/* Promo section */}
              <div className="py-4">
                <label className="block text-[10px] font-sans font-bold text-indigo-300 tracking-wider uppercase mb-2">
                  NHẬP MÃ ƯU ĐÃI / GIFTCODE
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={promoCode}
                    onChange={(e) => setPromoCode(e.target.value)}
                    placeholder="MÃ VIP (e.g. ELEGANCE10, VIPCOUTURE)"
                    className="border border-white/10 px-3 py-2 text-xs focus:border-indigo-400 focus:ring-1 focus:ring-indigo-400/20 outline-none font-sans bg-white/5 text-white flex-1 uppercase rounded-xl"
                  />
                  <button
                    type="button"
                    onClick={handleApplyPromo}
                    className="bg-[#1e293b]/50 border border-white/10 hover:bg-indigo-500 hover:border-indigo-500 transition-colors px-4 py-2 font-sans font-bold text-[10px] tracking-widest uppercase cursor-pointer rounded-xl text-white"
                  >
                    ÁP DỤNG
                  </button>
                </div>
                {promoError && (
                  <p className="text-[10px] font-sans text-red-400 font-semibold mt-1.5 uppercase tracking-wide">
                    {promoError}
                  </p>
                )}
                {promoSuccess && (
                  <p className="text-[10px] font-sans text-emerald-400 font-semibold mt-1.5 uppercase tracking-wide">
                    {promoSuccess}
                  </p>
                )}
              </div>

              {/* Totals panel */}
              <div className="py-4 font-sans text-xs">
                <div className="space-y-2.5">
                  <div className="flex justify-between text-neutral-300">
                    <span>Tạm tính</span>
                    <span className="text-white font-semibold font-mono">{subtotal.toLocaleString('vi-VN')}₫</span>
                  </div>
                  
                  {appliedDiscount > 0 && (
                    <div className="flex justify-between text-emerald-400">
                      <span>Ưu đãi áp dụng ({appliedDiscount * 100}%)</span>
                      <span className="font-semibold font-mono">-{discountAmount.toLocaleString('vi-VN')}₫</span>
                    </div>
                  )}

                  {wrapAsGift && (
                    <div className="flex justify-between text-neutral-300">
                      <span>Đóng gói hộp quà thượng hạng</span>
                      <span className="text-white font-semibold font-mono">+{giftWrappingFee.toLocaleString('vi-VN')}₫</span>
                    </div>
                  )}

                  <div className="flex justify-between text-neutral-300">
                    <span>Vận chuyển toàn quốc</span>
                    {shippingFee === 0 ? (
                      <span className="text-emerald-400 font-semibold uppercase">MIỄN PHÍ VẬN CHUYỂN</span>
                    ) : (
                      <span className="text-white font-semibold font-mono">{shippingFee.toLocaleString('vi-VN')}₫</span>
                    )}
                  </div>

                  <div className="border-t border-dashed border-white/10 my-2" />

                  <div className="flex justify-between text-sm pt-1">
                    <span className="font-serif font-bold text-white uppercase">TỔNG TRỊ GIÁ ĐƠN</span>
                    <span className="text-indigo-300 font-bold font-mono text-base">{total.toLocaleString('vi-VN')}₫</span>
                  </div>
                </div>
              </div>

              {/* Secure guarantee banner and Submit trigger */}
              <div className="pt-4 text-center">
                <button
                  type="submit"
                  className="w-full bg-indigo-500 hover:bg-indigo-650 hover:scale-[1.02] transition-all font-sans font-bold text-xs tracking-widest py-4 uppercase cursor-pointer rounded-xl select-none"
                >
                  XÁC NHẬN SỞ HỮU ĐƠN HÀNG
                </button>
                <div className="flex items-center justify-center gap-1.5 mt-3 text-neutral-300 text-[10px] font-sans tracking-tight">
                  <ShieldCheck size={12} className="text-amber-400" />
                  <span>Cam kết mật mã giao dịch an toàn bởi L'ÉLÉGANCE Flagship.</span>
                </div>
              </div>

            </div>
          </form>
        )}

      </div>
    </div>
  );
}

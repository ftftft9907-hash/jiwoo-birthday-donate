import React from 'react';
import {
  Gift,
  Sparkles,
  QrCode,
  Wallet,
  EyeOff,
  UserX,
  AlertCircle,
  Leaf,
} from 'lucide-react';
import { PRESET_AMOUNTS, QUICK_EMOJIS } from '../data/mockData';

const MAX_WISH_CHARS = 200;

export default function DonationForm({
  formRef,
  amount,
  onAmountChange,
  donorName,
  onDonorNameChange,
  isAnonymous,
  onToggleAnonymous,
  hideAmount,
  onToggleHideAmount,
  wishMessage,
  onWishMessageChange,
  paymentMethod,
  onPaymentMethodChange,
  onSubmit,
}) {
  const numericAmount = Number(amount) || 0;
  const isValidAmount = numericAmount >= 20;

  const handleQuickEmoji = (emoji) => {
    if (wishMessage.length + emoji.length <= MAX_WISH_CHARS) {
      onWishMessageChange(wishMessage + emoji);
    }
  };

  const getRewardBanner = () => {
    if (numericAmount >= 500) {
      return {
        tone: 'premium',
        text: '👑 ยอดนี้ได้รับสิทธิ์: Full Birthday Kit + พวงกุญแจริบบิ้นฟ้า + เซ็ตโฟโต้การ์ด & สติกเกอร์โฮโลแกรม + วอลเปเปอร์ 4K',
        hint: 'รับที่หน้างานคาเฟ่ (ช่อง Fast Track) หรือจัดส่งฟรี! ขอบคุณกำลังใจสดใสให้น้องจีอูนะคะ 🌿🩵',
      };
    }
    if (numericAmount >= 206) {
      const toNext = 500 - numericAmount;
      return {
        tone: 'unlocked',
        text: '🎁 ยอดนี้ได้รับสิทธิ์: เซ็ตโฟโต้การ์ด + สติกเกอร์โฮโลแกรมจีอู (รับที่หน้างานคาเฟ่ / จัดส่ง)',
        hint: `เพิ่มอีก ${toNext.toLocaleString('th-TH')} ฿ เพื่ออัปเกรดเป็น Full Birthday Kit + พวงกุญแจริบบิ้น ✨`,
      };
    }
    if (numericAmount >= 97) {
      const toPhotocard = 206 - numericAmount;
      return {
        tone: 'partial',
        text:
          '🌿 ยอดนี้ได้รับสิทธิ์: Digital Wallpaper 4K — เพิ่มอีก ' +
          toPhotocard.toLocaleString('th-TH') +
          ' ฿ เพื่อรับของที่ระลึกพิเศษ (โฟโต้การ์ด + สติกเกอร์)!',
        hint: 'รับเซ็ตโฟโต้การ์ดน้องจีอูเมื่อร่วมโดเนทตั้งแต่ 206 ฿ ขึ้นไป 🩵',
      };
    }
    const toPhotocard = Math.max(0, 206 - numericAmount);
    const toWallpaper = Math.max(0, 97 - numericAmount);
    return {
      tone: 'upsell',
      text: `เพิ่มอีก ${toPhotocard.toLocaleString('th-TH')} ฿ เพื่อรับของที่ระลึกพิเศษ! (หรือเพิ่มอีก ${toWallpaper.toLocaleString('th-TH')} ฿ เพื่อรับ Digital Wallpaper 4K)`,
      hint: 'ทุกยอดโดเนทตั้งแต่ 20 ฿ ขึ้นไป ร่วมส่งคำอวยพรและรับการ์ดขอบคุณ S2U Certificate ทันที 🌿',
    };
  };

  const rewardBanner = getRewardBanner();

  const handleFormSubmit = (e) => {
    e.preventDefault();
    if (!isValidAmount) return;
    onSubmit();
  };

  return (
    <div
      id="donate"
      ref={formRef}
      className="glass-card rounded-3xl p-5 sm:p-7 relative overflow-hidden"
    >
      <div className="pointer-events-none absolute -top-16 -right-16 h-44 w-44 rounded-full bg-sky-200/40 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-16 -left-16 h-44 w-44 rounded-full bg-emerald-200/40 blur-3xl" />

      <form onSubmit={handleFormSubmit} className="relative space-y-6">
        <div className="flex items-start justify-between gap-3">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 mb-1">
              <Leaf className="h-4 w-4 text-emerald-500" />
              <span>୨୧ Spring Garden Support Form</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2922]">
              ร่วมสมทบทุนวันเกิดน้องจีอู 🌿🩵
            </h2>
            <p className="text-xs sm:text-sm text-[#475E57] mt-0.5">
              เลือกจำนวนเงินที่ต้องการ พร้อมฝากคำอวยพรสดใสขึ้นบนกำแพง S2U
            </p>
          </div>
          <span className="hidden sm:inline-flex shrink-0 items-center rounded-full bg-emerald-50 border border-emerald-200/80 px-3 py-1 text-xs font-semibold text-emerald-700">
            ฟรีค่าธรรมเนียม ✨
          </span>
        </div>

        {/* 1. Preset Donation Amounts */}
        <div className="space-y-3">
          <label className="block text-sm font-bold text-[#0F2922]">
            1. เลือกจำนวนเงินที่ต้องการร่วมโดเนท
          </label>
          <div className="grid grid-cols-2 gap-3">
            {PRESET_AMOUNTS.map((preset) => {
              const isSelected = numericAmount === preset.amount;
              return (
                <button
                  key={preset.amount}
                  type="button"
                  onClick={() => onAmountChange(String(preset.amount))}
                  className={`relative flex flex-col items-start justify-between rounded-2xl p-3.5 sm:p-4 text-left border transition-all duration-300 active:scale-95 cursor-pointer ${
                    isSelected
                      ? 'bg-gradient-to-br from-emerald-50 via-white to-sky-50 border-emerald-400 ring-2 ring-emerald-200/80 shadow-[0_10px_24px_-10px_rgba(16,185,129,0.32)]'
                      : 'bg-white/95 border-emerald-100/90 hover:border-emerald-300 hover:bg-emerald-50/40'
                  }`}
                >
                  {preset.popular && (
                    <span className="absolute -top-2.5 right-3 inline-flex items-center rounded-full bg-gradient-to-r from-rose-400 to-amber-400 px-2.5 py-0.5 text-[10px] font-bold text-white shadow-sm">
                      ยอดนิยม ✨
                    </span>
                  )}

                  <div className="flex items-center gap-1.5">
                    <span className="text-lg sm:text-xl leading-none">{preset.emoji}</span>
                    <span
                      className={`text-lg sm:text-xl font-bold tabular-nums ${
                        isSelected ? 'text-emerald-600' : 'text-[#0F2922]'
                      }`}
                    >
                      {preset.amount.toLocaleString('th-TH')} ฿
                    </span>
                  </div>
                  <span className="mt-1 text-xs text-[#475E57] font-medium">
                    {preset.label}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="relative pt-1">
            <label htmlFor="custom-amount" className="sr-only">
              ระบุจำนวนเงินที่ต้องการ
            </label>
            <input
              id="custom-amount"
              type="number"
              min="20"
              step="1"
              inputMode="numeric"
              value={amount}
              onChange={(e) => onAmountChange(e.target.value)}
              placeholder="หรือระบุจำนวนเงินที่ต้องการ (ขั้นต่ำ 20 ฿)"
              className="w-full rounded-2xl bg-white border border-emerald-200/80 pl-4 pr-12 py-3.5 text-sm sm:text-base font-semibold text-[#0F2922] placeholder:font-normal placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all"
            />
            <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-base font-bold text-emerald-500">
              ฿
            </span>
          </div>
        </div>

        {/* 2. Dynamic Reward Tier Indicator */}
        <div
          className={`rounded-2xl p-3.5 sm:p-4 border transition-all duration-300 ${
            rewardBanner.tone === 'premium'
              ? 'bg-gradient-to-r from-emerald-50 via-sky-50 to-amber-50 border-emerald-200'
              : rewardBanner.tone === 'unlocked'
              ? 'bg-gradient-to-r from-emerald-50 to-sky-50 border-sky-200'
              : 'bg-amber-50/75 border-amber-200/80'
          }`}
        >
          <div className="flex items-start gap-2.5">
            <div
              className={`mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                rewardBanner.tone === 'unlocked' || rewardBanner.tone === 'premium'
                  ? 'bg-white text-emerald-600 shadow-xs border border-emerald-100'
                  : 'bg-white text-amber-500 shadow-xs border border-amber-100'
              }`}
            >
              {rewardBanner.tone === 'unlocked' || rewardBanner.tone === 'premium' ? (
                <Gift className="h-4 w-4" />
              ) : (
                <Sparkles className="h-4 w-4" />
              )}
            </div>
            <div className="min-w-0">
              <p className="text-xs sm:text-sm font-semibold text-[#0F2922] leading-snug">
                {rewardBanner.text}
              </p>
              <p className="mt-1 text-[11px] sm:text-xs text-[#475E57] leading-relaxed">
                {rewardBanner.hint}
              </p>
            </div>
          </div>
        </div>

        {/* 3. Donor Info & Birthday Wish */}
        <div className="space-y-4">
          <label className="block text-sm font-bold text-[#0F2922]">
            2. ข้อมูลผู้โดเนท & คำอวยพรวันเกิด
          </label>

          <div>
            <label
              htmlFor="donor-name"
              className="block text-xs font-medium text-[#475E57] mb-1.5"
            >
              ชื่อผู้โดเนท / แอคเคาท์ X (Twitter)
            </label>
            <input
              id="donor-name"
              type="text"
              disabled={isAnonymous}
              value={isAnonymous ? 'Anonymous S2U' : donorName}
              onChange={(e) => onDonorNameChange(e.target.value)}
              placeholder="เช่น @s2u_jiwoo หรือ ชื่อเล่น"
              className={`w-full rounded-2xl border px-4 py-3 text-sm transition-all focus:outline-none ${
                isAnonymous
                  ? 'bg-slate-100 border-slate-200 text-slate-400 cursor-not-allowed'
                  : 'bg-white border-emerald-200/80 text-[#0F2922] placeholder:text-slate-400 focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100'
              }`}
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            <label className="flex items-center justify-between gap-2.5 rounded-2xl bg-emerald-50/55 hover:bg-emerald-50 border border-emerald-100 px-3.5 py-2.5 cursor-pointer transition-colors">
              <span className="flex items-center gap-2 text-xs font-medium text-[#0F2922] leading-snug">
                <UserX className="h-3.5 w-3.5 text-emerald-500 shrink-0" />
                <span>ไม่ระบุตัวตน (Anonymous S2U)</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={isAnonymous}
                onClick={onToggleAnonymous}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-300 cursor-pointer ${
                  isAnonymous ? 'bg-emerald-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform duration-300 ${
                    isAnonymous ? 'translate-x-[18px]' : 'translate-x-[3px]'
                  }`}
                />
              </button>
            </label>

            <label className="flex items-center justify-between gap-2.5 rounded-2xl bg-sky-50/55 hover:bg-sky-50 border border-sky-100 px-3.5 py-2.5 cursor-pointer transition-colors">
              <span className="flex items-center gap-2 text-xs font-medium text-[#0F2922] leading-snug">
                <EyeOff className="h-3.5 w-3.5 text-sky-500 shrink-0" />
                <span>ซ่อนยอดเงินบนหน้าเว็บ</span>
              </span>
              <button
                type="button"
                role="switch"
                aria-checked={hideAmount}
                onClick={onToggleHideAmount}
                className={`relative inline-flex h-5 w-9 shrink-0 items-center rounded-full transition-colors duration-300 cursor-pointer ${
                  hideAmount ? 'bg-sky-500' : 'bg-slate-300'
                }`}
              >
                <span
                  className={`inline-block h-3.5 w-3.5 transform rounded-full bg-white shadow-xs transition-transform duration-300 ${
                    hideAmount ? 'translate-x-[18px]' : 'translate-x-[3px]'
                  }`}
                />
              </button>
            </label>
          </div>

          <div>
            <div className="flex items-center justify-between mb-1.5">
              <label
                htmlFor="birthday-wish"
                className="text-xs font-medium text-[#475E57]"
              >
                ฝากคำอวยพรวันเกิดถึงจีอู 🌿
              </label>
              <span
                className={`text-[11px] tabular-nums font-medium ${
                  wishMessage.length >= MAX_WISH_CHARS ? 'text-rose-500' : 'text-slate-400'
                }`}
              >
                {wishMessage.length} / {MAX_WISH_CHARS}
              </span>
            </div>
            <textarea
              id="birthday-wish"
              rows={3}
              maxLength={MAX_WISH_CHARS}
              value={wishMessage}
              onChange={(e) => onWishMessageChange(e.target.value)}
              placeholder="สุขสันต์วันเกิดนะน้องจีอู! ขอให้ทุกวันสดใสเหมือนท้องฟ้าและทุ่งดอกไม้ในฤดูใบไม้ผลินะคะ 🌿🩵✨"
              className="w-full resize-none rounded-2xl bg-white border border-emerald-200/80 px-4 py-3 text-sm text-[#0F2922] placeholder:text-slate-400 focus:outline-none focus:border-emerald-400 focus:ring-4 focus:ring-emerald-100 transition-all leading-relaxed"
            />
            <div className="mt-2 flex flex-wrap items-center gap-1.5">
              <span className="text-[11px] text-slate-400 mr-1">ใส่อิโมจิด่วน:</span>
              {QUICK_EMOJIS.map((emoji) => (
                <button
                  key={emoji}
                  type="button"
                  onClick={() => handleQuickEmoji(emoji)}
                  className="inline-flex h-7 w-8 items-center justify-center rounded-full bg-white border border-emerald-200/80 hover:border-emerald-400 hover:bg-emerald-50 text-sm transition-all duration-200 active:scale-90 cursor-pointer"
                  title={`เพิ่ม ${emoji}`}
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* 4. Payment Method Selector */}
        <div className="space-y-2.5">
          <label className="block text-sm font-bold text-[#0F2922]">
            3. ช่องทางการชำระเงิน
          </label>
          <div className="grid grid-cols-2 gap-2 rounded-2xl bg-emerald-50/90 p-1.5 border border-emerald-200/70">
            <button
              type="button"
              onClick={() => onPaymentMethodChange('promptpay')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                paymentMethod === 'promptpay'
                  ? 'bg-white text-emerald-700 shadow-sm ring-1 ring-emerald-200'
                  : 'text-[#475E57] hover:text-[#0F2922]'
              }`}
            >
              <QrCode className="h-4 w-4 shrink-0 text-emerald-500" />
              <span className="text-center leading-tight">
                PromptPay{' '}
                <span className="hidden sm:inline font-normal text-[11px] text-emerald-600">
                  (ฟรีค่าธรรมเนียม)
                </span>
              </span>
            </button>

            <button
              type="button"
              onClick={() => onPaymentMethodChange('truemoney')}
              className={`flex flex-col sm:flex-row items-center justify-center gap-1.5 rounded-xl px-3 py-2.5 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                paymentMethod === 'truemoney'
                  ? 'bg-white text-sky-600 shadow-sm ring-1 ring-sky-200'
                  : 'text-[#475E57] hover:text-[#0F2922]'
              }`}
            >
              <Wallet className="h-4 w-4 shrink-0 text-sky-500" />
              <span>TrueMoney Wallet</span>
            </button>
          </div>
          {paymentMethod === 'promptpay' && (
            <p className="text-[11px] text-emerald-600 font-medium pl-1 sm:hidden">
              ✓ PromptPay QR Code — ฟรีค่าธรรมเนียมทุกธนาคาร
            </p>
          )}
        </div>

        {/* 5. Primary CTA Button — Bright Fresh Emerald -> Sky Blue */}
        <div className="pt-1 space-y-2">
          <button
            type="submit"
            disabled={!isValidAmount}
            className={`w-full rounded-2xl px-4 sm:px-6 py-4 text-sm sm:text-[17px] font-bold text-white transition-all duration-300 flex items-center justify-center gap-2 whitespace-nowrap ${
              isValidAmount
                ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 hover:brightness-105 shadow-[0_12px_28px_-8px_rgba(16,185,129,0.55)] active:scale-[0.98] cursor-pointer'
                : 'bg-slate-300 text-slate-500 shadow-none cursor-not-allowed'
            }`}
          >
            <span>
              สร้าง QR Code ร่วมโดเนท ({isValidAmount ? numericAmount.toLocaleString('th-TH') : 0} ฿) 🌿
            </span>
          </button>

          {!isValidAmount ? (
            <p className="flex items-center justify-center gap-1.5 text-xs font-medium text-rose-500">
              <AlertCircle className="h-3.5 w-3.5" />
              <span>กรุณาระบุจำนวนเงินขั้นต่ำ 20 ฿ ขึ้นไปเพื่อสร้าง QR Code</span>
            </p>
          ) : (
            <p className="text-center text-[11px] text-[#5A726A]">
              🔒 ยืนยันยอดอัตโนมัติทันทีหลังอัปโหลดสลิป • ตรวจสอบบัญชีโปร่งใสได้ 100%
            </p>
          )}
        </div>
      </form>
    </div>
  );
}

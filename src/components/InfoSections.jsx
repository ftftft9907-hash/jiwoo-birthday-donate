import React, { useState } from 'react';
import {
  Gift,
  Check,
  Calendar,
  MapPin,
  FileSpreadsheet,
  ExternalLink,
  ShieldCheck,
  ChevronDown,
  Sparkles,
  TrendingUp,
  Receipt,
  Wallet,
  X,
  ZoomIn,
  Leaf,
} from 'lucide-react';
import {
  JIWOO_GALLERY,
  REWARD_TIERS,
  PROJECT_PLANS,
  AUDIT_LOGS,
  TOTAL_SPENT,
  FAQ_ITEMS,
} from '../data/mockData';

function TierPreviewArt({ id }) {
  if (id === 'tier-1') {
    return (
      <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-emerald-100 via-sky-100/80 to-amber-100/70 flex items-center justify-center overflow-hidden border border-emerald-200/70">
        <div className="relative w-22 h-36 rounded-[18px] overflow-hidden border-2 border-white shadow-lg transform -rotate-6 bg-white">
          <img
            src="./images/jiwoo-midnight-forest.jpg"
            alt="Spring Digital Wallpaper 1"
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-900/40 via-transparent to-slate-900/40 flex flex-col items-center justify-between py-2">
            <span className="text-[11px] font-bold tracking-wider text-white drop-shadow">
              09:07
            </span>
            <span className="text-[7px] font-bold tracking-widest text-white bg-emerald-500/85 px-1.5 py-0.5 rounded-full">
              4K LOCK ✦
            </span>
          </div>
        </div>
        <div className="relative w-20 h-32 rounded-[16px] overflow-hidden border-2 border-white shadow-md -ml-4 mt-4 transform rotate-6 bg-white">
          <img
            src="./images/jiwoo-starlight-wand.jpg"
            alt="Spring Digital Wallpaper 2"
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/45 via-transparent to-transparent flex items-end justify-center pb-1.5">
            <span className="text-[7px] font-bold text-white drop-shadow">JIWOO 🌿</span>
          </div>
        </div>
      </div>
    );
  }
  if (id === 'tier-2') {
    return (
      <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-sky-100 via-emerald-50 to-rose-100/80 flex items-center justify-center overflow-hidden border border-sky-200/70">
        <div className="relative w-20 h-28 rounded-xl overflow-hidden border-2 border-white shadow-md transform -rotate-12 -mr-5 mt-3">
          <img
            src="./images/jiwoo-princess-closeup.jpg"
            alt="Jiwoo Photocard 1"
            className="h-full w-full object-cover object-[50%_20%]"
          />
        </div>
        <div className="relative z-10 w-22 h-32 rounded-xl overflow-hidden border-2 border-white shadow-xl transform -rotate-1">
          <img
            src="./images/jiwoo-wink-forest.jpg"
            alt="Jiwoo Photocard 2"
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-emerald-950/60 via-transparent to-transparent flex items-end justify-center pb-1.5">
            <span className="font-editorial italic text-[9px] font-semibold text-white drop-shadow">
              Jiwoo 09.07 ✦
            </span>
          </div>
        </div>
        <div className="relative w-20 h-28 rounded-xl overflow-hidden border-2 border-white shadow-md transform rotate-12 -ml-5 mt-3">
          <img
            src="./images/jiwoo-ribbon-stars.jpg"
            alt="Jiwoo Photocard 3"
            className="h-full w-full object-cover object-[50%_25%]"
          />
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-amber-100/80 via-emerald-100/75 to-sky-100/85 flex items-center justify-center overflow-hidden border border-emerald-200/70">
      <div className="relative w-24 h-32 rounded-2xl overflow-hidden border-2 border-white shadow-lg transform -rotate-6">
        <img
          src="./images/jiwoo-holo-full.jpg"
          alt="Full Birthday Kit Postcard"
          className="h-full w-full object-cover object-[50%_18%]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-white/90 py-1 text-center">
          <span className="font-editorial italic text-[9px] font-bold text-emerald-700">
            Spring Kit 🌿
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center -ml-3 mt-1 transform rotate-10 z-10">
        <div className="h-4 w-4 rounded-full border-2 border-amber-400 bg-white/60" />
        <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-white shadow-lg">
          <img
            src="./images/jiwoo-ribbon-stars.jpg"
            alt="Ribbon Keyring Charm"
            className="h-full w-full object-cover object-[50%_28%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-emerald-600/85 text-center py-0.5">
            <span className="text-[7px] font-bold text-white">୨୧ 0907</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function InfoSections({
  activeTab,
  onTabChange,
  totalRaised,
  recentLogs,
  onSelectTierAmount,
  onOpenSheet,
}) {
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const netBalance = totalRaised - TOTAL_SPENT;
  const allLogs = [...recentLogs, ...AUDIT_LOGS];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14 sm:space-y-16 pt-12 sm:pt-16 pb-16">
      {/* BRIGHT SPRING PHOTO GALLERY (6-Photo Editorial Showcase) */}
      <section aria-label="แกลเลอรีน้องจีอู">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 mb-1">
              <Sparkles className="h-3.5 w-3.5 text-amber-500" />
              <span>🌿 Spring Moodboard Gallery</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-[#0F2922]">
              แกลเลอรีความน่ารักของจีอู 🌿🩵
            </h2>
          </div>
          <p className="text-xs text-[#5A726A]">แตะที่รูปเพื่อขยายดูภาพขนาดเต็ม</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {JIWOO_GALLERY.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border-2 border-white bg-white shadow-[0_10px_26px_-10px_rgba(16,185,129,0.22)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-300 hover:shadow-[0_14px_28px_-10px_rgba(14,165,233,0.3)] cursor-pointer text-left"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0F2922]/75 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <span className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-white/85 text-emerald-700 opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
              <span className="absolute bottom-2 inset-x-2.5 text-[11px] font-semibold text-white truncate drop-shadow">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>

        {/* Lightbox Modal */}
        {lightboxPhoto && (
          <div
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-[#0F2922]/70 backdrop-blur-md p-4 animate-modal-in"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.caption}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-3xl overflow-hidden border-2 border-white bg-white shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="ปิดภาพขยาย"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-white/90 border border-emerald-200 text-[#0F2922] hover:bg-emerald-50 shadow-sm cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                className="w-full max-h-[78vh] object-contain bg-[#F9FCF9]"
              />
              <div className="px-5 py-3.5 flex items-center justify-between bg-white border-t border-emerald-100">
                <span className="text-sm font-bold text-[#0F2922]">
                  {lightboxPhoto.caption}
                </span>
                <span className="font-editorial italic text-xs font-semibold text-emerald-600">
                  JIWOO DAY 09.07
                </span>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION A: ของที่ระลึกสำหรับผู้สนับสนุน (Reward Tiers) */}
      <section id="rewards" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3.5 py-1 text-xs font-semibold text-emerald-700 mb-2.5">
            <Gift className="h-3.5 w-3.5" />
            <span>Special Fan-Made Giveaways</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2922]">
            ของที่ระลึกสำหรับผู้สนับสนุน 🌿🩵
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-[#475E57]">
            แทนคำขอบคุณจากใจทีมงาน ให้เหล่า S2U ที่ร่วมส่งต่อความสดใสในวันเกิดน้องจีอู
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {REWARD_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative ${
                tier.popular
                  ? 'ring-2 ring-emerald-400/80 shadow-[0_18px_38px_-14px_rgba(16,185,129,0.28)]'
                  : ''
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 right-5 rounded-full bg-gradient-to-r from-rose-400 to-amber-400 px-3 py-1 text-[11px] font-bold text-white shadow-sm">
                  {tier.badge}
                </span>
              )}

              <div>
                <TierPreviewArt id={tier.id} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                      tier.accent === 'holo'
                        ? 'bg-sky-50 text-sky-700 border border-sky-200'
                        : tier.accent === 'premium'
                        ? 'bg-amber-50 text-amber-700 border border-amber-200'
                        : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                    }`}
                  >
                    {tier.tierLabel}
                  </span>
                  {!tier.popular && (
                    <span className="text-[11px] font-semibold text-[#5A726A]">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-bold text-[#0F2922]">
                  {tier.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#475E57] mt-0.5">
                  {tier.subtitle}
                </p>

                <ul className="mt-4 space-y-2">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-[#28423A] leading-relaxed"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-emerald-600">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-emerald-100 space-y-3">
                <p className="text-[11px] text-[#5A726A] leading-relaxed">
                  📦 {tier.delivery}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectTierAmount(tier.minAmount)}
                  className={`w-full rounded-2xl py-2.5 px-4 text-xs sm:text-sm font-bold transition-all duration-300 active:scale-95 cursor-pointer ${
                    tier.popular
                      ? 'bg-gradient-to-r from-emerald-500 to-sky-400 text-white shadow-sm hover:brightness-105'
                      : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-700 border border-emerald-200'
                  }`}
                >
                  เลือกยอดนี้ ({tier.minAmount.toLocaleString('th-TH')} ฿) 🌿
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION B: รายละเอียดโปรเจกต์ & ความโปร่งใส (Tabbed Section) */}
      <section id="project-details" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-600 mb-1">
              <ShieldCheck className="h-4 w-4 text-emerald-500" />
              <span>Project Details & Transparency</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2922]">
              รายละเอียดโปรเจกต์ & ความโปร่งใส
            </h2>
          </div>

          <div className="inline-flex rounded-2xl bg-white/90 backdrop-blur-md p-1.5 border border-emerald-200/80 shadow-xs self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onTabChange('plan')}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                activeTab === 'plan'
                  ? 'bg-gradient-to-r from-emerald-500 to-sky-400 text-white shadow-xs'
                  : 'text-[#475E57] hover:text-emerald-700'
              }`}
            >
              🌿 แผนโปรเจกต์
            </button>
            <button
              type="button"
              onClick={() => onTabChange('transparency')}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                activeTab === 'transparency'
                  ? 'bg-gradient-to-r from-emerald-500 to-sky-400 text-white shadow-xs'
                  : 'text-[#475E57] hover:text-emerald-700'
              }`}
            >
              📊 ความโปร่งใส (Audit Log)
            </button>
          </div>
        </div>

        {activeTab === 'plan' ? (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6 animate-modal-in">
            {PROJECT_PLANS.map((plan) => (
              <div
                key={plan.id}
                className="glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-3xl leading-none">{plan.emoji}</span>
                    <span className="rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-[11px] font-semibold text-emerald-700">
                      {plan.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-[#0F2922] leading-snug">
                    {plan.title}
                  </h3>

                  <div className="mt-3.5 space-y-2 text-xs text-[#475E57]">
                    <div className="flex items-start gap-2">
                      <Calendar className="h-4 w-4 text-emerald-500 shrink-0 mt-0.5" />
                      <span>{plan.date}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-sky-500 shrink-0 mt-0.5" />
                      <span>{plan.location}</span>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs sm:text-[13.5px] text-[#475E57] leading-relaxed">
                    {plan.concept}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-emerald-100">
                  <div className="flex flex-wrap gap-1.5">
                    {plan.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-sky-50 border border-sky-200/70 px-2.5 py-1 text-[11px] font-medium text-sky-700"
                      >
                        <Leaf className="h-2.5 w-2.5 text-emerald-500" />
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="space-y-5 animate-modal-in">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-100 text-emerald-600">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5A726A]">ยอดรับทั้งหมด</p>
                  <p className="text-2xl font-bold tabular-nums text-emerald-600 mt-0.5">
                    {totalRaised.toLocaleString('th-TH')} ฿
                  </p>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-rose-100 text-rose-500">
                  <Receipt className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5A726A]">ยอดใช้จ่ายแล้ว</p>
                  <p className="text-2xl font-bold tabular-nums text-rose-500 mt-0.5">
                    {TOTAL_SPENT.toLocaleString('th-TH')} ฿
                  </p>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-100 text-sky-600">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-[#5A726A]">คงเหลือสุทธิ</p>
                  <p className="text-2xl font-bold tabular-nums text-sky-600 mt-0.5">
                    {netBalance.toLocaleString('th-TH')} ฿
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 border-b border-emerald-100">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-[#0F2922]">
                    รายการเดินบัญชีล่าสุด (Verified Audit Log)
                  </h3>
                  <p className="text-xs text-[#5A726A] mt-0.5">
                    ตรวจสอบได้ทุกรายการทั้งรายรับและใบเสร็จค่าใช้จ่ายจริง
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenSheet}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-sky-400 hover:brightness-105 px-4 py-2.5 text-xs sm:text-sm font-bold text-white shadow-sm transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>เปิดดูบัญชีรายรับ-รายจ่าย (Google Sheet)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-emerald-50/75 text-[11px] sm:text-xs font-semibold text-[#475E57] border-b border-emerald-100">
                      <th className="py-3 px-5">วันที่</th>
                      <th className="py-3 px-4">รายการ</th>
                      <th className="py-3 px-4 hidden sm:table-cell">หมวดหมู่</th>
                      <th className="py-3 px-4">สถานะ</th>
                      <th className="py-3 px-5 text-right">จำนวนเงิน</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-100/70 text-xs sm:text-sm">
                    {allLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="hover:bg-emerald-50/45 transition-colors"
                      >
                        <td className="py-3.5 px-5 text-[#5A726A] whitespace-nowrap">
                          {log.date}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-[#0F2922]">
                          {log.item}
                        </td>
                        <td className="py-3.5 px-4 hidden sm:table-cell">
                          <span className="rounded-full bg-emerald-50 border border-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700">
                            {log.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              log.type === 'income'
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200/80'
                                : 'bg-sky-50 text-sky-700 border border-sky-200/80'
                            }`}
                          >
                            ✓ {log.status}
                          </span>
                        </td>
                        <td
                          className={`py-3.5 px-5 text-right font-bold tabular-nums whitespace-nowrap ${
                            log.type === 'income' ? 'text-emerald-600' : 'text-rose-500'
                          }`}
                        >
                          {log.amount > 0 ? '+' : ''}
                          {log.amount.toLocaleString('th-TH')} ฿
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}
      </section>

      {/* SECTION C: คำถามที่พบบ่อย (FAQ Accordion) */}
      <section id="faq" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-sky-50 border border-sky-200 px-3.5 py-1 text-xs font-semibold text-sky-700 mb-2.5">
            <span>Frequently Asked Questions</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-[#0F2922]">
            คำถามที่พบบ่อย (FAQ) 🌿
          </h2>
          <p className="mt-2 text-sm text-[#475E57]">
            ข้อสงสัยเกี่ยวกับการโอนเงิน ตรวจสลิป และการรับของที่ระลึก
          </p>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {FAQ_ITEMS.map((item) => {
            const isOpen = openFaqId === item.id;
            return (
              <div
                key={item.id}
                className={`glass-card rounded-2xl overflow-hidden transition-all duration-300 ${
                  isOpen ? 'ring-1 ring-emerald-300' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-emerald-50/45 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-[#0F2922]">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-500 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-0.5 text-xs sm:text-sm text-[#475E57] leading-relaxed border-t border-emerald-100 animate-modal-in">
                    <p className="pt-3">{item.answer}</p>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}

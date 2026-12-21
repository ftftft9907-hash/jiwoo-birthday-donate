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
      <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-[#06241F] via-[#0A1F28] to-[#13213D] flex items-center justify-center overflow-hidden border border-emerald-200/20">
        <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 h-24 w-36 rounded-full bg-emerald-300/20 blur-2xl" />
        <div className="relative w-22 h-36 rounded-[18px] overflow-hidden border-2 border-emerald-200/55 shadow-[0_0_24px_-6px_rgba(110,231,183,0.5)] transform -rotate-6 bg-slate-950">
          <img
            src="./images/jiwoo-midnight-forest.jpg"
            alt="Starlit Digital Wallpaper 1"
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-slate-950/55 via-transparent to-slate-950/50 flex flex-col items-center justify-between py-2">
            <span className="text-[11px] font-bold tracking-wider text-white drop-shadow">
              09:07
            </span>
            <span className="text-[7px] font-semibold tracking-widest text-emerald-100 bg-slate-950/55 px-1.5 py-0.5 rounded-full">
              4K LOCK ✦
            </span>
          </div>
        </div>
        <div className="relative w-20 h-32 rounded-[16px] overflow-hidden border-2 border-sky-200/50 shadow-lg -ml-4 mt-4 transform rotate-6 bg-slate-950">
          <img
            src="./images/jiwoo-starlight-wand.jpg"
            alt="Starlit Digital Wallpaper 2"
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-transparent flex items-end justify-center pb-1.5">
            <span className="text-[7px] font-semibold text-sky-100">JIWOO ✦</span>
          </div>
        </div>
      </div>
    );
  }
  if (id === 'tier-2') {
    return (
      <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-[#072922] via-[#0D2130] to-[#1A1B41] flex items-center justify-center overflow-hidden border border-emerald-200/25">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_30%_30%,rgba(167,243,208,0.2),transparent_55%)]" />
        <div className="relative w-20 h-28 rounded-xl overflow-hidden border-2 border-sky-100/60 shadow-lg transform -rotate-12 -mr-5 mt-3">
          <img
            src="./images/jiwoo-princess-closeup.jpg"
            alt="Jiwoo Holographic Photocard 1"
            className="h-full w-full object-cover object-[50%_20%]"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-emerald-300/20 via-transparent to-sky-200/25" />
        </div>
        <div className="relative z-10 w-22 h-32 rounded-xl overflow-hidden border-2 border-emerald-200/85 shadow-[0_0_26px_-4px_rgba(167,243,208,0.6)] transform -rotate-1">
          <img
            src="./images/jiwoo-wink-forest.jpg"
            alt="Jiwoo Holographic Photocard 2"
            className="h-full w-full object-cover object-[50%_18%]"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/65 via-transparent to-emerald-200/15 flex items-end justify-center pb-1.5">
            <span className="font-editorial italic text-[9px] font-semibold text-emerald-100 drop-shadow">
              Jiwoo 09.07 ✦
            </span>
          </div>
        </div>
        <div className="relative w-20 h-28 rounded-xl overflow-hidden border-2 border-purple-100/60 shadow-lg transform rotate-12 -ml-5 mt-3">
          <img
            src="./images/jiwoo-ribbon-stars.jpg"
            alt="Jiwoo Holographic Photocard 3"
            className="h-full w-full object-cover object-[50%_25%]"
          />
          <div className="absolute inset-0 bg-gradient-to-bl from-amber-100/20 via-transparent to-sky-300/20" />
        </div>
      </div>
    );
  }
  return (
    <div className="relative h-44 w-full rounded-2xl bg-gradient-to-br from-[#06241E] via-[#0F2435] to-[#1F1B3D] flex items-center justify-center overflow-hidden border border-sky-200/25">
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_70%_25%,rgba(167,243,208,0.2),transparent_50%)]" />
      <div className="relative w-24 h-32 rounded-2xl overflow-hidden border-2 border-emerald-200/60 shadow-[0_0_26px_-6px_rgba(167,243,208,0.55)] transform -rotate-6">
        <img
          src="./images/jiwoo-holo-full.jpg"
          alt="Full Birthday Kit Postcard"
          className="h-full w-full object-cover object-[50%_18%]"
        />
        <div className="absolute inset-x-0 bottom-0 bg-slate-950/75 py-1 text-center">
          <span className="font-editorial italic text-[9px] font-bold text-holo">
            Starlit Kit ✦
          </span>
        </div>
      </div>
      <div className="flex flex-col items-center -ml-3 mt-1 transform rotate-10 z-10">
        <div className="h-4 w-4 rounded-full border-2 border-amber-100/90 shadow-xs" />
        <div className="relative h-16 w-16 rounded-2xl overflow-hidden border-2 border-emerald-100/80 shadow-[0_0_20px_rgba(167,243,208,0.55)]">
          <img
            src="./images/jiwoo-ribbon-stars.jpg"
            alt="Ribbon Keyring Charm"
            className="h-full w-full object-cover object-[50%_28%]"
          />
          <div className="absolute inset-x-0 bottom-0 bg-slate-950/65 text-center py-0.5">
            <span className="text-[7px] font-bold text-amber-100">୨୧ 0907</span>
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
  totalSpent = TOTAL_SPENT,
  recentLogs,
  sheetAuditLogs,
  onSelectTierAmount,
  onOpenSheet,
}) {
  const [openFaqId, setOpenFaqId] = useState(FAQ_ITEMS[0].id);
  const [lightboxPhoto, setLightboxPhoto] = useState(null);

  const netBalance = totalRaised - totalSpent;
  const allLogs = sheetAuditLogs
    ? [...recentLogs, ...sheetAuditLogs]
    : [...recentLogs, ...AUDIT_LOGS];

  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-14 sm:space-y-16 pt-12 sm:pt-16 pb-16">
      {/* STARLIT FOREST PHOTO GALLERY */}
      <section aria-label="แกลเลอรีน้องจีอู">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2 mb-5">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 mb-1">
              <Leaf className="h-3.5 w-3.5 text-emerald-300" />
              <span>⋆｡°✩ Starlit Forest Moodboard Gallery</span>
            </span>
            <h2 className="text-xl sm:text-2xl font-bold text-slate-50">
              แกลเลอรีความน่ารักของจีอู ✦🌿🩵
            </h2>
          </div>
          <p className="text-xs text-slate-400">แตะที่รูปเพื่อขยายดูภาพขนาดเต็ม</p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
          {JIWOO_GALLERY.map((photo) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setLightboxPhoto(photo)}
              className="group relative aspect-[3/4] rounded-2xl overflow-hidden border border-emerald-200/25 bg-[#061D19]/75 shadow-[0_10px_28px_-12px_rgba(2,12,10,0.85)] transition-all duration-300 hover:-translate-y-1 hover:border-emerald-200/65 hover:shadow-[0_0_24px_-6px_rgba(110,231,183,0.5)] cursor-pointer text-left"
            >
              <img
                src={photo.src}
                alt={photo.caption}
                className={`h-full w-full object-cover ${photo.objectPosition} transition-transform duration-500 group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#041411]/85 via-transparent to-transparent opacity-80 group-hover:opacity-95 transition-opacity" />
              <span className="absolute top-2 right-2 flex h-7 w-7 items-center justify-center rounded-full bg-[#041411]/65 text-emerald-100 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur-sm border border-emerald-200/35">
                <ZoomIn className="h-3.5 w-3.5" />
              </span>
              <span className="absolute bottom-2 inset-x-2.5 text-[11px] font-medium text-emerald-100 truncate drop-shadow">
                {photo.caption}
              </span>
            </button>
          ))}
        </div>

        {lightboxPhoto && (
          <div
            onClick={() => setLightboxPhoto(null)}
            className="fixed inset-0 z-[65] flex items-center justify-center bg-[#03100E]/85 backdrop-blur-md p-4 animate-modal-in"
            role="dialog"
            aria-modal="true"
            aria-label={lightboxPhoto.caption}
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-3xl overflow-hidden border border-emerald-200/40 bg-[#061D19] shadow-[0_0_50px_-10px_rgba(110,231,183,0.45)]"
            >
              <button
                type="button"
                onClick={() => setLightboxPhoto(null)}
                aria-label="ปิดภาพขยาย"
                className="absolute top-3 right-3 z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[#041411]/80 border border-emerald-200/35 text-emerald-100 hover:bg-[#072922] cursor-pointer"
              >
                <X className="h-4 w-4" />
              </button>
              <img
                src={lightboxPhoto.src}
                alt={lightboxPhoto.caption}
                className="w-full max-h-[78vh] object-contain bg-[#041411]"
              />
              <div className="px-5 py-3.5 flex items-center justify-between bg-[#041714] border-t border-emerald-200/15">
                <span className="text-sm font-semibold text-emerald-100">
                  {lightboxPhoto.caption}
                </span>
                <span className="font-editorial italic text-xs text-holo">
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
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/12 border border-emerald-200/30 px-3.5 py-1 text-xs font-semibold text-emerald-200 mb-2.5">
            <Gift className="h-3.5 w-3.5" />
            <span>Starlit Forest Giveaways</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-50">
            ของที่ระลึกสำหรับผู้สนับสนุน ✦🌿🩵
          </h2>
          <p className="mt-2 text-sm sm:text-[15px] text-slate-300">
            แทนคำขอบคุณจากใจทีมงาน ให้เหล่า S2U ที่ร่วมส่งแสงดาวในวันเกิดน้องจีอู
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
          {REWARD_TIERS.map((tier) => (
            <div
              key={tier.id}
              className={`glass-card rounded-3xl p-5 sm:p-6 flex flex-col justify-between transition-all duration-300 hover:-translate-y-1 relative ${
                tier.popular
                  ? 'ring-2 ring-emerald-200/55 shadow-[0_0_36px_-10px_rgba(110,231,183,0.42)]'
                  : ''
              }`}
            >
              {tier.popular && (
                <span className="absolute -top-3 right-5 rounded-full bg-gradient-to-r from-emerald-200 via-sky-200 to-amber-100 px-3 py-1 text-[11px] font-bold text-slate-950 shadow-[0_0_16px_rgba(167,243,208,0.65)]">
                  {tier.badge}
                </span>
              )}

              <div>
                <TierPreviewArt id={tier.id} />

                <div className="mt-4 flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-bold ${
                      tier.accent === 'holo'
                        ? 'bg-gradient-to-r from-emerald-200/20 via-sky-200/20 to-amber-100/20 text-emerald-100 border border-emerald-200/35'
                        : tier.accent === 'premium'
                        ? 'bg-amber-100/15 text-amber-100 border border-amber-100/30'
                        : 'bg-emerald-300/12 text-emerald-200 border border-emerald-200/25'
                    }`}
                  >
                    {tier.tierLabel}
                  </span>
                  {!tier.popular && (
                    <span className="text-[11px] font-semibold text-slate-400">
                      {tier.badge}
                    </span>
                  )}
                </div>

                <h3 className="mt-3 text-lg font-bold text-slate-50">
                  {tier.title}
                </h3>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  {tier.subtitle}
                </p>

                <ul className="mt-4 space-y-2">
                  {tier.perks.map((perk) => (
                    <li
                      key={perk}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-slate-200 leading-relaxed"
                    >
                      <span className="mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full bg-emerald-300/20 text-emerald-200 border border-emerald-200/30">
                        <Check className="h-2.5 w-2.5 stroke-[3]" />
                      </span>
                      <span>{perk}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-5 pt-4 border-t border-emerald-200/15 space-y-3">
                <p className="text-[11px] text-slate-400 leading-relaxed">
                  📦 {tier.delivery}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectTierAmount(tier.minAmount)}
                  className={`w-full rounded-2xl py-2.5 px-4 text-xs sm:text-sm font-bold transition-all duration-300 active:scale-95 cursor-pointer ${
                    tier.popular
                      ? 'bg-gradient-to-r from-emerald-200 via-sky-200 to-purple-100 text-slate-950 shadow-[0_0_20px_-6px_rgba(167,243,208,0.65)] hover:brightness-105'
                      : 'bg-emerald-300/15 hover:bg-emerald-300/25 text-emerald-100 border border-emerald-200/30'
                  }`}
                >
                  เลือกยอดนี้ ({tier.minAmount.toLocaleString('th-TH')} ฿) ✦
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* SECTION B: รายละเอียดโปรเจกต์ & ความโปร่งใส */}
      <section id="project-details" className="scroll-mt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
          <div>
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 mb-1">
              <ShieldCheck className="h-4 w-4 text-emerald-300" />
              <span>Project Details & Transparency</span>
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-50">
              รายละเอียดโปรเจกต์ & ความโปร่งใส
            </h2>
          </div>

          <div className="inline-flex rounded-2xl bg-[#061D19]/75 backdrop-blur-md p-1.5 border border-emerald-200/20 shadow-md self-start sm:self-auto">
            <button
              type="button"
              onClick={() => onTabChange('plan')}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                activeTab === 'plan'
                  ? 'bg-gradient-to-r from-emerald-200 to-sky-200 text-slate-950 shadow-[0_0_16px_-4px_rgba(167,243,208,0.6)]'
                  : 'text-slate-300 hover:text-emerald-200'
              }`}
            >
              🌿 แผนโปรเจกต์
            </button>
            <button
              type="button"
              onClick={() => onTabChange('transparency')}
              className={`rounded-xl px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-300 active:scale-95 cursor-pointer ${
                activeTab === 'transparency'
                  ? 'bg-gradient-to-r from-emerald-200 to-sky-200 text-slate-950 shadow-[0_0_16px_-4px_rgba(167,243,208,0.6)]'
                  : 'text-slate-300 hover:text-emerald-200'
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
                    <span className="rounded-full bg-emerald-300/12 border border-emerald-200/30 px-3 py-1 text-[11px] font-semibold text-emerald-200">
                      {plan.badge}
                    </span>
                  </div>
                  <h3 className="text-lg font-bold text-slate-50 leading-snug">
                    {plan.title}
                  </h3>

                  <div className="mt-3.5 space-y-2 text-xs text-slate-300">
                    <div className="flex items-start gap-2">
                      <Calendar className="h-4 w-4 text-emerald-300 shrink-0 mt-0.5" />
                      <span>{plan.date}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <MapPin className="h-4 w-4 text-sky-200 shrink-0 mt-0.5" />
                      <span>{plan.location}</span>
                    </div>
                  </div>

                  <p className="mt-3.5 text-xs sm:text-[13.5px] text-slate-300 leading-relaxed">
                    {plan.concept}
                  </p>
                </div>

                <div className="mt-5 pt-4 border-t border-emerald-200/15">
                  <div className="flex flex-wrap gap-1.5">
                    {plan.highlights.map((tag) => (
                      <span
                        key={tag}
                        className="inline-flex items-center gap-1 rounded-full bg-emerald-300/10 border border-emerald-200/20 px-2.5 py-1 text-[11px] font-medium text-emerald-100"
                      >
                        <Sparkles className="h-2.5 w-2.5 text-amber-100" />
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
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-300/15 border border-emerald-200/25 text-emerald-200">
                  <TrendingUp className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">ยอดรับทั้งหมด</p>
                  <p className="text-2xl font-bold tabular-nums text-emerald-200 mt-0.5">
                    {totalRaised.toLocaleString('th-TH')} ฿
                  </p>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-purple-300/15 border border-purple-200/25 text-purple-200">
                  <Receipt className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">ยอดใช้จ่ายแล้ว</p>
                  <p className="text-2xl font-bold tabular-nums text-rose-300 mt-0.5">
                    {totalSpent.toLocaleString('th-TH')} ฿
                  </p>
                </div>
              </div>

              <div className="glass-card rounded-3xl p-5 flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-sky-300/15 border border-sky-200/25 text-sky-200">
                  <Wallet className="h-6 w-6" />
                </div>
                <div>
                  <p className="text-xs font-medium text-slate-400">คงเหลือสุทธิ</p>
                  <p className="text-2xl font-bold tabular-nums text-sky-200 mt-0.5">
                    {netBalance.toLocaleString('th-TH')} ฿
                  </p>
                </div>
              </div>
            </div>

            <div className="glass-card rounded-3xl overflow-hidden">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5 sm:p-6 border-b border-emerald-200/15">
                <div>
                  <h3 className="text-base sm:text-lg font-bold text-slate-50">
                    รายการเดินบัญชีล่าสุด (Verified Audit Log)
                  </h3>
                  <p className="text-xs text-slate-400 mt-0.5">
                    ตรวจสอบได้ทุกรายการทั้งรายรับและใบเสร็จค่าใช้จ่ายจริง
                  </p>
                </div>

                <button
                  type="button"
                  onClick={onOpenSheet}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-200 via-teal-200 to-sky-200 hover:brightness-105 px-4 py-2.5 text-xs sm:text-sm font-bold text-slate-950 shadow-[0_0_20px_-6px_rgba(110,231,183,0.55)] transition-all duration-300 active:scale-95 cursor-pointer"
                >
                  <FileSpreadsheet className="h-4 w-4" />
                  <span>เปิดดูบัญชีรายรับ-รายจ่าย (Google Sheet)</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="bg-[#041714]/65 text-[11px] sm:text-xs font-semibold text-slate-400 border-b border-emerald-200/15">
                      <th className="py-3 px-5">วันที่</th>
                      <th className="py-3 px-4">รายการ</th>
                      <th className="py-3 px-4 hidden sm:table-cell">หมวดหมู่</th>
                      <th className="py-3 px-4">สถานะ</th>
                      <th className="py-3 px-5 text-right">จำนวนเงิน</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-emerald-200/10 text-xs sm:text-sm">
                    {allLogs.map((log) => (
                      <tr
                        key={log.id}
                        className="hover:bg-emerald-300/8 transition-colors"
                      >
                        <td className="py-3.5 px-5 text-slate-400 whitespace-nowrap">
                          {log.date}
                        </td>
                        <td className="py-3.5 px-4 font-medium text-slate-100">
                          {log.item}
                        </td>
                        <td className="py-3.5 px-4 hidden sm:table-cell">
                          <span className="rounded-full bg-[#061D19] border border-emerald-200/20 px-2.5 py-0.5 text-[11px] font-medium text-slate-300">
                            {log.category}
                          </span>
                        </td>
                        <td className="py-3.5 px-4 whitespace-nowrap">
                          <span
                            className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                              log.type === 'income'
                                ? 'bg-emerald-300/15 text-emerald-200 border border-emerald-200/30'
                                : 'bg-sky-300/15 text-sky-200 border border-sky-200/30'
                            }`}
                          >
                            ✦ {log.status}
                          </span>
                        </td>
                        <td
                          className={`py-3.5 px-5 text-right font-bold tabular-nums whitespace-nowrap ${
                            log.type === 'income' ? 'text-emerald-200' : 'text-rose-300'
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

      {/* SECTION C: FAQ */}
      <section id="faq" className="scroll-mt-24">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/12 border border-emerald-200/30 px-3.5 py-1 text-xs font-semibold text-emerald-200 mb-2.5">
            <span>Frequently Asked Questions</span>
          </span>
          <h2 className="text-2xl sm:text-3xl font-bold text-slate-50">
            คำถามที่พบบ่อย (FAQ) ✦🌿
          </h2>
          <p className="mt-2 text-sm text-slate-300">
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
                  isOpen ? 'ring-1 ring-emerald-200/45' : ''
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenFaqId(isOpen ? null : item.id)}
                  aria-expanded={isOpen}
                  className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer hover:bg-emerald-300/8 transition-colors"
                >
                  <span className="text-sm sm:text-base font-semibold text-slate-50">
                    {item.question}
                  </span>
                  <ChevronDown
                    className={`h-5 w-5 shrink-0 text-emerald-200 transition-transform duration-300 ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-5 pb-4 pt-0.5 text-xs sm:text-sm text-slate-300 leading-relaxed border-t border-emerald-200/15 animate-modal-in">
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

import React, { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Camera,
  ImagePlus,
  Leaf,
  Users,
  CheckCircle2,
  Clock,
  Heart,
  RefreshCw,
} from 'lucide-react';
import { BIRTHDAY_TARGET_ISO, MILESTONES, TARGET_GOAL } from '../data/mockData';
import { PROJECT_META } from '../config/sheetConfig';

function getTimeLeft() {
  const target = new Date(BIRTHDAY_TARGET_ISO).getTime();
  const now = Date.now();
  const diff = Math.max(0, target - now);

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  return { days, hours, minutes, seconds };
}

function LushNocturnalFerns({ className }) {
  return (
    <svg
      viewBox="0 0 260 200"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      {/* Main arching fern stem */}
      <path
        d="M6 196C42 136 90 82 174 22"
        stroke="#34D399"
        strokeOpacity="0.45"
        strokeWidth="2"
        strokeLinecap="round"
      />
      {/* Secondary wild grass & botanical vine */}
      <path
        d="M0 198C28 148 64 112 122 82"
        stroke="#10B981"
        strokeOpacity="0.55"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M24 200C54 166 96 146 164 136"
        stroke="#059669"
        strokeOpacity="0.48"
        strokeWidth="1.8"
        strokeLinecap="round"
      />
      {/* Lush layered emerald-forest leaves */}
      <ellipse cx="44" cy="146" rx="26" ry="8.5" transform="rotate(-48 44 146)" fill="#064E3B" fillOpacity="0.88" />
      <ellipse cx="76" cy="150" rx="24" ry="8" transform="rotate(-12 76 150)" fill="#065F46" fillOpacity="0.84" />
      <ellipse cx="82" cy="108" rx="24" ry="8" transform="rotate(-54 82 108)" fill="#047857" fillOpacity="0.78" />
      <ellipse cx="116" cy="112" rx="22" ry="7.5" transform="rotate(-14 116 112)" fill="#0F766E" fillOpacity="0.74" />
      <ellipse cx="122" cy="70" rx="20" ry="7" transform="rotate(-48 122 70)" fill="#10B981" fillOpacity="0.55" />
      <ellipse cx="152" cy="74" rx="17" ry="6" transform="rotate(-15 152 74)" fill="#34D399" fillOpacity="0.48" />
      <ellipse cx="154" cy="40" rx="14" ry="5.2" transform="rotate(-42 154 40)" fill="#6EE7B7" fillOpacity="0.48" />
      {/* Glowing firefly dewdrops on the leaves */}
      <circle cx="176" cy="20" r="3.2" fill="#A7F3D0" fillOpacity="0.95" />
      <circle cx="106" cy="80" r="2.6" fill="#BAE6FD" fillOpacity="0.9" />
      <circle cx="60" cy="116" r="2.4" fill="#FEF3C7" fillOpacity="0.85" />
      <circle cx="144" cy="130" r="2.2" fill="#6EE7B7" fillOpacity="0.85" />
    </svg>
  );
}

export default function HeroSection({
  totalRaised,
  donorCount,
  sheetConnected,
  isSyncingSheet,
  onRefreshSheet,
  onNotify,
}) {
  const [timeLeft, setTimeLeft] = useState(getTimeLeft);
  const [selectedMilestoneId, setSelectedMilestoneId] = useState('charity');
  const [coverImage, setCoverImage] = useState(null);
  const [avatarImage, setAvatarImage] = useState(null);
  const coverInputRef = useRef(null);
  const avatarInputRef = useRef(null);

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(getTimeLeft());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const percentRaw = (totalRaised / TARGET_GOAL) * 100;
  const percentDisplay = percentRaw.toFixed(1);
  const barWidth = Math.min(100, percentRaw);

  const activeMilestone =
    MILESTONES.find((m) => m.id === selectedMilestoneId) || MILESTONES[2];

  const handleImageReplace = (e, setter, label) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setter(reader.result);
      onNotify?.(`อัปเดต${label}เรียบร้อยแล้ว 🌿✦`);
    };
    reader.readAsDataURL(file);
  };

  const countdownItems = [
    { value: String(timeLeft.days).padStart(2, '0'), label: 'วัน' },
    { value: String(timeLeft.hours).padStart(2, '0'), label: 'ชั่วโมง' },
    { value: String(timeLeft.minutes).padStart(2, '0'), label: 'นาที' },
    { value: String(timeLeft.seconds).padStart(2, '0'), label: 'วินาที' },
  ];

  return (
    <section id="top" className="relative pt-5 sm:pt-8 pb-6 sm:pb-8">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        {/* Hero Cover & Profile Card */}
        <div className="glass-card rounded-3xl overflow-hidden">
          {/* Dreamy Starry Forest Cover Banner with Jiwoo's 3-Photo Panoramic Triptych + Lush Ferns */}
          <div className="relative min-h-[260px] sm:h-74 md:h-82 w-full overflow-hidden">
            {coverImage ? (
              <img
                src={coverImage}
                alt="Jiwoo Starlit Forest Garden Cover"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative h-full min-h-[260px] sm:min-h-0 w-full bg-[#051D17] flex flex-col items-center justify-center px-5 pt-12 pb-16 sm:py-8 text-center overflow-hidden">
                {/* Editorial 3-Photo Panoramic Midnight Forest Backdrop */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-1 sm:grid-cols-3">
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src="./images/jiwoo-midnight-forest.jpg"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[50%_24%] scale-105 opacity-82"
                    />
                  </div>
                  <div className="relative hidden sm:block h-full w-full overflow-hidden">
                    <img
                      src="./images/jiwoo-ribbon-stars.jpg"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[50%_28%] scale-105 opacity-76"
                    />
                  </div>
                  <div className="relative hidden sm:block h-full w-full overflow-hidden">
                    <img
                      src="./images/jiwoo-princess-closeup.jpg"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[50%_26%] scale-105 opacity-80"
                    />
                  </div>
                </div>

                {/* Lush Forest-Emerald & Moonlit Atmospheric Scrim */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#041A15]/60 via-[#082420]/48 to-[#051814]/92" />
                <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(5,28,23,0.34)_0%,rgba(4,20,17,0.75)_100%)]" />
                <div className="pointer-events-none absolute -top-12 left-1/2 -translate-x-1/2 h-48 w-96 rounded-full bg-emerald-300/20 blur-3xl" />

                {/* Richer Layered Nocturnal Botanical Ferns & Grass Framing */}
                <LushNocturnalFerns className="pointer-events-none absolute -bottom-5 -left-6 h-48 w-56 sm:h-60 sm:w-72 opacity-95 animate-leaf-sway" />
                <LushNocturnalFerns className="pointer-events-none absolute -bottom-5 -right-6 h-48 w-56 sm:h-60 sm:w-72 -scale-x-100 opacity-90" />

                {/* Floating Forest Fireflies & Starlight Sparkles */}
                <span className="pointer-events-none absolute top-10 left-[14%] h-2.5 w-2.5 rounded-full bg-emerald-200/90 blur-[1px] shadow-[0_0_14px_#6EE7B7] animate-firefly" />
                <span
                  className="pointer-events-none absolute bottom-14 left-[26%] h-2 w-2 rounded-full bg-amber-100/90 blur-[1px] shadow-[0_0_12px_#FEF3C7] animate-firefly"
                  style={{ animationDelay: '1.4s' }}
                />
                <span
                  className="pointer-events-none absolute top-14 right-[18%] h-2.5 w-2.5 rounded-full bg-sky-200/85 blur-[1px] shadow-[0_0_14px_#BAE6FD] animate-firefly"
                  style={{ animationDelay: '0.8s' }}
                />
                <span
                  className="pointer-events-none absolute bottom-12 right-[24%] text-emerald-200 text-sm drop-shadow-[0_0_8px_rgba(167,243,208,0.95)] animate-twinkle select-none"
                  style={{ animationDelay: '0.5s' }}
                >
                  ✦
                </span>
                <span className="pointer-events-none absolute top-8 left-[28%] hidden sm:inline text-emerald-200/90 text-xs animate-twinkle select-none">
                  🌿 ⋆｡°✩
                </span>
                <span
                  className="pointer-events-none absolute top-9 right-[30%] hidden sm:inline text-amber-100/95 text-xs animate-twinkle select-none"
                  style={{ animationDelay: '1.7s' }}
                >
                  ✦
                </span>

                <span className="relative inline-flex items-center gap-1.5 rounded-full bg-[#041A15]/70 backdrop-blur-md border border-emerald-200/35 px-3.5 py-1 text-[11px] sm:text-xs font-medium text-emerald-100 shadow-[0_0_20px_-6px_rgba(110,231,183,0.55)] mb-2.5">
                  <Leaf className="h-3.5 w-3.5 text-emerald-300" />
                  <span>Hearts2Hearts • Enchanted Midnight Forest Garden</span>
                </span>

                <h2 className="relative font-editorial italic text-3xl sm:text-5xl md:text-[52px] font-semibold tracking-tight text-slate-50 drop-shadow-[0_4px_20px_rgba(4,20,17,0.92)] leading-tight">
                  Starlit Garden —{' '}
                  <span className="text-holo">Happy Jiwoo Day 09.07</span>
                </h2>

                <p className="relative mt-2 text-[11px] sm:text-sm text-emerald-100/90 font-normal tracking-wide drop-shadow-[0_2px_10px_rgba(4,20,17,0.9)]">
                  ୨୧ 🌿 Midnight Forest & Pastel Ribbon • With Love from Thai S2U ✩°｡⋆ ୨୧
                </p>
              </div>
            )}

            {/* Cover Replace Button */}
            <input
              ref={coverInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleImageReplace(e, setCoverImage, 'ภาพปกโปรเจกต์')}
            />
            <button
              type="button"
              onClick={() => coverInputRef.current?.click()}
              className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-[#041A15]/70 hover:bg-[#072921]/90 backdrop-blur-md border border-emerald-200/35 px-3 py-1.5 text-[11px] sm:text-xs font-medium text-emerald-100 shadow-md transition-all duration-300 active:scale-95 cursor-pointer"
              title="อัปโหลดหรือเปลี่ยนภาพปกโปรเจกต์"
            >
              <ImagePlus className="h-3.5 w-3.5 text-emerald-300" />
              <span>เปลี่ยนภาพปก</span>
            </button>
          </div>

          {/* Profile Avatar + Title + Organizer + Countdown */}
          <div className="relative px-5 sm:px-8 pb-7 pt-0">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 -mt-12 sm:-mt-14">
              {/* Left: Overlapping Moonlit Forest Halo Avatar + Headings */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-emerald-300 via-sky-300 to-purple-200 opacity-75 blur-[6px]" />
                  <span className="pointer-events-none absolute -top-2 -left-1 text-emerald-200 text-xs drop-shadow-[0_0_6px_#6EE7B7] animate-twinkle">
                    ✦
                  </span>
                  <span
                    className="pointer-events-none absolute -top-1 -right-2 text-amber-100 text-[11px] drop-shadow-[0_0_6px_#FEF3C7] animate-twinkle"
                    style={{ animationDelay: '1.1s' }}
                  >
                    🌿
                  </span>

                  <div className="relative h-full w-full rounded-full p-[3px] bg-gradient-to-tr from-emerald-300 via-sky-200 to-purple-200 shadow-[0_0_24px_rgba(110,231,183,0.45)]">
                    <div className="h-full w-full rounded-full overflow-hidden bg-[#061F1B]">
                      <img
                        src={avatarImage || './images/jiwoo-wink-forest.jpg'}
                        alt="Choe Jiwoo (Hearts2Hearts)"
                        className="h-full w-full object-cover object-[50%_20%]"
                      />
                    </div>
                  </div>

                  <input
                    ref={avatarInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleImageReplace(e, setAvatarImage, 'รูปโปรไฟล์น้องจีอู')}
                  />
                  <button
                    type="button"
                    onClick={() => avatarInputRef.current?.click()}
                    aria-label="เปลี่ยนรูปโปรไฟล์"
                    title="เปลี่ยนรูปโปรไฟล์"
                    className="absolute bottom-0.5 right-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-[#061F1B] border border-emerald-200/50 text-emerald-200 shadow-md hover:bg-emerald-200 hover:text-slate-950 transition-all duration-300 active:scale-95 cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Title & Organizer Badge */}
                <div className="pt-1 sm:pb-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-300/12 border border-emerald-200/30 px-2.5 py-0.5 text-xs font-medium text-emerald-100">
                      <span>จัดทำโดย {PROJECT_META.organizerHandle}</span>
                      <BadgeCheck className="h-3.5 w-3.5 text-sky-300 drop-shadow-[0_0_6px_rgba(147,197,253,0.85)]" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-gradient-to-r from-emerald-200/15 via-sky-200/15 to-amber-100/15 border border-emerald-200/30 px-2.5 py-0.5 text-[11px] font-medium text-amber-100">
                      เปิดรับโดเนทอยู่ 🌿✨
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl md:text-[28px] font-bold tracking-tight text-slate-50 leading-snug">
                    JIWOO DAY 2027 — Starlit Garden Birthday Project ✦🌿🩵
                  </h1>
                  <p className="mt-1 text-sm sm:text-[15px] text-slate-300 max-w-2xl leading-relaxed">
                    ชวนเหล่า S2U ร่วมสมทบทุนจัดโปรเจกต์วันเกิดให้น้องจีอู Hearts2Hearts ประจำปี 2027
                  </p>
                </div>
              </div>

              {/* Right: Live Countdown Timer (4 Frosted Glass Starlight Digit Boxes) */}
              <div className="shrink-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-slate-300 mb-2">
                  <Clock className="h-3.5 w-3.5 text-emerald-300" />
                  <span>นับถอยหลังสู่วันเกิดจีอู (7 ก.ย. 2027 • 00:00 ICT)</span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  {countdownItems.map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center rounded-2xl bg-[#061D19]/75 backdrop-blur-md border border-emerald-200/25 px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_0_20px_-6px_rgba(110,231,183,0.3)] min-w-[64px] sm:min-w-[70px]"
                    >
                      <span className="text-lg sm:text-xl font-bold tabular-nums text-holo leading-none">
                        {unit.value}
                      </span>
                      <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-slate-400">
                        {unit.label}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive Multi-Milestone Goal Tracker Card */}
        <div className="glass-card rounded-3xl p-5 sm:p-7">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-xs font-medium text-slate-300 mb-1 flex-wrap">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_8px_#6EE7B7] animate-pulse" />
                <span>
                  {sheetConnected
                    ? 'ยอดสมทบทุนปัจจุบัน (ซิงค์อัตโนมัติจาก Google Sheet)'
                    : 'ยอดสมทบทุนปัจจุบัน (อัปเดตแบบเรียลไทม์)'}
                </span>
                {sheetConnected && onRefreshSheet && (
                  <button
                    type="button"
                    onClick={onRefreshSheet}
                    disabled={isSyncingSheet}
                    className="inline-flex items-center gap-1 rounded-full bg-emerald-300/12 hover:bg-emerald-300/20 border border-emerald-200/30 px-2 py-0.5 text-[10px] font-semibold text-emerald-200 transition-colors cursor-pointer disabled:opacity-60"
                  >
                    <RefreshCw
                      className={`h-2.5 w-2.5 ${isSyncingSheet ? 'animate-spin' : ''}`}
                    />
                    <span>{isSyncingSheet ? 'กำลังซิงค์...' : 'รีเฟรชยอด'}</span>
                  </button>
                )}
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-holo drop-shadow-[0_0_16px_rgba(110,231,183,0.3)]">
                  {totalRaised.toLocaleString('th-TH')} ฿
                </span>
                <span className="text-sm sm:text-base font-medium text-slate-400">
                  จากเป้าหมาย {TARGET_GOAL.toLocaleString('th-TH')} ฿
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2 rounded-2xl bg-emerald-300/10 border border-emerald-200/20 px-3.5 py-2">
                <Users className="h-4 w-4 text-emerald-300" />
                <div>
                  <p className="text-[11px] text-slate-400 leading-none">ผู้ร่วมโดเนท</p>
                  <p className="text-sm sm:text-base font-bold text-slate-50 tabular-nums leading-tight mt-0.5">
                    {donorCount.toLocaleString('th-TH')} คน
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-sky-300/10 border border-sky-200/20 px-3.5 py-2">
                <Heart className="h-4 w-4 text-sky-200 fill-sky-300/60" />
                <div>
                  <p className="text-[11px] text-slate-400 leading-none">ความคืบหน้า</p>
                  <p className="text-sm sm:text-base font-bold text-holo tabular-nums leading-tight mt-0.5">
                    {percentDisplay}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Forest-Mint -> Moonlit-Sky -> Indigo Holographic Progress Bar */}
          <div className="mt-7 mb-4">
            <div className="relative pt-2 pb-3">
              <div className="relative h-4 w-full rounded-full bg-[#041411]/80 border border-emerald-200/20 overflow-hidden shadow-inner">
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-emerald-300 via-sky-300 to-indigo-200 transition-all duration-700 ease-out overflow-hidden shadow-[0_0_20px_rgba(110,231,183,0.55)]"
                  style={{ width: `${barWidth}%` }}
                >
                  <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/70 to-transparent animate-shimmer" />
                </div>
              </div>

              <div className="relative mt-4 grid grid-cols-3 gap-2 sm:gap-4">
                {MILESTONES.map((ms) => {
                  const unlocked = totalRaised >= ms.amount;
                  const isSelected = activeMilestone.id === ms.id;
                  return (
                    <button
                      key={ms.id}
                      type="button"
                      onClick={() => setSelectedMilestoneId(ms.id)}
                      onMouseEnter={() => setSelectedMilestoneId(ms.id)}
                      className={`group relative flex flex-col items-start text-left rounded-2xl p-3 sm:p-3.5 border transition-all duration-300 active:scale-[0.98] cursor-pointer ${
                        isSelected
                          ? 'bg-gradient-to-br from-emerald-300/18 via-[#071F1C]/80 to-sky-300/15 border-emerald-200/60 shadow-[0_0_24px_-6px_rgba(110,231,183,0.42)] ring-1 ring-emerald-200/40'
                          : unlocked
                          ? 'bg-[#071D1B]/60 border-emerald-200/20 hover:border-emerald-200/45'
                          : 'bg-[#071D1B]/40 border-slate-700/60 hover:border-sky-200/40'
                      }`}
                    >
                      <span
                        className={`hidden sm:flex absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-5 items-center justify-center rounded-full border text-[10px] shadow-sm transition-transform ${
                          unlocked
                            ? 'bg-emerald-200 border-slate-900 text-slate-950 font-bold shadow-[0_0_12px_rgba(167,243,208,0.85)]'
                            : 'bg-slate-800 border-amber-100/50 text-amber-100'
                        }`}
                      >
                        {unlocked ? '✦' : '🌱'}
                      </span>

                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="text-xs sm:text-sm font-bold tabular-nums text-slate-50">
                          {ms.amount.toLocaleString('th-TH')} ฿
                        </span>
                        <span className="text-base sm:text-lg leading-none">{ms.emoji}</span>
                      </div>

                      <p className="mt-1 text-xs sm:text-sm font-semibold text-slate-200 line-clamp-1">
                        {ms.title}
                      </p>

                      <span
                        className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-medium ${
                          unlocked
                            ? 'bg-emerald-300/15 text-emerald-200 border border-emerald-200/35'
                            : 'bg-amber-200/12 text-amber-100 border border-amber-100/30'
                        }`}
                      >
                        {unlocked ? 'ปลดล็อกแล้ว ✦' : 'กำลังสะสมยอด ✨'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-2 rounded-2xl bg-[#041714]/55 border border-emerald-200/20 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="text-xl leading-none mt-0.5">{activeMilestone.emoji}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-semibold text-slate-50">
                      {activeMilestone.title} ({activeMilestone.amount.toLocaleString('th-TH')} ฿)
                    </span>
                    {totalRaised >= activeMilestone.amount ? (
                      <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-300">
                        <CheckCircle2 className="h-3.5 w-3.5" /> ปลดล็อกเป้าหมายแล้ว ✦
                      </span>
                    ) : (
                      <span className="text-xs font-medium text-amber-200">
                        ขาดอีก {(activeMilestone.amount - totalRaised).toLocaleString('th-TH')} ฿
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] text-slate-300 mt-0.5 leading-relaxed">
                    {activeMilestone.description}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import {
  BadgeCheck,
  Camera,
  ImagePlus,
  Sparkles,
  Users,
  CheckCircle2,
  Clock,
  Heart,
} from 'lucide-react';
import { BIRTHDAY_TARGET_ISO, MILESTONES, TARGET_GOAL } from '../data/mockData';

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

function SunlitSpringLeaves({ className }) {
  return (
    <svg
      viewBox="0 0 200 170"
      fill="none"
      aria-hidden="true"
      className={className}
    >
      <path
        d="M8 164C42 118 82 76 144 26"
        stroke="#10B981"
        strokeOpacity="0.45"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse cx="44" cy="118" rx="22" ry="9" transform="rotate(-46 44 118)" fill="#6EE7B7" fillOpacity="0.72" />
      <ellipse cx="74" cy="124" rx="20" ry="8.5" transform="rotate(-12 74 124)" fill="#A7F3D0" fillOpacity="0.75" />
      <ellipse cx="82" cy="82" rx="20" ry="8.5" transform="rotate(-52 82 82)" fill="#34D399" fillOpacity="0.58" />
      <ellipse cx="112" cy="88" rx="18" ry="8" transform="rotate(-14 112 88)" fill="#BAE6FD" fillOpacity="0.72" />
      <ellipse cx="122" cy="48" rx="15" ry="7" transform="rotate(-45 122 48)" fill="#6EE7B7" fillOpacity="0.65" />
      <circle cx="148" cy="24" r="4.5" fill="#FDE047" fillOpacity="0.9" />
      <circle cx="98" cy="60" r="3.5" fill="#FB7185" fillOpacity="0.8" />
    </svg>
  );
}

export default function HeroSection({ totalRaised, donorCount, onNotify }) {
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
      onNotify?.(`อัปเดต${label}เรียบร้อยแล้ว 🌿`);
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
          {/* Bright Sunlit Spring Garden Cover Banner with Jiwoo's 3-Photo Triptych */}
          <div className="relative min-h-[264px] sm:h-76 md:h-84 w-full overflow-hidden">
            {coverImage ? (
              <img
                src={coverImage}
                alt="Jiwoo Spring Garden Cover"
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="relative h-full min-h-[264px] sm:min-h-0 w-full bg-gradient-to-br from-[#CCFBF1] via-[#E0F2FE] to-[#FEF9C3] flex flex-col items-center justify-center px-5 pt-12 pb-16 sm:py-8 text-center overflow-hidden">
                {/* Vivid 3-Photo Editorial Triptych */}
                <div className="pointer-events-none absolute inset-0 grid grid-cols-1 sm:grid-cols-3 gap-0.5 bg-white/40">
                  <div className="relative h-full w-full overflow-hidden">
                    <img
                      src="./images/jiwoo-midnight-forest.jpg"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[50%_22%] brightness-110 saturate-110"
                    />
                  </div>
                  <div className="relative hidden sm:block h-full w-full overflow-hidden">
                    <img
                      src="./images/jiwoo-ribbon-stars.jpg"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[50%_26%] brightness-105 saturate-110"
                    />
                  </div>
                  <div className="relative hidden sm:block h-full w-full overflow-hidden">
                    <img
                      src="./images/jiwoo-princess-closeup.jpg"
                      alt=""
                      aria-hidden="true"
                      className="h-full w-full object-cover object-[50%_24%] brightness-108 saturate-110"
                    />
                  </div>
                </div>

                {/* Bright Airy Pastel Sky & Mint Translucent Wash (Keeps Photos Bright & Dreamy) */}
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-emerald-50/45 via-white/35 to-[#F9FCF9]/88" />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-emerald-200/30 via-sky-100/25 to-amber-100/30" />

                {/* Sunlit Botanical Leaves at Corners */}
                <SunlitSpringLeaves className="pointer-events-none absolute -bottom-5 -left-6 h-40 w-44 sm:h-52 sm:w-56 opacity-90" />
                <SunlitSpringLeaves className="pointer-events-none absolute -bottom-5 -right-6 h-40 w-44 sm:h-52 sm:w-56 -scale-x-100 opacity-85" />

                {/* Cheerful floating nature sparkles */}
                <span className="pointer-events-none absolute top-9 left-[14%] text-lg animate-float-slow select-none drop-shadow">
                  🌿
                </span>
                <span
                  className="pointer-events-none absolute bottom-14 right-[18%] text-base animate-float-slow select-none drop-shadow"
                  style={{ animationDelay: '1.1s' }}
                >
                  🌼
                </span>
                <span
                  className="pointer-events-none absolute top-11 right-[24%] hidden sm:inline text-amber-400 text-sm animate-twinkle select-none"
                  style={{ animationDelay: '0.6s' }}
                >
                  ✦
                </span>

                {/* Frosted Bright Center Emblem Card so Title Pops Effortlessly */}
                <div className="relative rounded-3xl bg-white/80 backdrop-blur-md border border-white/95 px-5 py-4 sm:px-8 sm:py-5 shadow-[0_14px_36px_-10px_rgba(16,185,129,0.28)] max-w-2xl">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200/80 px-3 py-0.5 text-[11px] sm:text-xs font-semibold text-emerald-700 mb-1.5">
                    <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                    <span>Hearts2Hearts • Sunlit Spring Garden</span>
                  </span>

                  <h2 className="font-editorial italic text-2xl sm:text-4xl md:text-[46px] font-semibold tracking-tight text-[#0F2922] leading-tight">
                    Spring Garden —{' '}
                    <span className="text-spring">Happy Jiwoo Day 09.07</span>
                  </h2>

                  <p className="mt-1.5 text-[11px] sm:text-sm text-[#475E57] font-medium tracking-wide">
                    ୨୧ 🌿 Fresh Meadow & Pastel Ribbon • With Love from Thai S2U 🩵 ୨୧
                  </p>
                </div>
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
              className="absolute top-3.5 right-3.5 inline-flex items-center gap-1.5 rounded-full bg-white/88 hover:bg-white backdrop-blur-md border border-emerald-200/80 px-3 py-1.5 text-[11px] sm:text-xs font-semibold text-[#0F2922] shadow-sm transition-all duration-300 active:scale-95 cursor-pointer"
              title="อัปโหลดหรือเปลี่ยนภาพปกโปรเจกต์"
            >
              <ImagePlus className="h-3.5 w-3.5 text-emerald-600" />
              <span>เปลี่ยนภาพปก</span>
            </button>
          </div>

          {/* Profile Avatar + Title + Organizer + Countdown */}
          <div className="relative px-5 sm:px-8 pb-7 pt-0">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 -mt-12 sm:-mt-14">
              {/* Left: Overlapping Bright Glowing Halo Avatar + Headings */}
              <div className="flex flex-col sm:flex-row sm:items-end gap-4 sm:gap-5">
                <div className="relative w-24 h-24 sm:w-28 sm:h-28 shrink-0">
                  <div className="absolute -inset-1.5 rounded-full bg-gradient-to-tr from-emerald-400 via-sky-300 to-amber-200 opacity-85 blur-[5px]" />
                  <span className="pointer-events-none absolute -top-2 -left-1 text-emerald-500 text-xs animate-twinkle">
                    ✦
                  </span>
                  <span
                    className="pointer-events-none absolute -top-1 -right-2 text-amber-400 text-xs animate-twinkle"
                    style={{ animationDelay: '0.9s' }}
                  >
                    🌼
                  </span>

                  <div className="relative h-full w-full rounded-full p-[3px] bg-gradient-to-tr from-emerald-400 via-sky-300 to-rose-300 shadow-lg">
                    <div className="h-full w-full rounded-full overflow-hidden bg-emerald-50">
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
                    className="absolute bottom-0.5 right-0.5 flex h-7 w-7 items-center justify-center rounded-full bg-white border border-emerald-200 text-emerald-600 shadow-md hover:bg-emerald-50 transition-all duration-300 active:scale-95 cursor-pointer"
                  >
                    <Camera className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Title & Organizer Badge */}
                <div className="pt-1 sm:pb-1">
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200/80 px-2.5 py-0.5 text-xs font-semibold text-emerald-800">
                      <span>จัดทำโดย @[ชื่อบ้านโปรเจกต์]</span>
                      <BadgeCheck className="h-3.5 w-3.5 text-sky-500 fill-sky-100" />
                    </span>
                    <span className="inline-flex items-center gap-1 rounded-full bg-amber-50 border border-amber-200/80 px-2.5 py-0.5 text-[11px] font-semibold text-amber-700">
                      เปิดรับโดเนทอยู่ ✨
                    </span>
                  </div>
                  <h1 className="text-xl sm:text-2xl md:text-[28px] font-bold tracking-tight text-[#0F2922] leading-snug">
                    JIWOO DAY 2027 — Spring Garden Birthday Project 🌿🩵
                  </h1>
                  <p className="mt-1 text-sm sm:text-[15px] text-[#475E57] max-w-2xl leading-relaxed">
                    ชวนเหล่า S2U ร่วมสมทบทุนจัดโปรเจกต์วันเกิดให้น้องจีอู Hearts2Hearts ประจำปี 2027
                  </p>
                </div>
              </div>

              {/* Right: Live Countdown Timer (4 Bright Mint-Sky Glass Boxes) */}
              <div className="shrink-0">
                <div className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#475E57] mb-2">
                  <Clock className="h-3.5 w-3.5 text-emerald-500" />
                  <span>นับถอยหลังสู่วันเกิดจีอู (7 ก.ย. 2027 • 00:00 ICT)</span>
                </div>
                <div className="grid grid-cols-4 gap-2 sm:gap-2.5">
                  {countdownItems.map((unit) => (
                    <div
                      key={unit.label}
                      className="flex flex-col items-center justify-center rounded-2xl bg-gradient-to-b from-white to-emerald-50/80 border border-emerald-200/80 px-2.5 py-2 sm:px-3.5 sm:py-2.5 shadow-[0_8px_18px_-10px_rgba(16,185,129,0.28)] min-w-[64px] sm:min-w-[70px]"
                    >
                      <span className="text-lg sm:text-xl font-bold tabular-nums text-spring leading-none">
                        {unit.value}
                      </span>
                      <span className="mt-1 text-[10px] sm:text-[11px] font-medium text-[#475E57]">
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
              <div className="flex items-center gap-2 text-xs font-medium text-[#475E57] mb-1">
                <span className="inline-block h-2 w-2 rounded-full bg-emerald-400 animate-pulse" />
                <span>ยอดสมทบทุนปัจจุบัน (อัปเดตแบบเรียลไทม์)</span>
              </div>
              <div className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                <span className="text-3xl sm:text-4xl font-bold tabular-nums tracking-tight text-spring">
                  {totalRaised.toLocaleString('th-TH')} ฿
                </span>
                <span className="text-sm sm:text-base font-medium text-[#5A726A]">
                  จากเป้าหมาย {TARGET_GOAL.toLocaleString('th-TH')} ฿
                </span>
              </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-4">
              <div className="flex items-center gap-2 rounded-2xl bg-emerald-50/90 border border-emerald-200/70 px-3.5 py-2">
                <Users className="h-4 w-4 text-emerald-600" />
                <div>
                  <p className="text-[11px] text-[#475E57] leading-none">ผู้ร่วมโดเนท</p>
                  <p className="text-sm sm:text-base font-bold text-[#0F2922] tabular-nums leading-tight mt-0.5">
                    {donorCount.toLocaleString('th-TH')} คน
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 rounded-2xl bg-sky-50/90 border border-sky-200/70 px-3.5 py-2">
                <Heart className="h-4 w-4 text-rose-400 fill-rose-400" />
                <div>
                  <p className="text-[11px] text-[#475E57] leading-none">ความคืบหน้า</p>
                  <p className="text-sm sm:text-base font-bold text-sky-600 tabular-nums leading-tight mt-0.5">
                    {percentDisplay}%
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Vibrant Mint -> Sky -> Blossom Progress Bar */}
          <div className="mt-7 mb-4">
            <div className="relative pt-2 pb-3">
              <div className="relative h-4 w-full rounded-full bg-emerald-50 border border-emerald-200/80 overflow-hidden shadow-inner">
                <div
                  className="relative h-full rounded-full bg-gradient-to-r from-emerald-400 via-sky-400 to-rose-400 transition-all duration-700 ease-out overflow-hidden"
                  style={{ width: `${barWidth}%` }}
                >
                  <div className="absolute inset-0 w-1/2 bg-gradient-to-r from-transparent via-white/55 to-transparent animate-shimmer" />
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
                          ? 'bg-gradient-to-br from-emerald-50 via-white to-sky-50 border-emerald-400 shadow-[0_10px_24px_-10px_rgba(16,185,129,0.3)] ring-2 ring-emerald-200/80'
                          : unlocked
                          ? 'bg-white/95 border-emerald-100 hover:border-emerald-300'
                          : 'bg-white/85 border-slate-200/80 hover:border-sky-300'
                      }`}
                    >
                      <span
                        className={`hidden sm:flex absolute -top-2.5 left-1/2 -translate-x-1/2 h-5 w-5 items-center justify-center rounded-full border-2 text-[10px] shadow-xs transition-transform ${
                          unlocked
                            ? 'bg-emerald-500 border-white text-white font-bold'
                            : 'bg-amber-100 border-white text-amber-600'
                        }`}
                      >
                        {unlocked ? '✓' : '✨'}
                      </span>

                      <div className="flex w-full items-center justify-between gap-1">
                        <span className="text-xs sm:text-sm font-bold tabular-nums text-[#0F2922]">
                          {ms.amount.toLocaleString('th-TH')} ฿
                        </span>
                        <span className="text-base sm:text-lg leading-none">{ms.emoji}</span>
                      </div>

                      <p className="mt-1 text-xs sm:text-sm font-semibold text-[#1E3B33] line-clamp-1">
                        {ms.title}
                      </p>

                      <span
                        className={`mt-1.5 inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[10px] sm:text-[11px] font-semibold ${
                          unlocked
                            ? 'bg-emerald-100/80 text-emerald-700 border border-emerald-200/80'
                            : 'bg-amber-50 text-amber-700 border border-amber-200/80'
                        }`}
                      >
                        {unlocked ? 'ปลดล็อกแล้ว ✦' : 'กำลังสะสมยอด ✨'}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="mt-2 rounded-2xl bg-gradient-to-r from-emerald-50/90 via-white to-sky-50/90 border border-emerald-200/70 px-4 py-3 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div className="flex items-start gap-2.5">
                <span className="text-xl leading-none mt-0.5">{activeMilestone.emoji}</span>
                <div>
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="text-sm font-bold text-[#0F2922]">
                      {activeMilestone.title} ({activeMilestone.amount.toLocaleString('th-TH')} ฿)
                    </span>
                    {totalRaised >= activeMilestone.amount ? (
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-600">
                        <CheckCircle2 className="h-3.5 w-3.5" /> ปลดล็อกเป้าหมายแล้ว ✦
                      </span>
                    ) : (
                      <span className="text-xs font-semibold text-rose-500">
                        ขาดอีก {(activeMilestone.amount - totalRaised).toLocaleString('th-TH')} ฿
                      </span>
                    )}
                  </div>
                  <p className="text-xs sm:text-[13px] text-[#475E57] mt-0.5 leading-relaxed">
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

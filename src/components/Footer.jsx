import React from 'react';
import { Mail, MessageCircle, AtSign, Heart } from 'lucide-react';

export default function Footer({ onNotify }) {
  const handleContactClick = (label) => {
    onNotify?.(`กำลังเปิดช่องทางติดต่อแอดมิน: ${label} 🩵`);
  };

  return (
    <footer
      id="footer-contact"
      className="border-t border-emerald-200/15 bg-[#041411]/75 backdrop-blur-xl pb-24 md:pb-12 pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-lg font-bold text-slate-50">JIWOO DAY ✦</span>
              <span className="rounded-full bg-emerald-300/15 border border-emerald-200/35 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-200">
                🌿 09.07
              </span>
            </div>
            <p className="mt-1 text-xs text-slate-400">
              Starlit Forest Garden — Happy Jiwoo Day 2027 • Hearts2Hearts Birthday Project
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => handleContactClick('X (Twitter) @[ชื่อบ้านโปรเจกต์]')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#07201C]/80 hover:bg-emerald-300/15 border border-emerald-200/25 hover:border-emerald-200/50 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-emerald-100 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <AtSign className="h-3.5 w-3.5 text-emerald-300" />
              <span>X (Twitter)</span>
            </button>

            <button
              type="button"
              onClick={() => handleContactClick('Line OpenChat — JIWOO DAY 2027')}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#07201C]/80 hover:bg-sky-300/15 border border-emerald-200/25 hover:border-sky-200/50 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-sky-100 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-sky-300" />
              <span>Line OpenChat</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText('jiwooday.project@example.com');
                onNotify?.('คัดลอกอีเมลติดต่อทีมงานแล้ว (jiwooday.project@example.com) 🩵');
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#07201C]/80 hover:bg-purple-300/15 border border-emerald-200/25 hover:border-purple-200/50 px-4 py-2 text-xs font-semibold text-slate-200 hover:text-purple-100 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5 text-purple-200" />
              <span>Email</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-[#07201C]/60 border border-emerald-200/15 px-4 py-3 text-center">
          <p className="text-xs text-slate-300 leading-relaxed">
            โปรเจกต์นี้จัดทำขึ้นโดยแฟนคลับเพื่อฉลองวันเกิดให้น้องจีอู (Hearts2Hearts) ไม่ได้ดำเนินการโดยค่ายต้นสังกัด
          </p>
          <p className="mt-1.5 inline-flex items-center justify-center gap-1 text-[11px] text-slate-400 flex-wrap">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-emerald-300 fill-emerald-300" />
            <span>by S2U Thailand • ୨୧ Starlit Forest Garden 09.07 ✦🌿</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

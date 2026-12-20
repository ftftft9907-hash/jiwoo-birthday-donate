import React from 'react';
import { Mail, MessageCircle, AtSign, Heart } from 'lucide-react';

export default function Footer({ onNotify }) {
  const handleContactClick = (label) => {
    onNotify?.(`กำลังเปิดช่องทางติดต่อแอดมิน: ${label} 🌿`);
  };

  return (
    <footer
      id="footer-contact"
      className="border-t border-emerald-200/70 bg-white/80 backdrop-blur-md pb-24 md:pb-12 pt-10"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 space-y-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-5">
          <div className="text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2">
              <span className="text-lg font-bold text-[#0F2922]">JIWOO DAY 🌿</span>
              <span className="rounded-full bg-gradient-to-r from-emerald-100 to-sky-100 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-700">
                09.07 ✦
              </span>
            </div>
            <p className="mt-1 text-xs text-[#475E57]">
              Spring Garden — Happy Jiwoo Day 2027 • Hearts2Hearts Birthday Project
            </p>
          </div>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <button
              type="button"
              onClick={() => handleContactClick('X (Twitter) @[ชื่อบ้านโปรเจกต์]')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-emerald-50 border border-emerald-200/80 px-4 py-2 text-xs font-semibold text-[#0F2922] hover:text-emerald-700 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <AtSign className="h-3.5 w-3.5 text-emerald-500" />
              <span>X (Twitter)</span>
            </button>

            <button
              type="button"
              onClick={() => handleContactClick('Line OpenChat — JIWOO DAY 2027')}
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-sky-50 border border-emerald-200/80 px-4 py-2 text-xs font-semibold text-[#0F2922] hover:text-sky-700 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <MessageCircle className="h-3.5 w-3.5 text-sky-500" />
              <span>Line OpenChat</span>
            </button>

            <button
              type="button"
              onClick={() => {
                navigator.clipboard?.writeText('jiwooday.project@example.com');
                onNotify?.('คัดลอกอีเมลติดต่อทีมงานแล้ว (jiwooday.project@example.com) 🩵');
              }}
              className="inline-flex items-center gap-1.5 rounded-full bg-white hover:bg-rose-50 border border-emerald-200/80 px-4 py-2 text-xs font-semibold text-[#0F2922] hover:text-rose-600 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <Mail className="h-3.5 w-3.5 text-rose-400" />
              <span>Email</span>
            </button>
          </div>
        </div>

        <div className="rounded-2xl bg-emerald-50/70 border border-emerald-100 px-4 py-3 text-center">
          <p className="text-xs text-[#475E57] leading-relaxed">
            โปรเจกต์นี้จัดทำขึ้นโดยแฟนคลับเพื่อฉลองวันเกิดให้น้องจีอู (Hearts2Hearts) ไม่ได้ดำเนินการโดยค่ายต้นสังกัด
          </p>
          <p className="mt-1.5 inline-flex items-center justify-center gap-1 text-[11px] text-[#5A726A] flex-wrap">
            <span>Made with</span>
            <Heart className="h-3 w-3 text-rose-400 fill-rose-400" />
            <span>by S2U Thailand • ୨୧ Spring Garden 09.07 🌿</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

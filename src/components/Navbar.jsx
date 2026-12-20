import React, { useState } from 'react';
import { Share2, Menu, X } from 'lucide-react';

const NAV_LINKS = [
  { label: 'ร่วมโดเนท', href: '#donate', tab: null },
  { label: 'ของที่ระลึก', href: '#rewards', tab: null },
  { label: 'รายละเอียดโปรเจกต์', href: '#project-details', tab: 'plan' },
  { label: 'ความโปร่งใส', href: '#project-details', tab: 'transparency' },
  { label: 'คำถามที่พบบ่อย', href: '#faq', tab: null },
];

export default function Navbar({ onShare, onNavigateTab }) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (e, item) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    if (item.tab && onNavigateTab) {
      onNavigateTab(item.tab);
    }
    const target = document.querySelector(item.href);
    if (target) {
      const y = target.getBoundingClientRect().top + window.scrollY - 84;
      window.scrollTo({ top: y, behavior: 'smooth' });
    }
  };

  return (
    <header className="sticky top-0 z-40 glass-nav">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left: Ethereal Logo + Pastel Blue/Mint 09.07 Pill */}
          <a
            href="#top"
            onClick={(e) => {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            className="flex items-center gap-2 group transition-all duration-300 active:scale-95"
          >
            <span className="text-base sm:text-lg font-bold tracking-tight text-slate-50 group-hover:text-emerald-200 transition-colors">
              JIWOO DAY{' '}
              <span className="inline-block text-emerald-200 drop-shadow-[0_0_8px_rgba(167,243,208,0.8)] group-hover:rotate-45 transition-transform duration-300">
                ✦
              </span>
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-300/15 px-2.5 py-0.5 text-[11px] font-semibold text-sky-200 border border-emerald-200/35 shadow-[0_0_12px_rgba(110,231,183,0.22)]">
              🌿 09.07
            </span>
          </a>

          {/* Center: Desktop Smooth-Scroll Links */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="เมนูหลัก">
            {NAV_LINKS.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={(e) => handleLinkClick(e, item)}
                className="rounded-full px-3.5 py-2 text-sm font-medium text-slate-300 hover:bg-emerald-200/10 hover:text-emerald-200 transition-all duration-300 active:scale-95"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Right: Glowing Outline Share Button + Mobile Menu Toggle */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={onShare}
              className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/10 hover:bg-sky-300/20 border border-sky-200/40 px-3.5 py-2 text-xs sm:text-sm font-medium text-sky-100 shadow-[0_0_18px_-4px_rgba(147,197,253,0.45)] transition-all duration-300 active:scale-95 cursor-pointer"
            >
              <Share2 className="h-3.5 w-3.5 sm:h-4 sm:w-4 text-sky-200" />
              <span>แชร์ลิงก์</span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label="เปิดเมนูนำทาง"
              className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-slate-900/70 border border-emerald-200/25 text-slate-200 hover:bg-emerald-200/15 transition-all duration-300 active:scale-95 cursor-pointer"
            >
              {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {mobileMenuOpen && (
          <div className="lg:hidden pb-4 pt-1 border-t border-emerald-200/15 animate-modal-in">
            <nav className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  onClick={(e) => handleLinkClick(e, item)}
                  className="rounded-2xl px-4 py-2.5 text-sm font-medium text-slate-200 hover:bg-emerald-200/10 hover:text-emerald-200 transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>
        )}
      </div>
    </header>
  );
}

import React, { useEffect, useRef, useState } from 'react';
import { ArrowUp, CheckCircle2 } from 'lucide-react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import DonationForm from './components/DonationForm';
import CommunityWall from './components/CommunityWall';
import InfoSections from './components/InfoSections';
import PaymentModal from './components/PaymentModal';
import Footer from './components/Footer';
import {
  INITIAL_DONOR_COUNT,
  INITIAL_LEADERBOARD,
  INITIAL_RAISED,
  INITIAL_WISHES,
  TARGET_GOAL,
  TOTAL_SPENT,
} from './data/mockData';
import {
  GOOGLE_SHEET_PUBLIC_URL,
  isSheetConnected,
} from './config/sheetConfig';
import { fetchSheetData, sendLikeToSheet } from './services/sheetApi';

const AMBIENT_FIREFLIES = [
  { top: '10%', left: '5%', size: 'h-2.5 w-2.5', color: 'bg-emerald-200', delay: '0s' },
  { top: '24%', right: '5%', size: 'h-2.5 w-2.5', color: 'bg-sky-200', delay: '1.1s' },
  { top: '42%', left: '3%', size: 'h-2 w-2', color: 'bg-amber-100', delay: '2.0s' },
  { top: '58%', right: '4%', size: 'h-2.5 w-2.5', color: 'bg-emerald-300', delay: '0.6s' },
  { top: '74%', left: '7%', size: 'h-2 w-2', color: 'bg-teal-200', delay: '1.7s' },
  { top: '86%', right: '8%', size: 'h-2 w-2', color: 'bg-sky-200', delay: '2.4s' },
];

export default function App() {
  const [totalRaised, setTotalRaised] = useState(INITIAL_RAISED);
  const [totalSpent, setTotalSpent] = useState(TOTAL_SPENT);
  const [donorCount, setDonorCount] = useState(INITIAL_DONOR_COUNT);
  const [leaderboard, setLeaderboard] = useState(INITIAL_LEADERBOARD);
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [recentLogs, setRecentLogs] = useState([]);
  const [sheetAuditLogs, setSheetAuditLogs] = useState(null);
  const [isSyncingSheet, setIsSyncingSheet] = useState(false);

  const sheetConnected = isSheetConnected();

  const [amount, setAmount] = useState('206');
  const [donorName, setDonorName] = useState('');
  const [isAnonymous, setIsAnonymous] = useState(false);
  const [hideAmount, setHideAmount] = useState(false);
  const [wishMessage, setWishMessage] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('promptpay');

  const [activeInfoTab, setActiveInfoTab] = useState('plan');
  const [isPaymentModalOpen, setIsPaymentModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');
  const [showMobileBar, setShowMobileBar] = useState(false);

  const donationFormRef = useRef(null);
  const toastTimerRef = useRef(null);

  const showToast = (msg) => {
    setToastMessage(msg);
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    toastTimerRef.current = setTimeout(() => {
      setToastMessage('');
    }, 3200);
  };

  // Load live data from Google Sheet when GOOGLE_SCRIPT_URL is configured
  const syncFromGoogleSheet = async (silent = true) => {
    if (!sheetConnected) return;
    setIsSyncingSheet(true);
    try {
      const data = await fetchSheetData();
      if (data) {
        setTotalRaised(Number(data.totalRaised) || 0);
        setTotalSpent(Number(data.totalSpent) || 0);
        setDonorCount(Number(data.donorCount) || 0);
        setLeaderboard(Array.isArray(data.leaderboard) ? data.leaderboard : []);
        setWishes(Array.isArray(data.wishes) ? data.wishes : []);
        setSheetAuditLogs(Array.isArray(data.auditLogs) ? data.auditLogs : []);
        setRecentLogs([]);
        if (!silent) {
          showToast('ซิงค์ยอดล่าสุดจาก Google Sheet แล้ว ✦🌿');
        }
      }
    } catch (err) {
      if (!silent) {
        showToast(err.message || 'ซิงค์ Google Sheet ไม่สำเร็จ');
      }
    } finally {
      setIsSyncingSheet(false);
    }
  };

  useEffect(() => {
    if (sheetConnected) {
      syncFromGoogleSheet(true);
    }
  }, [sheetConnected]);

  useEffect(() => {
    const checkScroll = () => {
      const el = donationFormRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      setShowMobileBar(rect.bottom < 72);
    };

    checkScroll();
    window.addEventListener('scroll', checkScroll, { passive: true });
    window.addEventListener('resize', checkScroll);
    return () => {
      window.removeEventListener('scroll', checkScroll);
      window.removeEventListener('resize', checkScroll);
    };
  }, []);

  const handleShare = () => {
    const url = window.location.href;
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(url).catch(() => {});
    }
    showToast('คัดลอกลิงก์โปรเจกต์แล้ว 🩵');
  };

  const scrollToDonateForm = () => {
    const el = donationFormRef.current;
    if (!el) return;
    const y = el.getBoundingClientRect().top + window.scrollY - 84;
    window.scrollTo({ top: y, behavior: 'smooth' });
  };

  const handleSelectTierAmount = (tierAmount) => {
    setAmount(String(tierAmount));
    scrollToDonateForm();
    showToast(`เลือกยอดโดเนท ${tierAmount.toLocaleString('th-TH')} ฿ แล้ว ✦`);
  };

  const handleToggleLike = (wishId) => {
    setWishes((prev) =>
      prev.map((w) => {
        if (w.id !== wishId) return w;
        const nextLiked = !w.liked;
        sendLikeToSheet(wishId, nextLiked ? 1 : -1);
        return {
          ...w,
          liked: nextLiked,
          likes: nextLiked ? w.likes + 1 : Math.max(0, w.likes - 1),
        };
      })
    );
  };

  const handleDonationSuccess = (record) => {
    // If Google Sheet uses manual admin approval (AUTO_APPROVE: false), don't inflate live public numbers yet
    if (record.status === 'รอตรวจสอบ') {
      setWishMessage('');
      showToast('ส่งสลิปเข้า Google Sheet แล้ว รอแอดมินอนุมัติยอดนะคะ 🌿');
      return;
    }

    setTotalRaised((prev) => prev + record.amount);
    setDonorCount((prev) => prev + 1);

    const newWish = {
      id: record.serial || record.id,
      name: record.name,
      amount: record.amount,
      hideAmount: record.hideAmount,
      timestamp: 'เมื่อสักครู่',
      createdAt: Date.now(),
      message: record.message,
      likes: 1,
      liked: true,
      tint: 'moon',
      isNew: true,
    };
    setWishes((prev) => [newWish, ...prev]);

    if (!record.hideAmount) {
      setLeaderboard((prev) => {
        const existingIdx = prev.findIndex(
          (item) => item.name.toLowerCase() === record.name.toLowerCase()
        );
        let updated;
        if (existingIdx >= 0 && record.name !== 'Anonymous S2U') {
          updated = prev.map((item, idx) =>
            idx === existingIdx
              ? { ...item, amount: item.amount + record.amount }
              : item
          );
        } else {
          updated = [
            ...prev,
            {
              id: `lb-${Date.now()}`,
              name: record.name,
              amount: record.amount,
              badge: 'star',
              note: 'ผู้สนับสนุนล่าสุด ✦',
            },
          ];
        }
        return updated.sort((a, b) => b.amount - a.amount).slice(0, 5);
      });
    }

    setRecentLogs((prev) => [
      {
        id: `TX-LIVE-${Date.now()}`,
        date: record.dateLabel,
        item: `โดเนทจาก ${record.name} (${record.serial})`,
        category: 'รายรับ',
        amount: record.amount,
        type: 'income',
        status: 'ยืนยันแล้ว',
      },
      ...prev,
    ]);

    setWishMessage('');
  };

  const handleOpenGoogleSheet = () => {
    if (GOOGLE_SHEET_PUBLIC_URL && GOOGLE_SHEET_PUBLIC_URL.trim().startsWith('http')) {
      window.open(GOOGLE_SHEET_PUBLIC_URL.trim(), '_blank', 'noopener,noreferrer');
      return;
    }
    showToast('ยังไม่ได้ใส่ลิงก์ Google Sheet สาธารณะใน src/config/sheetConfig.js 📊');
  };

  const progressPct = Math.min(100, (totalRaised / TARGET_GOAL) * 100).toFixed(1);

  return (
    <div className="min-h-screen flex flex-col relative">
      {/* Ambient Nocturnal Forest Fireflies & Lush Botanical Fern/Grass Edge Framing */}
      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden" aria-hidden="true">
        {AMBIENT_FIREFLIES.map((dot, idx) => (
          <span
            key={idx}
            style={{
              top: dot.top,
              left: dot.left,
              right: dot.right,
              animationDelay: dot.delay,
            }}
            className={`absolute rounded-full ${dot.size} ${dot.color} opacity-55 blur-[1px] shadow-[0_0_16px_rgba(167,243,208,0.8)] animate-firefly`}
          />
        ))}
        {/* Lush Midnight Forest Grass & Fern Silhouettes at Bottom Viewport Edges */}
        <svg
          viewBox="0 0 320 160"
          fill="none"
          className="hidden sm:block fixed bottom-0 left-0 w-72 h-36 opacity-70"
        >
          <path d="M0 160 Q32 62 76 16 Q52 84 44 160 Z" fill="#041F19" />
          <path d="M22 160 Q72 68 134 38 Q92 98 78 160 Z" fill="#062B22" />
          <path d="M74 160 Q130 88 206 66 Q152 114 134 160 Z" fill="#07352A" />
          <path d="M138 160 Q198 110 278 102 Q220 132 198 160 Z" fill="#05231C" />
        </svg>
        <svg
          viewBox="0 0 320 160"
          fill="none"
          className="hidden sm:block fixed bottom-0 right-0 w-72 h-36 -scale-x-100 opacity-70"
        >
          <path d="M0 160 Q32 62 76 16 Q52 84 44 160 Z" fill="#041F19" />
          <path d="M22 160 Q72 68 134 38 Q92 98 78 160 Z" fill="#062B22" />
          <path d="M74 160 Q130 88 206 66 Q152 114 134 160 Z" fill="#07352A" />
          <path d="M138 160 Q198 110 278 102 Q220 132 198 160 Z" fill="#05231C" />
        </svg>
      </div>

      <Navbar
        onShare={handleShare}
        onNavigateTab={(tab) => setActiveInfoTab(tab)}
      />

      <main className="flex-1 relative z-10">
        <HeroSection
          totalRaised={totalRaised}
          donorCount={donorCount}
          sheetConnected={sheetConnected}
          isSyncingSheet={isSyncingSheet}
          onRefreshSheet={() => syncFromGoogleSheet(false)}
          onNotify={showToast}
        />

        <section className="mx-auto max-w-6xl px-4 sm:px-6 pt-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-7 items-start">
            <div className="lg:col-span-7">
              <DonationForm
                formRef={donationFormRef}
                amount={amount}
                onAmountChange={setAmount}
                donorName={donorName}
                onDonorNameChange={setDonorName}
                isAnonymous={isAnonymous}
                onToggleAnonymous={() => setIsAnonymous((prev) => !prev)}
                hideAmount={hideAmount}
                onToggleHideAmount={() => setHideAmount((prev) => !prev)}
                wishMessage={wishMessage}
                onWishMessageChange={setWishMessage}
                paymentMethod={paymentMethod}
                onPaymentMethodChange={setPaymentMethod}
                onSubmit={() => setIsPaymentModalOpen(true)}
              />
            </div>

            <div className="lg:col-span-5">
              <CommunityWall
                leaderboard={leaderboard}
                wishes={wishes}
                onToggleLike={handleToggleLike}
              />
            </div>
          </div>
        </section>

        <InfoSections
          activeTab={activeInfoTab}
          onTabChange={setActiveInfoTab}
          totalRaised={totalRaised}
          totalSpent={totalSpent}
          recentLogs={recentLogs}
          sheetAuditLogs={sheetAuditLogs}
          onSelectTierAmount={handleSelectTierAmount}
          onOpenSheet={handleOpenGoogleSheet}
        />
      </main>

      <Footer onNotify={showToast} />

      <PaymentModal
        isOpen={isPaymentModalOpen}
        onClose={() => setIsPaymentModalOpen(false)}
        donationDraft={{
          amount,
          donorName,
          isAnonymous,
          hideAmount,
          wishMessage,
          paymentMethod,
        }}
        donorNumber={donorCount + 1}
        onDonationSuccess={handleDonationSuccess}
        onNotify={showToast}
      />

      <div
        className={`md:hidden fixed bottom-3 inset-x-3 z-30 transition-all duration-300 ${
          showMobileBar && !isPaymentModalOpen
            ? 'translate-y-0 opacity-100'
            : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <div className="glass-card rounded-2xl p-2.5 pl-4 flex items-center justify-between gap-3 border-emerald-200/35 shadow-[0_0_28px_-6px_rgba(110,231,183,0.45)]">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold text-slate-300">
              ยอดสะสม {progressPct}%
            </p>
            <p className="text-sm font-bold tabular-nums text-holo truncate">
              {totalRaised.toLocaleString('th-TH')} ฿
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToDonateForm}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-200 via-sky-200 to-purple-100 px-4 py-2.5 text-xs font-bold text-slate-950 shadow-[0_0_16px_-4px_rgba(167,243,208,0.65)] active:scale-95 transition-transform cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>ร่วมโดเนทวันเกิดจีอู ✦</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 z-[70] animate-toast-pop"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#061D19]/95 backdrop-blur-xl px-4 py-2.5 text-xs sm:text-sm font-medium text-emerald-100 shadow-[0_0_24px_-6px_rgba(110,231,183,0.55)] border border-emerald-200/35 whitespace-nowrap">
            <CheckCircle2 className="h-4 w-4 text-emerald-300 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}

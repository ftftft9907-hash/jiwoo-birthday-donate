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
} from './data/mockData';

export default function App() {
  const [totalRaised, setTotalRaised] = useState(INITIAL_RAISED);
  const [donorCount, setDonorCount] = useState(INITIAL_DONOR_COUNT);
  const [leaderboard, setLeaderboard] = useState(INITIAL_LEADERBOARD);
  const [wishes, setWishes] = useState(INITIAL_WISHES);
  const [recentLogs, setRecentLogs] = useState([]);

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
    showToast(`เลือกยอดโดเนท ${tierAmount.toLocaleString('th-TH')} ฿ แล้ว 🌿`);
  };

  const handleToggleLike = (wishId) => {
    setWishes((prev) =>
      prev.map((w) => {
        if (w.id !== wishId) return w;
        const nextLiked = !w.liked;
        return {
          ...w,
          liked: nextLiked,
          likes: nextLiked ? w.likes + 1 : Math.max(0, w.likes - 1),
        };
      })
    );
  };

  const handleDonationSuccess = (record) => {
    setTotalRaised((prev) => prev + record.amount);
    setDonorCount((prev) => prev + 1);

    const newWish = {
      id: record.id,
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
              note: 'ผู้สนับสนุนล่าสุด 🌿',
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

  const progressPct = Math.min(100, (totalRaised / TARGET_GOAL) * 100).toFixed(1);

  return (
    <div className="min-h-screen flex flex-col relative">
      <Navbar
        onShare={handleShare}
        onNavigateTab={(tab) => setActiveInfoTab(tab)}
      />

      <main className="flex-1 relative z-10">
        <HeroSection
          totalRaised={totalRaised}
          donorCount={donorCount}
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
          recentLogs={recentLogs}
          onSelectTierAmount={handleSelectTierAmount}
          onOpenSheet={() =>
            showToast('กำลังเปิด Google Sheet บัญชีรายรับ-รายจ่ายสาธารณะ 📊🌿')
          }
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

      {/* Mobile Sticky Bottom Bar */}
      <div
        className={`md:hidden fixed bottom-3 inset-x-3 z-30 transition-all duration-300 ${
          showMobileBar && !isPaymentModalOpen
            ? 'translate-y-0 opacity-100'
            : 'translate-y-24 opacity-0 pointer-events-none'
        }`}
      >
        <div className="glass-card rounded-2xl p-2.5 pl-4 flex items-center justify-between gap-3 border-emerald-200 shadow-[0_12px_30px_-8px_rgba(16,185,129,0.32)]">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold text-[#5A726A]">
              ยอดสะสม {progressPct}%
            </p>
            <p className="text-sm font-bold tabular-nums text-emerald-600 truncate">
              {totalRaised.toLocaleString('th-TH')} ฿
            </p>
          </div>
          <button
            type="button"
            onClick={scrollToDonateForm}
            className="inline-flex items-center gap-1.5 rounded-xl bg-gradient-to-r from-emerald-500 to-sky-400 px-4 py-2.5 text-xs font-bold text-white shadow-sm active:scale-95 transition-transform cursor-pointer shrink-0 whitespace-nowrap"
          >
            <span>ร่วมโดเนทวันเกิดจีอู 🌿</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>

      {/* Floating Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-1/2 z-[70] animate-toast-pop"
        >
          <div className="inline-flex items-center gap-2 rounded-full bg-[#0F2922]/95 backdrop-blur-md px-4 py-2.5 text-xs sm:text-sm font-medium text-white shadow-xl border border-emerald-300/25 whitespace-nowrap">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{toastMessage}</span>
          </div>
        </div>
      )}
    </div>
  );
}

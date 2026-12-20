import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  X,
  Clock,
  Download,
  UploadCloud,
  CheckCircle2,
  AlertTriangle,
  Sparkles,
  ArrowLeft,
  Image as ImageIcon,
  RefreshCw,
  MessageCircle,
  ExternalLink,
  Copy,
} from 'lucide-react';

function buildMockQrMatrix(seedStr) {
  const size = 25;
  const grid = Array.from({ length: size }, () => Array(size).fill(false));

  const drawFinder = (r0, c0) => {
    for (let r = 0; r < 7; r++) {
      for (let c = 0; c < 7; c++) {
        const border = r === 0 || r === 6 || c === 0 || c === 6;
        const inner = r >= 2 && r <= 4 && c >= 2 && c <= 4;
        grid[r0 + r][c0 + c] = border || inner;
      }
    }
  };

  drawFinder(0, 0);
  drawFinder(0, size - 7);
  drawFinder(size - 7, 0);

  for (let i = 8; i < size - 8; i++) {
    grid[6][i] = i % 2 === 0;
    grid[i][6] = i % 2 === 0;
  }

  let hash = 2166136261;
  for (let i = 0; i < seedStr.length; i++) {
    hash ^= seedStr.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const inTopLeft = r < 8 && c < 8;
      const inTopRight = r < 8 && c >= size - 8;
      const inBottomLeft = r >= size - 8 && c < 8;
      const inCenterLogo = r >= 10 && r <= 14 && c >= 10 && c <= 14;
      if (inTopLeft || inTopRight || inBottomLeft || r === 6 || c === 6 || inCenterLogo) {
        continue;
      }
      hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619);
      grid[r][c] = (Math.abs(hash) % 100) < 46;
    }
  }
  return grid;
}

function drawFourPointStar(ctx, radius) {
  ctx.beginPath();
  for (let i = 0; i < 8; i++) {
    const r = i % 2 === 0 ? radius : radius * 0.36;
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

// Bright Cheerful Spring Garden Confetti (Mint, Sky Blue, Sunshine, Blossom Pink)
function SpringConfettiBurst({ active }) {
  const canvasRef = useRef(null);

  useEffect(() => {
    if (!active) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const dpr = window.devicePixelRatio || 1;
    const width = window.innerWidth;
    const height = window.innerHeight;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;
    ctx.scale(dpr, dpr);

    const colors = [
      '#10B981', // bright emerald
      '#34D399', // fresh mint
      '#38BDF8', // bright sky blue
      '#7DD3FC', // pastel sky
      '#FBBF24', // sunshine yellow
      '#FB7185', // blossom pink
      '#A7F3D0', // mint leaf
    ];

    const particles = Array.from({ length: 115 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 115 + (Math.random() - 0.5) * 0.45;
      const speed = 4 + Math.random() * 9.5;
      return {
        x: width / 2 + (Math.random() - 0.5) * 120,
        y: height * 0.42 + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.8,
        size: 5 + Math.random() * 7,
        color: colors[idx % colors.length],
        rotation: Math.random() * 360,
        vr: (Math.random() - 0.5) * 11,
        shape: idx % 3 === 0 ? 'star' : idx % 3 === 1 ? 'leaf' : 'circle',
        alpha: 1,
      };
    });

    let frameId;
    let ticks = 0;

    const render = () => {
      ticks += 1;
      ctx.clearRect(0, 0, width, height);
      let alive = false;

      particles.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += 0.17;
        p.vx *= 0.99;
        p.rotation += p.vr;
        if (ticks > 78) {
          p.alpha = Math.max(0, p.alpha - 0.017);
        }
        if (p.alpha > 0 && p.y < height + 40) {
          alive = true;
          ctx.save();
          ctx.globalAlpha = p.alpha;
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotation * Math.PI) / 180);
          ctx.fillStyle = p.color;
          if (p.shape === 'star') {
            drawFourPointStar(ctx, p.size * 0.85);
          } else if (p.shape === 'leaf') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.42, 0, Math.PI * 2);
            ctx.fill();
          }
          ctx.restore();
        }
      });

      if (alive && ticks < 175) {
        frameId = requestAnimationFrame(render);
      }
    };

    frameId = requestAnimationFrame(render);
    return () => cancelAnimationFrame(frameId);
  }, [active]);

  if (!active) return null;
  return (
    <canvas
      ref={canvasRef}
      className="pointer-events-none fixed inset-0 z-[60]"
    />
  );
}

function createDemoSlipDataUrl(amount) {
  const canvas = document.createElement('canvas');
  canvas.width = 480;
  canvas.height = 640;
  const ctx = canvas.getContext('2d');

  ctx.fillStyle = '#F9FCF9';
  ctx.fillRect(0, 0, 480, 640);

  const grad = ctx.createLinearGradient(0, 0, 480, 120);
  grad.addColorStop(0, '#10B981');
  grad.addColorStop(1, '#38BDF8');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 120);

  ctx.fillStyle = '#FFFFFF';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('โอนเงินสำเร็จ ✓', 36, 62);
  ctx.font = '16px sans-serif';
  ctx.fillText('PromptPay Transfer Receipt (Demo)', 36, 94);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(28, 148, 424, 440);
  ctx.strokeStyle = '#A7F3D0';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 148, 424, 440);

  ctx.fillStyle = '#475E57';
  ctx.font = '16px sans-serif';
  ctx.fillText('ผู้รับเงิน (PromptPay)', 54, 200);
  ctx.fillStyle = '#0F2922';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('[ชื่อบัญชีโปรเจกต์] JIWOO DAY', 54, 232);

  ctx.fillStyle = '#475E57';
  ctx.font = '16px sans-serif';
  ctx.fillText('จำนวนเงินที่โอน', 54, 300);
  ctx.fillStyle = '#059669';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(
    `${Number(amount).toLocaleString('th-TH', { minimumFractionDigits: 2 })} ฿`,
    54,
    344
  );

  ctx.fillStyle = '#475E57';
  ctx.font = '15px sans-serif';
  ctx.fillText('รหัสอ้างอิง: JIWOO2027-0907-SPRING', 54, 412);
  ctx.fillText('สถานะ: ตรวจสอบสลิปพร้อมเพย์สำเร็จ', 54, 446);

  ctx.fillStyle = '#ECFDF5';
  ctx.fillRect(54, 486, 372, 68);
  ctx.fillStyle = '#047857';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('🌿 สลิปตัวอย่างสำหรับทดสอบระบบ', 110, 526);

  return canvas.toDataURL('image/png');
}

export default function PaymentModal({
  isOpen,
  onClose,
  donationDraft,
  donorNumber,
  onDonationSuccess,
  onNotify,
}) {
  const [step, setStep] = useState(1);
  const [secondsLeft, setSecondsLeft] = useState(15 * 60);
  const [slipPreview, setSlipPreview] = useState(null);
  const [slipFileName, setSlipFileName] = useState('');
  const [isDragging, setIsDragging] = useState(false);
  const [isVerifying, setIsVerifying] = useState(false);
  const [simulateError, setSimulateError] = useState(false);
  const [verifyError, setVerifyError] = useState('');
  const [completedRecord, setCompletedRecord] = useState(null);

  const fileInputRef = useRef(null);

  const amount = Number(donationDraft?.amount) || 206;
  const paymentMethod = donationDraft?.paymentMethod || 'promptpay';
  const qrMatrix = useMemo(
    () => buildMockQrMatrix(`JIWOO-${amount}-${paymentMethod}`),
    [amount, paymentMethod]
  );

  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setSecondsLeft(15 * 60);
      setSlipPreview(null);
      setSlipFileName('');
      setIsVerifying(false);
      setSimulateError(false);
      setVerifyError('');
      setCompletedRecord(null);
    }
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen || step !== 1) return;
    const interval = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(interval);
  }, [isOpen, step]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const mins = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  const formattedAmount = amount.toLocaleString('th-TH', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });

  const handleSaveQr = () => {
    const canvas = document.createElement('canvas');
    canvas.width = 720;
    canvas.height = 920;
    const ctx = canvas.getContext('2d');

    const bg = ctx.createLinearGradient(0, 0, 720, 920);
    bg.addColorStop(0, '#D1FAE5');
    bg.addColorStop(0.5, '#E0F2FE');
    bg.addColorStop(1, '#FEF9C3');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 920);

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(60, 60, 600, 800, 36);
    ctx.fill();
    ctx.strokeStyle = '#6EE7B7';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = paymentMethod === 'promptpay' ? '#047857' : '#0284C7';
    ctx.beginPath();
    ctx.roundRect(60, 60, 600, 110, [36, 36, 0, 0]);
    ctx.fill();

    ctx.fillStyle = '#FFFFFF';
    ctx.textAlign = 'center';
    ctx.font = 'bold 30px sans-serif';
    ctx.fillText(
      paymentMethod === 'promptpay' ? 'THAI QR PAYMENT • PromptPay' : 'TrueMoney Wallet QR',
      360,
      115
    );
    ctx.font = '18px sans-serif';
    ctx.fillText('JIWOO DAY 2027 — Spring Garden Project 🌿🩵', 360, 148);

    const qrStartX = 160;
    const qrStartY = 215;
    const cellSize = 16;
    ctx.fillStyle = '#0F2922';
    qrMatrix.forEach((row, r) => {
      row.forEach((cell, c) => {
        if (cell) {
          ctx.fillRect(
            qrStartX + c * cellSize,
            qrStartY + r * cellSize,
            cellSize - 1,
            cellSize - 1
          );
        }
      });
    });

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(322, 377, 76, 76, 16);
    ctx.fill();
    ctx.font = '38px sans-serif';
    ctx.fillText('🌿', 360, 428);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText(`${formattedAmount} ฿`, 360, 695);

    ctx.fillStyle = '#0F2922';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText('ชื่อบัญชี: [ชื่อบัญชีโปรเจกต์]', 360, 745);

    ctx.fillStyle = '#475E57';
    ctx.font = '18px sans-serif';
    ctx.fillText('สแกนผ่านแอปธนาคารใดก็ได้ ฟรีค่าธรรมเนียม 🩵', 360, 790);

    const link = document.createElement('a');
    link.download = `JIWOO-DAY-QR-${amount}THB.png`;
    link.href = canvas.toDataURL('image/png');
    link.click();

    onNotify?.('บันทึกรูป QR Code ลงเครื่องแล้ว 🩵');
  };

  const handleFilePicked = (file) => {
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setVerifyError('กรุณาอัปโหลดไฟล์รูปภาพสลิป (.jpg, .png หรือ .webp) เท่านั้นค่ะ');
      return;
    }
    setVerifyError('');
    setSlipFileName(file.name);
    const reader = new FileReader();
    reader.onload = () => {
      setSlipPreview(reader.result);
    };
    reader.readAsDataURL(file);
  };

  const handleUseDemoSlip = () => {
    setVerifyError('');
    setSlipFileName(`slip-jiwoo-${amount}thb-demo.png`);
    setSlipPreview(createDemoSlipDataUrl(amount));
  };

  const handleVerifySlip = () => {
    if (!slipPreview) return;
    setVerifyError('');
    setIsVerifying(true);

    setTimeout(() => {
      setIsVerifying(false);

      if (simulateError) {
        setVerifyError(
          'ไม่สามารถอ่าน QR บนสลิปหรือยอดโอนไม่ตรงกับที่ระบุ กรุณาอัปโหลดภาพสลิปตัวเต็มที่ชัดเจน หรือติดต่อแอดมินเพื่อตรวจสอบให้นะคะ'
        );
        return;
      }

      const displayName = donationDraft.isAnonymous
        ? 'Anonymous S2U'
        : donationDraft.donorName?.trim() || 'S2U ผู้ใจดี';

      const wishText =
        donationDraft.wishMessage?.trim() ||
        'สุขสันต์วันเกิดนะน้องจีอู 🌿🩵 ขอให้ทุกวันสดใสเหมือนทุ่งดอกไม้และท้องฟ้าที่งดงามนะคะ!';

      const todayThai = new Date().toLocaleDateString('th-TH-u-ca-gregory', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
      });

      const record = {
        id: `wish-${Date.now()}`,
        serial: `#S2U-${String(donorNumber).padStart(4, '0')}`,
        name: displayName,
        amount,
        hideAmount: donationDraft.hideAmount,
        message: wishText,
        dateLabel: todayThai,
      };

      setCompletedRecord(record);
      setStep(3);
      onDonationSuccess(record);
    }, 2000);
  };

  // Download Bright Spring Garden Supporter Certificate PNG (with Jiwoo Cameo!)
  const handleSaveCertificate = () => {
    if (!completedRecord) return;

    const renderAndDownload = (cameoImg) => {
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1160;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 900, 1160);
      grad.addColorStop(0, '#D1FAE5');
      grad.addColorStop(0.5, '#E0F2FE');
      grad.addColorStop(1, '#FEF9C3');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 1160);

      const borderGrad = ctx.createLinearGradient(70, 70, 830, 1090);
      borderGrad.addColorStop(0, '#34D399');
      borderGrad.addColorStop(0.5, '#38BDF8');
      borderGrad.addColorStop(1, '#FB7185');

      ctx.fillStyle = '#FFFFFF';
      ctx.beginPath();
      ctx.roundRect(70, 70, 760, 1020, 44);
      ctx.fill();
      ctx.strokeStyle = borderGrad;
      ctx.lineWidth = 4;
      ctx.stroke();

      const hdr = ctx.createLinearGradient(110, 110, 790, 330);
      hdr.addColorStop(0, '#10B981');
      hdr.addColorStop(0.55, '#38BDF8');
      hdr.addColorStop(1, '#FB7185');
      ctx.fillStyle = hdr;
      ctx.beginPath();
      ctx.roundRect(110, 110, 680, 220, 32);
      ctx.fill();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#FFFFFF';
      ctx.font = '600 20px sans-serif';
      ctx.fillText('୨୧  SPRING GARDEN • OFFICIAL S2U CERTIFICATE  ୨୧', 450, 162);

      ctx.font = 'bold 46px sans-serif';
      ctx.fillText('THANK YOU, S2U! 🌿🩵', 450, 228);

      ctx.font = 'italic 24px Georgia, serif';
      ctx.fillText('Spring Garden — Happy Jiwoo Day 09.07', 450, 278);

      if (cameoImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(450, 355, 62, 0, Math.PI * 2);
        ctx.closePath();
        ctx.strokeStyle = '#FFFFFF';
        ctx.lineWidth = 6;
        ctx.stroke();
        ctx.clip();
        const aspect = cameoImg.width / cameoImg.height;
        const drawSize = 132;
        const drawW = aspect > 1 ? drawSize * aspect : drawSize;
        const drawH = aspect > 1 ? drawSize : drawSize / aspect;
        ctx.drawImage(cameoImg, 450 - drawW / 2, 355 - drawH * 0.42, drawW, drawH);
        ctx.restore();
      }

      ctx.fillStyle = '#475E57';
      ctx.font = '20px sans-serif';
      ctx.fillText('ผู้ร่วมสมทบทุน (SUPPORTER)', 450, 464);

      ctx.fillStyle = '#0F2922';
      ctx.font = 'bold 38px sans-serif';
      ctx.fillText(completedRecord.name, 450, 518);

      ctx.fillStyle = '#ECFDF5';
      ctx.beginPath();
      ctx.roundRect(260, 548, 380, 68, 34);
      ctx.fill();
      ctx.strokeStyle = '#6EE7B7';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#059669';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText(
        completedRecord.hideAmount
          ? 'ผู้สนับสนุนสุดพิเศษ 🩵'
          : `${completedRecord.amount.toLocaleString('th-TH')} ฿`,
        450,
        593
      );

      ctx.fillStyle = '#F0F9FF';
      ctx.beginPath();
      ctx.roundRect(120, 650, 660, 210, 28);
      ctx.fill();
      ctx.strokeStyle = '#BAE6FD';
      ctx.stroke();

      ctx.fillStyle = '#0284C7';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('คำอวยพรถึงจีอู 🌿', 450, 690);

      ctx.fillStyle = '#0F2922';
      ctx.font = '22px sans-serif';
      const maxChars = 34;
      const rawMsg = `"${completedRecord.message}"`;
      const lines = [];
      for (let i = 0; i < rawMsg.length; i += maxChars) {
        lines.push(rawMsg.slice(i, i + maxChars));
      }
      lines.slice(0, 4).forEach((line, idx) => {
        ctx.fillText(line, 450, 736 + idx * 32);
      });

      ctx.strokeStyle = '#A7F3D0';
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(110, 916);
      ctx.lineTo(790, 916);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#475E57';
      ctx.font = '20px sans-serif';
      ctx.fillText(
        `วันที่: ${completedRecord.dateLabel}   •   ${completedRecord.serial}   •   JIWOO DAY 09.07`,
        450,
        980
      );

      ctx.fillStyle = '#64748B';
      ctx.font = '18px sans-serif';
      ctx.fillText('จัดทำโดย @[ชื่อบ้านโปรเจกต์] • #HappyJiwooDay #Hearts2Hearts', 450, 1028);

      const link = document.createElement('a');
      link.download = `JIWOO-DAY-Spring-Certificate-${completedRecord.serial.replace('#', '')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      onNotify?.('บันทึกการ์ดขอบคุณแล้ว! พร้อมแชร์ลง X / IG Story 🌿🩵');
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => renderAndDownload(img);
    img.onerror = () => renderAndDownload(null);
    img.src = './images/jiwoo-ribbon-stars.jpg';
  };

  return (
    <>
      <SpringConfettiBurst active={step === 3} />

      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#0F2922]/45 backdrop-blur-sm p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="ขั้นตอนการร่วมโดเนท"
      >
        <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto custom-scrollbar rounded-t-3xl sm:rounded-3xl bg-white/98 backdrop-blur-xl border border-emerald-200/80 shadow-2xl animate-modal-in">
          {/* Header */}
          <div className="sticky top-0 z-10 bg-white/95 backdrop-blur-md border-b border-emerald-100 px-5 pt-4 pb-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {step === 2 && !isVerifying && (
                <button
                  type="button"
                  onClick={() => {
                    setVerifyError('');
                    setStep(1);
                  }}
                  aria-label="ย้อนกลับ"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-emerald-50 hover:bg-emerald-100 text-emerald-700 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <div>
                <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-600">
                  ขั้นตอนที่ {step} จาก 3
                </p>
                <h3 className="text-base font-bold text-[#0F2922] leading-tight">
                  {step === 1 &&
                    (paymentMethod === 'promptpay'
                      ? 'สแกน QR Code PromptPay'
                      : 'ชำระผ่าน TrueMoney Wallet')}
                  {step === 2 && 'อัปโหลดสลิปเพื่อตรวจสอบยอด'}
                  {step === 3 && 'ยืนยันการโดเนทสำเร็จ! 🌿🩵'}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-slate-100 hover:bg-rose-50 hover:text-rose-500 text-slate-500 transition-colors cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="grid grid-cols-3 gap-1.5 px-5 pt-3">
            {[1, 2, 3].map((s) => (
              <div
                key={s}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  s <= step
                    ? 'bg-gradient-to-r from-emerald-400 via-sky-400 to-rose-400'
                    : 'bg-emerald-50'
                }`}
              />
            ))}
          </div>

          {/* STEP 1 */}
          {step === 1 && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-gradient-to-r from-emerald-50 to-sky-50 border border-emerald-200/70 px-4 py-3">
                <div>
                  <p className="text-[11px] font-medium text-[#475E57]">ยอดที่ต้องโอน</p>
                  <p className="text-2xl font-bold tabular-nums text-emerald-600 leading-tight">
                    {formattedAmount} ฿
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-[#475E57]">หมดอายุใน</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-white border border-rose-200 px-2.5 py-1 text-xs font-bold tabular-nums text-rose-500 shadow-2xs mt-0.5">
                    <Clock className="h-3.5 w-3.5" />
                    {mins}:{secs}
                  </span>
                </div>
              </div>

              <div className="mx-auto max-w-[300px] rounded-3xl overflow-hidden border border-emerald-200 shadow-md bg-white">
                <div
                  className={`px-4 py-2.5 text-center text-white ${
                    paymentMethod === 'promptpay'
                      ? 'bg-gradient-to-r from-emerald-600 to-teal-600'
                      : 'bg-gradient-to-r from-sky-500 to-indigo-500'
                  }`}
                >
                  <p className="text-xs font-bold tracking-wider">
                    {paymentMethod === 'promptpay'
                      ? 'THAI QR PAYMENT • PromptPay'
                      : 'TRUEMONEY WALLET QR'}
                  </p>
                  <p className="text-[10px] opacity-90">สแกนได้ทุกแอปธนาคาร • ฟรีค่าธรรมเนียม</p>
                </div>

                <div className="p-5 flex flex-col items-center bg-white">
                  <div className="relative p-2.5 rounded-2xl bg-white border border-emerald-100 shadow-inner">
                    <svg
                      viewBox="0 0 25 25"
                      className="h-44 w-44 sm:h-48 sm:w-48"
                      shapeRendering="crispEdges"
                      aria-label="PromptPay QR Code"
                    >
                      <rect width="25" height="25" fill="#FFFFFF" />
                      {qrMatrix.map((row, r) =>
                        row.map(
                          (filled, c) =>
                            filled && (
                              <rect
                                key={`${r}-${c}`}
                                x={c}
                                y={r}
                                width="0.96"
                                height="0.96"
                                rx="0.12"
                                fill="#0F2922"
                              />
                            )
                        )
                      )}
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="h-10 w-10 rounded-xl bg-white border border-emerald-200 shadow-sm flex items-center justify-center text-xl">
                        🌿
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 text-center space-y-1">
                    <p className="text-sm font-bold text-[#0F2922]">
                      ชื่อบัญชี: [ชื่อบัญชีโปรเจกต์]
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText('080-090-7206');
                        onNotify?.('คัดลอกหมายเลขพร้อมเพย์แล้ว 🩵');
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-emerald-50 hover:bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-emerald-700 transition-colors cursor-pointer"
                    >
                      <span>
                        {paymentMethod === 'promptpay'
                          ? 'พร้อมเพย์: 080-090-7206'
                          : 'TrueMoney: 080-090-7206'}
                      </span>
                      <Copy className="h-3 w-3" />
                    </button>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                <button
                  type="button"
                  onClick={handleSaveQr}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-50 hover:bg-emerald-100 border border-emerald-200 px-4 py-3.5 text-sm font-semibold text-emerald-700 transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>บันทึกรูป QR Code ลงเครื่อง</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 hover:brightness-105 px-4 py-3.5 text-sm sm:text-base font-bold text-white shadow-md transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <span>โอนเงินเรียบร้อยแล้ว — อัปโหลดสลิป</span>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2 */}
          {step === 2 && (
            <div className="p-5 sm:p-6 space-y-5">
              {isVerifying ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative h-20 w-20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-100" />
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-emerald-500 border-r-sky-400 animate-spin" />
                    <span className="text-3xl animate-bounce">🌿</span>
                  </div>
                  <div>
                    <p className="text-base font-bold text-[#0F2922]">
                      กำลังตรวจสอบสลิปอัตโนมัติ...
                    </p>
                    <p className="text-xs text-[#475E57] mt-1">
                      รอสักครู่นะคะ ระบบกำลังยืนยันยอด {formattedAmount} ฿ 🩵
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between rounded-2xl bg-emerald-50 border border-emerald-200/70 px-4 py-2.5 text-xs">
                    <span className="text-[#475E57]">ยอดที่รอตรวจสอบ:</span>
                    <span className="font-bold text-emerald-700 text-sm tabular-nums">
                      {formattedAmount} ฿
                    </span>
                  </div>

                  <input
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    className="hidden"
                    onChange={(e) => handleFilePicked(e.target.files?.[0])}
                  />

                  {!slipPreview ? (
                    <div
                      onClick={() => fileInputRef.current?.click()}
                      onDragOver={(e) => {
                        e.preventDefault();
                        setIsDragging(true);
                      }}
                      onDragLeave={() => setIsDragging(false)}
                      onDrop={(e) => {
                        e.preventDefault();
                        setIsDragging(false);
                        handleFilePicked(e.dataTransfer.files?.[0]);
                      }}
                      className={`rounded-3xl border-2 border-dashed p-7 text-center transition-all duration-300 cursor-pointer ${
                        isDragging
                          ? 'border-emerald-400 bg-emerald-50 scale-[0.99]'
                          : 'border-emerald-200 bg-gradient-to-b from-emerald-50/50 to-sky-50/40 hover:border-emerald-400 hover:bg-emerald-50/70'
                      }`}
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-white shadow-sm text-emerald-500 mb-3">
                        <UploadCloud className="h-7 w-7" />
                      </div>
                      <p className="text-sm font-bold text-[#0F2922]">
                        แตะเพื่อเลือกรูปสลิป หรือลากไฟล์มาวางที่นี่
                      </p>
                      <p className="text-xs text-[#5A726A] mt-1">
                        รองรับไฟล์ JPG, PNG • ควรเห็น QR Code บนสลิปชัดเจน
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-emerald-200 bg-emerald-50/50 p-4 flex items-center gap-4">
                      <img
                        src={slipPreview}
                        alt="ตัวอย่างสลิปการโอน"
                        className="h-24 w-20 rounded-2xl object-cover border border-white shadow-sm shrink-0 bg-white"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-600">
                          <CheckCircle2 className="h-3.5 w-3.5" /> พร้อมตรวจสอบแล้ว
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-[#0F2922] truncate mt-0.5">
                          {slipFileName}
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="mt-2 inline-flex items-center gap-1 rounded-full bg-white border border-emerald-200 px-3 py-1 text-xs font-medium text-[#475E57] hover:text-emerald-700 transition-colors cursor-pointer"
                        >
                          <RefreshCw className="h-3 w-3" /> เปลี่ยนรูปสลิป
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-emerald-50/60 border border-emerald-100 px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={handleUseDemoSlip}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-700 hover:text-emerald-800 cursor-pointer"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>ใช้สลิปตัวอย่าง (Demo)</span>
                    </button>

                    <label className="inline-flex items-center gap-1.5 text-[11px] text-[#5A726A] cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={simulateError}
                        onChange={(e) => {
                          setSimulateError(e.target.checked);
                          setVerifyError('');
                        }}
                        className="rounded border-emerald-300 text-rose-500 focus:ring-rose-300"
                      />
                      <span>จำลองกรณีสลิปไม่ผ่าน</span>
                    </label>
                  </div>

                  {verifyError && (
                    <div className="rounded-2xl bg-rose-50 border border-rose-200 p-4 space-y-2.5 animate-modal-in">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="h-4 w-4 text-rose-500 shrink-0 mt-0.5" />
                        <div className="text-xs text-rose-700 leading-relaxed">
                          <p className="font-bold text-rose-800">ตรวจสอบสลิปไม่สำเร็จ</p>
                          <p className="mt-0.5">{verifyError}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pl-6">
                        <a
                          href="#footer-contact"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-full bg-white border border-rose-200 px-3 py-1 text-[11px] font-semibold text-rose-600 hover:bg-rose-100 transition-colors"
                        >
                          <MessageCircle className="h-3 w-3" />
                          <span>ติดต่อแอดมินทาง X / Line</span>
                          <ExternalLink className="h-2.5 w-2.5" />
                        </a>
                      </div>
                    </div>
                  )}

                  <button
                    type="button"
                    disabled={!slipPreview}
                    onClick={handleVerifySlip}
                    className={`w-full rounded-2xl px-5 py-3.5 text-sm sm:text-base font-bold text-white transition-all duration-300 ${
                      slipPreview
                        ? 'bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 hover:brightness-105 shadow-md active:scale-[0.98] cursor-pointer'
                        : 'bg-slate-200 text-slate-400 cursor-not-allowed'
                    }`}
                  >
                    ยืนยันและตรวจสอบสลิป 🌿
                  </button>
                </>
              )}
            </div>
          )}

          {/* STEP 3 */}
          {step === 3 && completedRecord && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  อัปเดตยอดโดเนทและขึ้นกำแพงคำอวยพรเรียบร้อยแล้ว!
                </span>
              </div>

              <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-emerald-400 via-sky-300 to-rose-300 shadow-[0_18px_40px_-14px_rgba(16,185,129,0.35)]">
                <div className="relative rounded-[22px] bg-gradient-to-b from-emerald-50/70 via-white to-sky-50/70 overflow-hidden">
                  <div className="bg-gradient-to-r from-emerald-500 via-sky-400 to-rose-400 px-5 pt-5 pb-11 text-center text-white relative overflow-hidden">
                    <p className="relative text-[10px] font-semibold tracking-[0.2em] uppercase opacity-95">
                      ୨୧ Spring Garden • Official S2U Certificate ୨୧
                    </p>
                    <h4 className="relative mt-1 text-2xl font-extrabold tracking-tight drop-shadow-xs">
                      THANK YOU, S2U! 🌿🩵
                    </h4>
                    <p className="relative font-editorial italic text-sm opacity-95 mt-0.5">
                      Spring Garden — Happy Jiwoo Day 09.07
                    </p>
                  </div>

                  {/* Overlapping Jiwoo Cameo */}
                  <div className="relative -mt-9 flex justify-center">
                    <div className="h-[74px] w-[74px] rounded-full p-[3px] bg-white shadow-lg ring-2 ring-emerald-200">
                      <img
                        src="./images/jiwoo-ribbon-stars.jpg"
                        alt="Jiwoo Cameo"
                        className="h-full w-full rounded-full object-cover object-[50%_28%]"
                      />
                    </div>
                  </div>

                  <div className="px-5 pt-3 pb-4 text-center space-y-3.5">
                    <div>
                      <p className="text-[11px] font-medium text-[#5A726A] uppercase tracking-wider">
                        ผู้ร่วมสมทบทุน
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-[#0F2922] mt-0.5">
                        {completedRecord.name}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 border border-emerald-200 px-4 py-1.5">
                      <Sparkles className="h-3.5 w-3.5 text-amber-500" />
                      <span className="text-sm sm:text-base font-bold text-emerald-700 tabular-nums">
                        {completedRecord.hideAmount
                          ? 'ผู้สนับสนุนสุดพิเศษ 🩵'
                          : `${completedRecord.amount.toLocaleString('th-TH')} ฿`}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-sky-50/80 border border-sky-100 px-4 py-3 text-left">
                      <p className="text-[10px] font-bold text-sky-600 mb-1">
                        คำอวยพรถึงจีอู 🌿
                      </p>
                      <p className="text-xs sm:text-sm text-[#0F2922] leading-relaxed">
                        “{completedRecord.message}”
                      </p>
                    </div>
                  </div>

                  <div className="relative flex items-center py-1">
                    <div className="h-5 w-2.5 rounded-r-full bg-emerald-100" />
                    <div className="flex-1 ticket-divider h-3 mx-2" />
                    <div className="h-5 w-2.5 rounded-l-full bg-emerald-100" />
                  </div>

                  <div className="px-5 py-3 flex items-center justify-between text-[11px] text-[#475E57]">
                    <div>
                      <span className="text-slate-400">วันที่: </span>
                      <span className="font-semibold text-[#0F2922]">
                        {completedRecord.dateLabel}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-emerald-600">
                      {completedRecord.serial}
                    </span>
                    <span className="font-semibold text-sky-600">JIWOO DAY 09.07</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleSaveCertificate}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 via-teal-400 to-sky-400 hover:brightness-105 px-4 py-3.5 text-sm font-bold text-white shadow-md transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>บันทึกการ์ดขอบคุณ (สำหรับแชร์ลง X / IG Story)</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-2xl bg-emerald-50 hover:bg-emerald-100 px-4 py-3 text-sm font-semibold text-emerald-800 transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  กลับหน้าหลัก
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </>
  );
}

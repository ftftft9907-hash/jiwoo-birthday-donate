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
import { PROJECT_META, isSheetConnected } from '../config/sheetConfig';
import { submitDonationToSheet } from '../services/sheetApi';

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
    const r = i % 2 === 0 ? radius : radius * 0.34;
    const angle = (i * Math.PI) / 4;
    const x = Math.cos(angle) * r;
    const y = Math.sin(angle) * r;
    if (i === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.closePath();
  ctx.fill();
}

// Shimmering Pastel Blue, Forest Mint & Holographic Silver Star + Leaf Confetti
function StarConfettiBurst({ active }) {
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
      '#6EE7B7', // emerald mint
      '#A7F3D0', // forest dew
      '#93C5FD', // periwinkle sky blue
      '#BAE6FD', // moonlit sky
      '#E2E8F0', // holographic silver
      '#E9D5FF', // iridescent lilac
      '#FEF3C7', // starlight champagne
    ];

    const particles = Array.from({ length: 115 }, (_, idx) => {
      const angle = (Math.PI * 2 * idx) / 115 + (Math.random() - 0.5) * 0.45;
      const speed = 3.8 + Math.random() * 9.5;
      return {
        x: width / 2 + (Math.random() - 0.5) * 120,
        y: height * 0.42 + (Math.random() - 0.5) * 60,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 4.6,
        size: 5 + Math.random() * 7,
        color: colors[idx % colors.length],
        rotation: Math.random() * 360,
        vr: (Math.random() - 0.5) * 10,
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
        p.vy += 0.16;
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
          ctx.shadowColor = p.color;
          ctx.shadowBlur = 10;
          if (p.shape === 'star') {
            drawFourPointStar(ctx, p.size * 0.85);
          } else if (p.shape === 'leaf') {
            ctx.beginPath();
            ctx.ellipse(0, 0, p.size * 0.72, p.size * 0.34, 0, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.beginPath();
            ctx.arc(0, 0, p.size * 0.36, 0, Math.PI * 2);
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

  ctx.fillStyle = '#F8FAFC';
  ctx.fillRect(0, 0, 480, 640);

  const grad = ctx.createLinearGradient(0, 0, 480, 120);
  grad.addColorStop(0, '#064E3B');
  grad.addColorStop(1, '#1E3A5F');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, 480, 120);

  ctx.fillStyle = '#F8FAFC';
  ctx.font = 'bold 26px sans-serif';
  ctx.fillText('โอนเงินสำเร็จ ✦', 36, 62);
  ctx.fillStyle = '#A7F3D0';
  ctx.font = '16px sans-serif';
  ctx.fillText('PromptPay Transfer Receipt (Demo)', 36, 94);

  ctx.fillStyle = '#FFFFFF';
  ctx.fillRect(28, 148, 424, 440);
  ctx.strokeStyle = '#CBD5E1';
  ctx.lineWidth = 2;
  ctx.strokeRect(28, 148, 424, 440);

  ctx.fillStyle = '#64748B';
  ctx.font = '16px sans-serif';
  ctx.fillText('ผู้รับเงิน (PromptPay)', 54, 200);
  ctx.fillStyle = '#0F172A';
  ctx.font = 'bold 22px sans-serif';
  ctx.fillText('[ชื่อบัญชีโปรเจกต์] JIWOO DAY', 54, 232);

  ctx.fillStyle = '#64748B';
  ctx.font = '16px sans-serif';
  ctx.fillText('จำนวนเงินที่โอน', 54, 300);
  ctx.fillStyle = '#059669';
  ctx.font = 'bold 36px sans-serif';
  ctx.fillText(
    `${Number(amount).toLocaleString('th-TH', { minimumFractionDigits: 2 })} ฿`,
    54,
    344
  );

  ctx.fillStyle = '#64748B';
  ctx.font = '15px sans-serif';
  ctx.fillText('รหัสอ้างอิง: JIWOO2027-0907-FOREST', 54, 412);
  ctx.fillText('สถานะ: ตรวจสอบสลิปพร้อมเพย์สำเร็จ', 54, 446);

  ctx.fillStyle = '#ECFDF5';
  ctx.fillRect(54, 486, 372, 68);
  ctx.fillStyle = '#047857';
  ctx.font = 'bold 16px sans-serif';
  ctx.fillText('✦ สลิปตัวอย่างสำหรับทดสอบระบบ', 110, 526);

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
    bg.addColorStop(0, '#041713');
    bg.addColorStop(0.5, '#092620');
    bg.addColorStop(1, '#081C23');
    ctx.fillStyle = bg;
    ctx.fillRect(0, 0, 720, 920);

    ctx.fillStyle = '#FFFFFF';
    ctx.beginPath();
    ctx.roundRect(60, 60, 600, 800, 36);
    ctx.fill();
    ctx.strokeStyle = '#6EE7B7';
    ctx.lineWidth = 3;
    ctx.stroke();

    ctx.fillStyle = paymentMethod === 'promptpay' ? '#064E3B' : '#1E3A8A';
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
    ctx.fillText('JIWOO DAY 2027 — Starlit Forest Garden ✦🌿🩵', 360, 148);

    const qrStartX = 160;
    const qrStartY = 215;
    const cellSize = 16;
    ctx.fillStyle = '#0F172A';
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
    ctx.fillStyle = '#059669';
    ctx.font = 'bold 38px sans-serif';
    ctx.fillText('✦', 360, 428);

    ctx.fillStyle = '#059669';
    ctx.font = 'bold 42px sans-serif';
    ctx.fillText(`${formattedAmount} ฿`, 360, 695);

    ctx.fillStyle = '#0F172A';
    ctx.font = 'bold 24px sans-serif';
    ctx.fillText(`ชื่อบัญชี: ${PROJECT_META.accountName}`, 360, 745);

    ctx.fillStyle = '#64748B';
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

  const handleVerifySlip = async () => {
    if (!slipPreview) return;
    setVerifyError('');
    setIsVerifying(true);

    // Demo error simulation toggle
    if (simulateError) {
      setTimeout(() => {
        setIsVerifying(false);
        setVerifyError(
          'ไม่สามารถอ่าน QR บนสลิปหรือยอดโอนไม่ตรงกับที่ระบุ กรุณาอัปโหลดภาพสลิปตัวเต็มที่ชัดเจน หรือติดต่อแอดมินเพื่อตรวจสอบให้นะคะ'
        );
      }, 1500);
      return;
    }

    const displayName = donationDraft.isAnonymous
      ? 'Anonymous S2U'
      : donationDraft.donorName?.trim() || 'S2U ผู้ใจดี';

    const wishText =
      donationDraft.wishMessage?.trim() ||
      'สุขสันต์วันเกิดนะน้องจีอู ✦🌿🩵 ขอให้เปล่งประกายเหมือนแสงดาวในสวนป่าแสนฝันตลอดไปนะคะ!';

    // 1. Live Google Sheet Mode
    if (isSheetConnected()) {
      try {
        const res = await submitDonationToSheet({
          amount,
          donorName: displayName,
          isAnonymous: donationDraft.isAnonymous,
          hideAmount: donationDraft.hideAmount,
          wishMessage: wishText,
          paymentMethod,
          slipBase64: slipPreview,
        });

        const record = {
          id: res.serial || `wish-${Date.now()}`,
          serial: res.serial || `#S2U-${String(donorNumber).padStart(4, '0')}`,
          name: res.name || displayName,
          amount: Number(res.amount) || amount,
          hideAmount: donationDraft.hideAmount,
          message: res.message || wishText,
          dateLabel:
            res.dateLabel ||
            new Date().toLocaleDateString('th-TH-u-ca-gregory', {
              day: 'numeric',
              month: 'short',
              year: 'numeric',
            }),
          status: res.status || 'ยืนยันแล้ว',
          syncedToSheet: true,
        };

        setIsVerifying(false);
        setCompletedRecord(record);
        setStep(3);
        onDonationSuccess(record);
      } catch (err) {
        setIsVerifying(false);
        setVerifyError(
          `ส่งข้อมูลไปยัง Google Sheet ไม่สำเร็จ (${err.message}) กรุณาลองใหม่อีกครั้ง หรือติดต่อแอดมินนะคะ`
        );
      }
      return;
    }

    // 2. Local Demo Mode (when GOOGLE_SCRIPT_URL is not yet configured)
    setTimeout(() => {
      setIsVerifying(false);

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
        status: 'ยืนยันแล้ว',
        syncedToSheet: false,
      };

      setCompletedRecord(record);
      setStep(3);
      onDonationSuccess(record);
    }, 2000);
  };

  // Download Enchanted Midnight Forest & Holographic Star Ticket Certificate PNG (with Jiwoo Cameo!)
  const handleSaveCertificate = () => {
    if (!completedRecord) return;

    const renderAndDownload = (cameoImg) => {
      const canvas = document.createElement('canvas');
      canvas.width = 900;
      canvas.height = 1160;
      const ctx = canvas.getContext('2d');

      const grad = ctx.createLinearGradient(0, 0, 900, 1160);
      grad.addColorStop(0, '#041713');
      grad.addColorStop(0.5, '#092620');
      grad.addColorStop(1, '#081C23');
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, 900, 1160);

      const glow = ctx.createRadialGradient(450, 260, 30, 450, 260, 420);
      glow.addColorStop(0, 'rgba(110, 231, 183, 0.24)');
      glow.addColorStop(1, 'rgba(110, 231, 183, 0)');
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, 900, 1160);

      const borderGrad = ctx.createLinearGradient(70, 70, 830, 1090);
      borderGrad.addColorStop(0, '#A7F3D0');
      borderGrad.addColorStop(0.5, '#BAE6FD');
      borderGrad.addColorStop(1, '#FEF3C7');

      ctx.fillStyle = 'rgba(7, 29, 25, 0.9)';
      ctx.beginPath();
      ctx.roundRect(70, 70, 760, 1020, 44);
      ctx.fill();
      ctx.strokeStyle = borderGrad;
      ctx.lineWidth = 4;
      ctx.stroke();

      const hdr = ctx.createLinearGradient(110, 110, 790, 330);
      hdr.addColorStop(0, '#064E3B');
      hdr.addColorStop(0.55, '#0F2933');
      hdr.addColorStop(1, '#1E1B4B');
      ctx.fillStyle = hdr;
      ctx.beginPath();
      ctx.roundRect(110, 110, 680, 220, 32);
      ctx.fill();
      ctx.strokeStyle = 'rgba(167, 243, 208, 0.35)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.textAlign = 'center';
      ctx.fillStyle = '#A7F3D0';
      ctx.font = '600 20px sans-serif';
      ctx.fillText('୨୧  STARLIT FOREST GARDEN • OFFICIAL S2U CERTIFICATE  ୨୧', 450, 162);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 46px sans-serif';
      ctx.fillText('THANK YOU, S2U! ✦🌿🩵', 450, 228);

      ctx.fillStyle = '#BAE6FD';
      ctx.font = 'italic 24px Georgia, serif';
      ctx.fillText('Starlit Garden — Happy Jiwoo Day 09.07', 450, 278);

      if (cameoImg) {
        ctx.save();
        ctx.beginPath();
        ctx.arc(450, 355, 62, 0, Math.PI * 2);
        ctx.closePath();
        ctx.strokeStyle = borderGrad;
        ctx.lineWidth = 5;
        ctx.stroke();
        ctx.clip();
        const aspect = cameoImg.width / cameoImg.height;
        const drawSize = 132;
        const drawW = aspect > 1 ? drawSize * aspect : drawSize;
        const drawH = aspect > 1 ? drawSize : drawSize / aspect;
        ctx.drawImage(cameoImg, 450 - drawW / 2, 355 - drawH * 0.42, drawW, drawH);
        ctx.restore();
      }

      ctx.fillStyle = '#94A3B8';
      ctx.font = '20px sans-serif';
      ctx.fillText('ผู้ร่วมสมทบทุน (SUPPORTER)', 450, 464);

      ctx.fillStyle = '#F8FAFC';
      ctx.font = 'bold 38px sans-serif';
      ctx.fillText(completedRecord.name, 450, 518);

      ctx.fillStyle = 'rgba(110, 231, 183, 0.14)';
      ctx.beginPath();
      ctx.roundRect(260, 548, 380, 68, 34);
      ctx.fill();
      ctx.strokeStyle = 'rgba(167, 243, 208, 0.45)';
      ctx.lineWidth = 2;
      ctx.stroke();

      ctx.fillStyle = '#A7F3D0';
      ctx.font = 'bold 30px sans-serif';
      ctx.fillText(
        completedRecord.hideAmount
          ? 'ผู้สนับสนุนสุดพิเศษ 🩵'
          : `${completedRecord.amount.toLocaleString('th-TH')} ฿`,
        450,
        593
      );

      ctx.fillStyle = 'rgba(4, 23, 20, 0.72)';
      ctx.beginPath();
      ctx.roundRect(120, 650, 660, 210, 28);
      ctx.fill();
      ctx.strokeStyle = 'rgba(167, 243, 208, 0.22)';
      ctx.stroke();

      ctx.fillStyle = '#FEF3C7';
      ctx.font = 'bold 18px sans-serif';
      ctx.fillText('คำอวยพรถึงจีอู ✦', 450, 690);

      ctx.fillStyle = '#E2E8F0';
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

      ctx.strokeStyle = 'rgba(167, 243, 208, 0.35)';
      ctx.setLineDash([8, 8]);
      ctx.beginPath();
      ctx.moveTo(110, 916);
      ctx.lineTo(790, 916);
      ctx.stroke();
      ctx.setLineDash([]);

      ctx.fillStyle = '#CBD5E1';
      ctx.font = '20px sans-serif';
      ctx.fillText(
        `วันที่: ${completedRecord.dateLabel}   •   ${completedRecord.serial}   •   JIWOO DAY 09.07`,
        450,
        980
      );

      ctx.fillStyle = '#94A3B8';
      ctx.font = '18px sans-serif';
      ctx.fillText('จัดทำโดย @[ชื่อบ้านโปรเจกต์] • #HappyJiwooDay #Hearts2Hearts', 450, 1028);

      const link = document.createElement('a');
      link.download = `JIWOO-DAY-Starlit-Certificate-${completedRecord.serial.replace('#', '')}.png`;
      link.href = canvas.toDataURL('image/png');
      link.click();

      onNotify?.('บันทึกการ์ดขอบคุณแล้ว! พร้อมแชร์ลง X / IG Story ✦🌿🩵');
    };

    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => renderAndDownload(img);
    img.onerror = () => renderAndDownload(null);
    img.src = './images/jiwoo-ribbon-stars.jpg';
  };

  return (
    <>
      <StarConfettiBurst active={step === 3} />

      <div
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#03100E]/75 backdrop-blur-md p-0 sm:p-4"
        role="dialog"
        aria-modal="true"
        aria-label="ขั้นตอนการร่วมโดเนท"
      >
        <div className="relative w-full max-w-lg max-h-[92vh] overflow-y-auto custom-scrollbar rounded-t-3xl sm:rounded-3xl bg-[#071D1A]/95 backdrop-blur-2xl border border-emerald-200/25 shadow-[0_24px_60px_-12px_rgba(0,0,0,0.85),0_0_40px_-10px_rgba(110,231,183,0.28)] animate-modal-in">
          <div className="sticky top-0 z-10 bg-[#071D1A]/95 backdrop-blur-md border-b border-emerald-200/15 px-5 pt-4 pb-3.5 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              {step === 2 && !isVerifying && (
                <button
                  type="button"
                  onClick={() => {
                    setVerifyError('');
                    setStep(1);
                  }}
                  aria-label="ย้อนกลับ"
                  className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0C2B26] hover:bg-emerald-200/20 text-emerald-200 transition-colors cursor-pointer"
                >
                  <ArrowLeft className="h-4 w-4" />
                </button>
              )}
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-wider text-emerald-300">
                  ขั้นตอนที่ {step} จาก 3
                </p>
                <h3 className="text-base font-bold text-slate-50 leading-tight">
                  {step === 1 &&
                    (paymentMethod === 'promptpay'
                      ? 'สแกน QR Code PromptPay'
                      : 'ชำระผ่าน TrueMoney Wallet')}
                  {step === 2 && 'อัปโหลดสลิปเพื่อตรวจสอบยอด'}
                  {step === 3 && 'ยืนยันการโดเนทสำเร็จ! ✦🌿🩵'}
                </h3>
              </div>
            </div>

            <button
              type="button"
              onClick={onClose}
              aria-label="ปิดหน้าต่าง"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#0C2B26] hover:bg-rose-400/20 hover:text-rose-200 text-slate-300 transition-colors cursor-pointer"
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
                    ? 'bg-gradient-to-r from-emerald-300 via-sky-200 to-amber-100 shadow-[0_0_10px_rgba(167,243,208,0.6)]'
                    : 'bg-[#0C2B26]'
                }`}
              />
            ))}
          </div>

          {step === 1 && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="flex items-center justify-between gap-3 rounded-2xl bg-[#041714]/75 border border-emerald-200/20 px-4 py-3">
                <div>
                  <p className="text-[11px] font-medium text-slate-400">ยอดที่ต้องโอน</p>
                  <p className="text-2xl font-bold tabular-nums text-holo leading-tight">
                    {formattedAmount} ฿
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[11px] font-medium text-slate-400">หมดอายุใน</p>
                  <span className="inline-flex items-center gap-1 rounded-full bg-emerald-300/12 border border-emerald-200/30 px-2.5 py-1 text-xs font-bold tabular-nums text-emerald-100 mt-0.5">
                    <Clock className="h-3.5 w-3.5 text-emerald-300" />
                    {mins}:{secs}
                  </span>
                </div>
              </div>

              <div className="mx-auto max-w-[300px] rounded-3xl overflow-hidden border-2 border-emerald-200/50 shadow-[0_0_32px_-8px_rgba(110,231,183,0.45)] bg-white">
                <div
                  className={`px-4 py-2.5 text-center text-white ${
                    paymentMethod === 'promptpay'
                      ? 'bg-[#064E3B]'
                      : 'bg-gradient-to-r from-teal-700 to-sky-700'
                  }`}
                >
                  <p className="text-xs font-bold tracking-wider">
                    {paymentMethod === 'promptpay'
                      ? 'THAI QR PAYMENT • PromptPay'
                      : 'TRUEMONEY WALLET QR'}
                  </p>
                  <p className="text-[10px] opacity-85">สแกนได้ทุกแอปธนาคาร • ฟรีค่าธรรมเนียม</p>
                </div>

                <div className="p-5 flex flex-col items-center bg-white">
                  <div className="relative p-2.5 rounded-2xl bg-white border border-slate-200 shadow-inner">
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
                                fill="#0F172A"
                              />
                            )
                        )
                      )}
                    </svg>
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="h-10 w-10 rounded-xl bg-white border border-emerald-200 shadow-sm flex items-center justify-center text-lg font-bold text-emerald-600">
                        ✦
                      </div>
                    </div>
                  </div>

                  <div className="mt-3.5 text-center space-y-1">
                    <p className="text-sm font-bold text-slate-900">
                      ชื่อบัญชี: {PROJECT_META.accountName}
                    </p>
                    <button
                      type="button"
                      onClick={() => {
                        navigator.clipboard?.writeText(PROJECT_META.promptPayNumber);
                        onNotify?.('คัดลอกหมายเลขพร้อมเพย์แล้ว 🩵');
                      }}
                      className="inline-flex items-center gap-1 rounded-full bg-slate-100 hover:bg-emerald-100 px-2.5 py-0.5 text-[11px] font-medium text-slate-700 hover:text-emerald-800 transition-colors cursor-pointer"
                    >
                      <span>
                        {paymentMethod === 'promptpay'
                          ? `พร้อมเพย์: ${PROJECT_META.promptPayNumber}`
                          : `TrueMoney: ${PROJECT_META.promptPayNumber}`}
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
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-emerald-300/12 hover:bg-emerald-300/20 border border-emerald-200/35 px-4 py-3.5 text-sm font-semibold text-emerald-100 transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4 text-emerald-200" />
                  <span>บันทึกรูป QR Code ลงเครื่อง</span>
                </button>

                <button
                  type="button"
                  onClick={() => setStep(2)}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-200 via-sky-200 to-purple-100 hover:brightness-105 px-4 py-3.5 text-sm sm:text-base font-bold text-slate-950 shadow-[0_0_24px_-6px_rgba(167,243,208,0.65)] transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <span>โอนเงินเรียบร้อยแล้ว — อัปโหลดสลิป</span>
                </button>
              </div>
            </div>
          )}

          {step === 2 && (
            <div className="p-5 sm:p-6 space-y-5">
              {isVerifying ? (
                <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                  <div className="relative h-20 w-20 flex items-center justify-center">
                    <div className="absolute inset-0 rounded-full border-4 border-emerald-200/15" />
                    <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-emerald-200 border-r-sky-200 animate-spin shadow-[0_0_20px_rgba(167,243,208,0.45)]" />
                    <span className="text-3xl text-holo animate-pulse">✦</span>
                  </div>
                  <div>
                    <p className="text-base font-bold text-slate-50">
                      {isSheetConnected()
                        ? 'กำลังบันทึกข้อมูลและสลิปเข้า Google Sheet...'
                        : 'กำลังตรวจสอบสลิปอัตโนมัติ...'}
                    </p>
                    <p className="text-xs text-slate-300 mt-1">
                      รอสักครู่นะคะ ระบบกำลังยืนยันยอด {formattedAmount} ฿ ✦
                    </p>
                  </div>
                </div>
              ) : (
                <>
                  <div className="flex items-center justify-between rounded-2xl bg-[#041714]/75 border border-emerald-200/20 px-4 py-2.5 text-xs">
                    <span className="text-slate-300">ยอดที่รอตรวจสอบ:</span>
                    <span className="font-bold text-emerald-200 text-sm tabular-nums">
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
                          ? 'border-emerald-200 bg-emerald-300/15 scale-[0.99]'
                          : 'border-emerald-200/30 bg-[#041714]/55 hover:border-emerald-200/60 hover:bg-emerald-300/10'
                      }`}
                    >
                      <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-emerald-300/15 border border-emerald-200/30 text-emerald-200 mb-3 shadow-[0_0_20px_-6px_rgba(110,231,183,0.45)]">
                        <UploadCloud className="h-7 w-7" />
                      </div>
                      <p className="text-sm font-bold text-slate-100">
                        แตะเพื่อเลือกรูปสลิป หรือลากไฟล์มาวางที่นี่
                      </p>
                      <p className="text-xs text-slate-400 mt-1">
                        รองรับไฟล์ JPG, PNG • ควรเห็น QR Code บนสลิปชัดเจน
                      </p>
                    </div>
                  ) : (
                    <div className="rounded-3xl border border-emerald-200/35 bg-[#041714]/65 p-4 flex items-center gap-4">
                      <img
                        src={slipPreview}
                        alt="ตัวอย่างสลิปการโอน"
                        className="h-24 w-20 rounded-2xl object-cover border border-emerald-200/30 shadow-md shrink-0 bg-white"
                      />
                      <div className="min-w-0 flex-1">
                        <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-200">
                          <CheckCircle2 className="h-3.5 w-3.5" /> พร้อมตรวจสอบแล้ว
                        </span>
                        <p className="text-xs sm:text-sm font-semibold text-slate-100 truncate mt-0.5">
                          {slipFileName}
                        </p>
                        <button
                          type="button"
                          onClick={() => fileInputRef.current?.click()}
                          className="mt-2 inline-flex items-center gap-1 rounded-full bg-[#0C2B26] border border-emerald-200/25 px-3 py-1 text-xs font-medium text-emerald-100 hover:bg-emerald-300/15 transition-colors cursor-pointer"
                        >
                          <RefreshCw className="h-3 w-3" /> เปลี่ยนรูปสลิป
                        </button>
                      </div>
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl bg-[#041714]/65 border border-emerald-200/15 px-3.5 py-2.5">
                    <button
                      type="button"
                      onClick={handleUseDemoSlip}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-200 hover:text-emerald-100 cursor-pointer"
                    >
                      <ImageIcon className="h-3.5 w-3.5" />
                      <span>ใช้สลิปตัวอย่าง (Demo)</span>
                    </button>

                    <label className="inline-flex items-center gap-1.5 text-[11px] text-slate-400 cursor-pointer select-none">
                      <input
                        type="checkbox"
                        checked={simulateError}
                        onChange={(e) => {
                          setSimulateError(e.target.checked);
                          setVerifyError('');
                        }}
                        className="rounded border-slate-600 bg-slate-900 text-emerald-300 focus:ring-emerald-300"
                      />
                      <span>จำลองกรณีสลิปไม่ผ่าน</span>
                    </label>
                  </div>

                  {verifyError && (
                    <div className="rounded-2xl bg-rose-950/50 border border-rose-300/35 p-4 space-y-2.5 animate-modal-in">
                      <div className="flex items-start gap-2.5">
                        <AlertTriangle className="h-4 w-4 text-rose-300 shrink-0 mt-0.5" />
                        <div className="text-xs text-rose-100 leading-relaxed">
                          <p className="font-bold text-rose-200">ตรวจสอบสลิปไม่สำเร็จ</p>
                          <p className="mt-0.5">{verifyError}</p>
                        </div>
                      </div>
                      <div className="flex flex-wrap items-center gap-2 pl-6">
                        <a
                          href="#footer-contact"
                          onClick={onClose}
                          className="inline-flex items-center gap-1 rounded-full bg-rose-300/15 border border-rose-200/35 px-3 py-1 text-[11px] font-semibold text-rose-100 hover:bg-rose-300/25 transition-colors"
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
                    className={`w-full rounded-2xl px-5 py-3.5 text-sm sm:text-base font-bold transition-all duration-300 ${
                      slipPreview
                        ? 'bg-gradient-to-r from-emerald-200 via-sky-200 to-purple-100 text-slate-950 hover:brightness-105 shadow-[0_0_24px_-6px_rgba(167,243,208,0.65)] active:scale-[0.98] cursor-pointer'
                        : 'bg-slate-800 text-slate-500 cursor-not-allowed'
                    }`}
                  >
                    ยืนยันและตรวจสอบสลิป ✦
                  </button>
                </>
              )}
            </div>
          )}

          {step === 3 && completedRecord && (
            <div className="p-5 sm:p-6 space-y-5">
              <div className="text-center">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/15 border border-emerald-200/35 px-3 py-1 text-xs font-semibold text-emerald-200">
                  <CheckCircle2 className="h-3.5 w-3.5 shrink-0" />
                  {completedRecord.status === 'รอตรวจสอบ'
                    ? 'ส่งสลิปเข้า Google Sheet แล้ว! รอแอดมินอนุมัติเพื่อแสดงยอดบนหน้าเว็บ 🌿'
                    : completedRecord.syncedToSheet
                    ? 'บันทึกลง Google Sheet และอัปเดตยอดบนหน้าเว็บเรียบร้อยแล้ว! ✦'
                    : 'อัปเดตยอดโดเนทและขึ้น Starlit Wish Wall เรียบร้อยแล้ว!'}
                </span>
              </div>

              <div className="relative rounded-3xl p-[2px] bg-gradient-to-br from-emerald-200 via-sky-200 to-amber-100 shadow-[0_0_40px_-8px_rgba(110,231,183,0.55)]">
                <div className="relative rounded-[22px] bg-gradient-to-b from-[#06211C] via-[#0B2326] to-[#081A24] overflow-hidden">
                  <div className="bg-gradient-to-r from-[#064E3B] via-[#0F2C36] to-[#1E1B4B] px-5 pt-5 pb-11 text-center relative overflow-hidden border-b border-emerald-200/20">
                    <div className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 h-24 w-56 rounded-full bg-emerald-300/25 blur-2xl" />
                    <span className="pointer-events-none absolute top-3 left-4 text-emerald-200/80 text-xs animate-twinkle">
                      ✦
                    </span>
                    <span className="pointer-events-none absolute bottom-3 right-4 text-amber-100/80 text-xs animate-twinkle">
                      🌿 ⋆｡°✩
                    </span>
                    <p className="relative text-[10px] font-semibold tracking-[0.2em] uppercase text-emerald-200/90">
                      ୨୧ Starlit Forest S2U Certificate ୨୧
                    </p>
                    <h4 className="relative mt-1 text-2xl font-extrabold tracking-tight text-slate-50 drop-shadow-[0_0_16px_rgba(167,243,208,0.5)]">
                      THANK YOU, S2U! ✦🌿🩵
                    </h4>
                    <p className="relative font-editorial italic text-sm text-holo mt-0.5">
                      Starlit Garden — Happy Jiwoo Day 09.07
                    </p>
                  </div>

                  <div className="relative -mt-9 flex justify-center">
                    <div className="h-[74px] w-[74px] rounded-full p-[2.5px] bg-gradient-to-tr from-emerald-200 via-sky-200 to-amber-100 shadow-[0_0_22px_rgba(167,243,208,0.55)]">
                      <img
                        src="./images/jiwoo-ribbon-stars.jpg"
                        alt="Jiwoo Starlit Cameo"
                        className="h-full w-full rounded-full object-cover object-[50%_28%]"
                      />
                    </div>
                  </div>

                  <div className="px-5 pt-3 pb-4 text-center space-y-3.5">
                    <div>
                      <p className="text-[11px] font-medium text-slate-400 uppercase tracking-wider">
                        ผู้ร่วมสมทบทุน
                      </p>
                      <p className="text-lg sm:text-xl font-bold text-slate-50 mt-0.5">
                        {completedRecord.name}
                      </p>
                    </div>

                    <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-300/12 border border-emerald-200/35 px-4 py-1.5 shadow-[0_0_18px_-6px_rgba(110,231,183,0.45)]">
                      <Sparkles className="h-3.5 w-3.5 text-amber-100" />
                      <span className="text-sm sm:text-base font-bold text-holo tabular-nums">
                        {completedRecord.hideAmount
                          ? 'ผู้สนับสนุนสุดพิเศษ 🩵'
                          : `${completedRecord.amount.toLocaleString('th-TH')} ฿`}
                      </span>
                    </div>

                    <div className="rounded-2xl bg-[#041714]/65 border border-emerald-200/20 px-4 py-3 text-left">
                      <p className="text-[10px] font-semibold text-emerald-200 mb-1">
                        คำอวยพรถึงจีอู ✦
                      </p>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        “{completedRecord.message}”
                      </p>
                    </div>
                  </div>

                  <div className="relative flex items-center py-1">
                    <div className="h-5 w-2.5 rounded-r-full bg-[#071D1A] border-r border-emerald-200/30" />
                    <div className="flex-1 ticket-divider h-3 mx-2" />
                    <div className="h-5 w-2.5 rounded-l-full bg-[#071D1A] border-l border-emerald-200/30" />
                  </div>

                  <div className="px-5 py-3 flex items-center justify-between text-[11px] text-slate-300">
                    <div>
                      <span className="text-slate-400">วันที่: </span>
                      <span className="font-semibold text-slate-100">
                        {completedRecord.dateLabel}
                      </span>
                    </div>
                    <span className="font-mono font-bold text-emerald-200">
                      {completedRecord.serial}
                    </span>
                    <span className="font-semibold text-amber-100">JIWOO DAY 09.07</span>
                  </div>
                </div>
              </div>

              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={handleSaveCertificate}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-200 via-sky-200 to-purple-100 hover:brightness-105 px-4 py-3.5 text-sm font-bold text-slate-950 shadow-[0_0_24px_-6px_rgba(167,243,208,0.65)] transition-all duration-300 active:scale-[0.98] cursor-pointer"
                >
                  <Download className="h-4 w-4" />
                  <span>บันทึกการ์ดขอบคุณ (สำหรับแชร์ลง X / IG Story)</span>
                </button>

                <button
                  type="button"
                  onClick={onClose}
                  className="w-full rounded-2xl bg-[#0C2B26] hover:bg-[#103831] border border-emerald-200/20 px-4 py-3 text-sm font-semibold text-slate-200 transition-all duration-300 active:scale-[0.98] cursor-pointer"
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

import { GOOGLE_SCRIPT_URL, isSheetConnected } from '../config/sheetConfig';

/**
 * ย่อและบีบอัดรูปสลิปก่อนส่งขึ้น Google Drive (ลดขนาดจากหลาย MB เหลือ ~100KB อัปโหลดไวไม่ค้าง)
 */
export function compressSlipImage(dataUrl, maxWidth = 960, quality = 0.78) {
  return new Promise((resolve) => {
    if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
      resolve('');
      return;
    }
    const img = new Image();
    img.onload = () => {
      const scale = img.width > maxWidth ? maxWidth / img.width : 1;
      const w = Math.round(img.width * scale);
      const h = Math.round(img.height * scale);
      const canvas = document.createElement('canvas');
      canvas.width = w;
      canvas.height = h;
      const ctx = canvas.getContext('2d');
      ctx.fillStyle = '#FFFFFF';
      ctx.fillRect(0, 0, w, h);
      ctx.drawImage(img, 0, 0, w, h);
      resolve(canvas.toDataURL('image/jpeg', quality));
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

/**
 * ดึงยอดรวม, Leaderboard, Wish Wall และ Audit Log ล่าสุดจาก Google Sheet
 */
export async function fetchSheetData() {
  if (!isSheetConnected()) return null;

  const url = `${GOOGLE_SCRIPT_URL.trim()}?t=${Date.now()}`;
  const res = await fetch(url, {
    method: 'GET',
    redirect: 'follow',
  });

  if (!res.ok) {
    throw new Error(`โหลดข้อมูลจาก Google Sheet ไม่สำเร็จ (HTTP ${res.status})`);
  }

  const data = await res.json();
  if (!data || !data.ok) {
    throw new Error(data?.error || 'Google Sheet ส่งข้อมูลผิดพลาด');
  }
  return data;
}

/**
 * ส่งข้อมูลการโดเนท + รูปสลิป ไปบันทึกลง Google Sheet & Google Drive อัตโนมัติ
 * ใช้ Content-Type: text/plain เพื่อหลีกเลี่ยง CORS Preflight ของ Google Apps Script
 */
export async function submitDonationToSheet(payload) {
  if (!isSheetConnected()) return null;

  const compressedSlip = await compressSlipImage(payload.slipBase64);

  const res = await fetch(GOOGLE_SCRIPT_URL.trim(), {
    method: 'POST',
    redirect: 'follow',
    headers: {
      'Content-Type': 'text/plain;charset=utf-8',
    },
    body: JSON.stringify({
      action: 'donate',
      amount: Number(payload.amount),
      donorName: payload.donorName || '',
      isAnonymous: Boolean(payload.isAnonymous),
      hideAmount: Boolean(payload.hideAmount),
      wishMessage: payload.wishMessage || '',
      paymentMethod: payload.paymentMethod || 'promptpay',
      slipBase64: compressedSlip,
    }),
  });

  if (!res.ok) {
    throw new Error(`ส่งข้อมูลไป Google Sheet ไม่สำเร็จ (HTTP ${res.status})`);
  }

  const data = await res.json();
  if (!data || !data.ok) {
    throw new Error(data?.error || 'บันทึกข้อมูลลง Google Sheet ไม่สำเร็จ');
  }
  return data;
}

/**
 * อัปเดตจำนวนหัวใจ (Like) ของคำอวยพรบน Google Sheet แบบ Background
 */
export async function sendLikeToSheet(serialId, delta) {
  if (!isSheetConnected() || !serialId) return;
  try {
    await fetch(GOOGLE_SCRIPT_URL.trim(), {
      method: 'POST',
      redirect: 'follow',
      headers: {
        'Content-Type': 'text/plain;charset=utf-8',
      },
      body: JSON.stringify({
        action: 'like',
        id: serialId,
        delta: delta,
      }),
    });
  } catch {
    // Non-blocking UI feedback
  }
}

/**
 * ============================================================================
 * JIWOO DAY 2027 — Google Sheets Auto-Sync Backend (Google Apps Script)
 * ============================================================================
 * ฟีเจอร์:
 * 1. สร้างชีต "Donations" และ "Expenses" อัตโนมัติพร้อมหัวตารางสวยงาม
 * 2. รับข้อมูลโดเนท + บันทึกรูปสลิปลงโฟลเดอร์ Google Drive ส่วนตัวของแอดมิน
 * 3. ส่งข้อมูลยอดรวม, Top 5, กำแพงคำอวยพร และ Audit Log กลับไปแสดงหน้าเว็บแบบเรียลไทม์
 * 4. ใช้ LockService กันข้อมูลชนกันเมื่อมีคนโดเนทพร้อมกัน
 * ============================================================================
 */

// ⚙️ ตั้งค่าหลัก (แก้ไขได้ตามต้องการ)
const CONFIG = {
  // true  = ขึ้นยอดบนหน้าเว็บทันทีหลังผู้โดเนทอัปโหลดสลิป (เหมาะสำหรับทดสอบ / เปิดใช้งานอัตโนมัติ)
  // false = บันทึกเป็น "รอตรวจสอบ" แอดมินต้องมาเปลี่ยนคอลัมน์ I เป็น "ยืนยันแล้ว" ในชีต ยอดจึงจะขึ้นหน้าเว็บ (ปลอดภัยที่สุดสำหรับรับเงินจริง)
  AUTO_APPROVE: true,

  // ชื่อโฟลเดอร์ใน Google Drive สำหรับเก็บรูปสลิป (เก็บเป็นส่วนตัว ดูได้เฉพาะเจ้าของชีต/แอดมิน)
  SLIP_FOLDER_NAME: 'JIWOO_DAY_2027_Slips',

  // ชื่อแท็บใน Google Sheet
  DONATIONS_SHEET: 'Donations',
  EXPENSES_SHEET: 'Expenses',

  // ยอดเป้าหมาย (บาท)
  TARGET_GOAL: 30000,
};

/**
 * เตรียมแท็บ Donations & Expenses พร้อมหัวตารางอัตโนมัติ (รันเองเมื่อยังไม่มี)
 */
function ensureSheets_() {
  const ss = SpreadsheetApp.getActiveSpreadsheet();

  let donSheet = ss.getSheetByName(CONFIG.DONATIONS_SHEET);
  if (!donSheet) {
    donSheet = ss.insertSheet(CONFIG.DONATIONS_SHEET);
    const headers = [
      'Serial',          // A
      'Timestamp',       // B
      'วันที่แสดงผล',      // C
      'ชื่อผู้โดเนท',      // D
      'ยอดเงิน (฿)',      // E
      'ซ่อนยอดเงิน',      // F
      'คำอวยพร',          // G
      'ช่องทาง',          // H
      'สถานะ',            // I (ยืนยันแล้ว | รอตรวจสอบ | ไม่ผ่าน)
      'จำนวนหัวใจ',       // J
      'ลิงก์รูปสลิป (Drive)', // K
    ];
    donSheet.appendRow(headers);
    donSheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#064E3B')
      .setFontColor('#FFFFFF');
    donSheet.setFrozenRows(1);
  }

  let expSheet = ss.getSheetByName(CONFIG.EXPENSES_SHEET);
  if (!expSheet) {
    expSheet = ss.insertSheet(CONFIG.EXPENSES_SHEET);
    const headers = [
      'รหัสรายการ',   // A
      'วันที่',        // B
      'รายการค่าใช้จ่าย', // C
      'หมวดหมู่',      // D
      'จำนวนเงิน (฿)', // E (กรอกเป็นตัวเลขบวก เช่น 3500)
      'สถานะ',        // F (เช่น มีใบเสร็จ)
      'ลิงก์ใบเสร็จ',  // G
    ];
    expSheet.appendRow(headers);
    expSheet.getRange(1, 1, 1, headers.length)
      .setFontWeight('bold')
      .setBackground('#0F2933')
      .setFontColor('#FFFFFF');
    expSheet.setFrozenRows(1);
  }

  return { donSheet, expSheet };
}

/**
 * หา/สร้างโฟลเดอร์เก็บสลิปใน Google Drive และบันทึกรูปจาก Base64 Data URL
 */
function saveSlipToDrive_(dataUrl, serial, donorName) {
  if (!dataUrl || typeof dataUrl !== 'string' || !dataUrl.startsWith('data:image/')) {
    return '';
  }
  try {
    const folders = DriveApp.getFoldersByName(CONFIG.SLIP_FOLDER_NAME);
    const folder = folders.hasNext()
      ? folders.next()
      : DriveApp.createFolder(CONFIG.SLIP_FOLDER_NAME);

    const parts = dataUrl.split(',');
    const metaMatch = parts[0].match(/data:(image\/[a-zA-Z0-9.+-]+);base64/);
    const mimeType = metaMatch ? metaMatch[1] : 'image/jpeg';
    const ext = mimeType.includes('png') ? 'png' : 'jpg';
    const bytes = Utilities.base64Decode(parts[1]);
    const safeName = String(donorName || 'S2U').replace(/[^a-zA-Z0-9ก-๙_-]/g, '_').slice(0, 24);
    const fileName = `${serial.replace('#', '')}_${safeName}.${ext}`;

    const blob = Utilities.newBlob(bytes, mimeType, fileName);
    const file = folder.createFile(blob);
    return file.getUrl();
  } catch (err) {
    return 'บันทึกสลิปไม่สำเร็จ: ' + err.message;
  }
}

/**
 * แปลงวันที่เป็นรูปแบบไทยสั้น (ค.ศ.) เช่น "21 ธ.ค. 2026"
 */
function formatThaiDate_(dateObj) {
  const months = [
    'ม.ค.', 'ก.พ.', 'มี.ค.', 'เม.ย.', 'พ.ค.', 'มิ.ย.',
    'ก.ค.', 'ส.ค.', 'ก.ย.', 'ต.ค.', 'พ.ย.', 'ธ.ค.',
  ];
  const d = dateObj || new Date();
  const tzDate = new Date(Utilities.formatDate(d, 'Asia/Bangkok', 'yyyy/MM/dd HH:mm:ss'));
  return `${tzDate.getDate()} ${months[tzDate.getMonth()]} ${tzDate.getFullYear()}`;
}

/**
 * สร้าง JSON Response
 */
function jsonResponse_(payload) {
  return ContentService
    .createTextOutput(JSON.stringify(payload))
    .setMimeType(ContentService.MimeType.JSON);
}

/**
 * GET: ดึงข้อมูลทั้งหมดจากชีตไปแสดงบนหน้าเว็บ (เฉพาะรายการที่สถานะ = "ยืนยันแล้ว")
 */
function doGet() {
  try {
    const { donSheet, expSheet } = ensureSheets_();

    const donRows = donSheet.getDataRange().getValues();
    const expRows = expSheet.getDataRange().getValues();

    let totalRaised = 0;
    let donorCount = 0;
    const wishes = [];
    const leaderboardMap = {};
    const auditLogs = [];

    // ข้ามแถวหัวตาราง (index 0)
    for (let i = 1; i < donRows.length; i++) {
      const row = donRows[i];
      const serial = String(row[0] || '').trim();
      if (!serial) continue;

      const status = String(row[8] || '').trim();
      if (status !== 'ยืนยันแล้ว') continue;

      const timestampMs = Number(row[1]) || Date.now();
      const dateLabel = String(row[2] || formatThaiDate_(new Date(timestampMs)));
      const name = String(row[3] || 'S2U ผู้ใจดี').trim();
      const amount = Number(row[4]) || 0;
      const hideAmount = row[5] === true || String(row[5]).toUpperCase() === 'TRUE';
      const message = String(row[6] || '').trim();
      const likes = Number(row[9]) || 0;

      totalRaised += amount;
      donorCount += 1;

      wishes.push({
        id: serial,
        name: name,
        amount: amount,
        hideAmount: hideAmount,
        timestamp: dateLabel,
        createdAt: timestampMs,
        message: message || 'สุขสันต์วันเกิดนะน้องจีอู ✦🌿🩵',
        likes: likes,
        liked: false,
        tint: ['moon', 'forest', 'holo'][i % 3],
      });

      if (!hideAmount && name !== 'Anonymous S2U') {
        const key = name.toLowerCase();
        if (!leaderboardMap[key]) {
          leaderboardMap[key] = { id: `lb-${serial}`, name: name, amount: 0, note: 'ผู้สนับสนุน S2U ✦' };
        }
        leaderboardMap[key].amount += amount;
      }

      auditLogs.push({
        id: `TX-${serial}`,
        date: dateLabel,
        item: `โดเนทจาก ${name} (${serial})`,
        category: 'รายรับ',
        amount: amount,
        type: 'income',
        status: 'ยืนยันแล้ว',
        createdAt: timestampMs,
      });
    }

    // รวมค่าใช้จ่ายจากแท็บ Expenses
    let totalSpent = 0;
    for (let i = 1; i < expRows.length; i++) {
      const row = expRows[i];
      const txId = String(row[0] || '').trim();
      const itemName = String(row[2] || '').trim();
      if (!txId && !itemName) continue;

      const expAmount = Math.abs(Number(row[4]) || 0);
      totalSpent += expAmount;

      auditLogs.push({
        id: txId || `EXP-${i}`,
        date: String(row[1] || ''),
        item: itemName,
        category: String(row[3] || 'ค่าใช้จ่าย'),
        amount: -expAmount,
        type: 'expense',
        status: String(row[5] || 'มีใบเสร็จ'),
        createdAt: 0,
      });
    }

    const leaderboard = Object.values(leaderboardMap)
      .sort((a, b) => b.amount - a.amount)
      .slice(0, 5);

    wishes.sort((a, b) => b.createdAt - a.createdAt);
    auditLogs.sort((a, b) => (b.createdAt || 0) - (a.createdAt || 0));

    return jsonResponse_({
      ok: true,
      targetGoal: CONFIG.TARGET_GOAL,
      totalRaised: totalRaised,
      totalSpent: totalSpent,
      donorCount: donorCount,
      leaderboard: leaderboard,
      wishes: wishes,
      auditLogs: auditLogs,
      updatedAt: new Date().toISOString(),
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  }
}

/**
 * POST: รับข้อมูลโดเนทใหม่ (action: 'donate') หรือกดหัวใจ (action: 'like')
 * หมายเหตุ: หน้าเว็บส่งเป็น text/plain (JSON string) เพื่อไม่ติด CORS preflight
 */
function doPost(e) {
  const lock = LockService.getScriptLock();
  try {
    lock.waitLock(15000);
    const body = JSON.parse(e.postData.contents || '{}');
    const action = body.action || 'donate';
    const { donSheet } = ensureSheets_();

    // กรณีกดถูกใจคำอวยพร
    if (action === 'like') {
      const targetSerial = String(body.id || '').trim();
      const delta = Number(body.delta) === -1 ? -1 : 1;
      const rows = donSheet.getDataRange().getValues();
      for (let i = 1; i < rows.length; i++) {
        if (String(rows[i][0]).trim() === targetSerial) {
          const nextLikes = Math.max(0, (Number(rows[i][9]) || 0) + delta);
          donSheet.getRange(i + 1, 10).setValue(nextLikes);
          return jsonResponse_({ ok: true, id: targetSerial, likes: nextLikes });
        }
      }
      return jsonResponse_({ ok: false, error: 'ไม่พบรายการคำอวยพร' });
    }

    // กรณีบันทึกยอดโดเนทใหม่
    const amount = Number(body.amount) || 0;
    if (amount < 20) {
      return jsonResponse_({ ok: false, error: 'ยอดเงินขั้นต่ำ 20 บาท' });
    }

    const now = new Date();
    const rowCount = Math.max(0, donSheet.getLastRow() - 1);
    const nextNumber = rowCount + 1;
    const serial = `#S2U-${String(nextNumber).padStart(4, '0')}`;
    const dateLabel = formatThaiDate_(now);
    const name = body.isAnonymous
      ? 'Anonymous S2U'
      : String(body.donorName || 'S2U ผู้ใจดี').trim().slice(0, 60);
    const hideAmount = Boolean(body.hideAmount);
    const message = String(body.wishMessage || 'สุขสันต์วันเกิดนะน้องจีอู ✦🌿🩵').trim().slice(0, 200);
    const paymentMethod = body.paymentMethod === 'truemoney' ? 'TrueMoney Wallet' : 'PromptPay';
    const status = CONFIG.AUTO_APPROVE ? 'ยืนยันแล้ว' : 'รอตรวจสอบ';

    // บันทึกรูปสลิปลง Google Drive (ถ้ามี)
    const slipUrl = saveSlipToDrive_(body.slipBase64, serial, name);

    donSheet.appendRow([
      serial,
      now.getTime(),
      dateLabel,
      name,
      amount,
      hideAmount,
      message,
      paymentMethod,
      status,
      1,
      slipUrl,
    ]);

    return jsonResponse_({
      ok: true,
      serial: serial,
      dateLabel: dateLabel,
      name: name,
      amount: amount,
      hideAmount: hideAmount,
      message: message,
      status: status,
      slipUrl: slipUrl,
    });
  } catch (err) {
    return jsonResponse_({ ok: false, error: err.message });
  } finally {
    lock.releaseLock();
  }
}

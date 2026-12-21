/**
 * ============================================================================
 * ตั้งค่าการเชื่อมต่อ Google Sheets & ข้อมูลโปรเจกต์ (แก้ไขที่นี่จุดเดียว!)
 * ============================================================================
 */

// 1. วาง URL ของ Google Apps Script Web App ที่ลงท้ายด้วย /exec
//    (หากเว้นว่างไว้ เว็บจะทำงานในโหมด Demo โดยอัตโนมัติ)
export const GOOGLE_SCRIPT_URL = '';

// 2. วางลิงก์ Google Sheet สาธารณะ (สำหรับปุ่ม "เปิดดูบัญชีรายรับ-รายจ่าย")
export const GOOGLE_SHEET_PUBLIC_URL = '';

// 3. ข้อมูลแสดงผลโปรเจกต์
export const PROJECT_META = {
  organizerHandle: '@[ชื่อบ้านโปรเจกต์]',
  accountName: '[ชื่อบัญชีโปรเจกต์]',
  promptPayNumber: '080-090-7206',
  contactEmail: 'jiwooday.project@example.com',
};

export const isSheetConnected = () => Boolean(GOOGLE_SCRIPT_URL && GOOGLE_SCRIPT_URL.trim().startsWith('https://'));

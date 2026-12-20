export const TARGET_GOAL = 30000;
export const INITIAL_RAISED = 21450;
export const INITIAL_DONOR_COUNT = 148;
// September 7, 2027 00:00:00 ICT (UTC+7)
export const BIRTHDAY_TARGET_ISO = '2027-09-07T00:00:00+07:00';

export const JIWOO_GALLERY = [
  {
    id: 'photo-1',
    src: './images/jiwoo-midnight-forest.jpg',
    caption: 'Midnight Forest Flash ✦',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'photo-2',
    src: './images/jiwoo-wink-forest.jpg',
    caption: 'Starlit Wink 🩵',
    objectPosition: 'object-[50%_20%]',
  },
  {
    id: 'photo-3',
    src: './images/jiwoo-ribbon-stars.jpg',
    caption: 'Pastel Ribbon & Stars ୨୧',
    objectPosition: 'object-[50%_28%]',
  },
  {
    id: 'photo-4',
    src: './images/jiwoo-princess-closeup.jpg',
    caption: 'Moonlit Fairy Tiara ⋆｡°✩',
    objectPosition: 'object-[50%_25%]',
  },
  {
    id: 'photo-5',
    src: './images/jiwoo-starlight-wand.jpg',
    caption: 'Crystal Starlight Wand ✨',
    objectPosition: 'object-[50%_22%]',
  },
  {
    id: 'photo-6',
    src: './images/jiwoo-holo-full.jpg',
    caption: 'Holographic Dream ✦',
    objectPosition: 'object-[50%_18%]',
  },
];

export const MILESTONES = [
  {
    id: 'cafe',
    amount: 10000,
    percent: 33.33,
    emoji: '🎂',
    title: 'Birthday Cafe Event',
    thaiSubtitle: 'คาเฟ่วันเกิดธีม Starlit Midnight Garden',
    description:
      'เนรมิตคาเฟ่วันเกิดให้น้องจีอูในธีมสวนป่าแสงดาวใจกลางสยาม/อารีย์ พร้อมมุมแกลเลอรี, Photo Booth กรอบโฮโลแกรม, คัพสลีฟ และของแจกฟรีให้เหล่า S2U',
  },
  {
    id: 'led',
    amount: 20000,
    percent: 66.67,
    emoji: '📺',
    title: 'LED Screen / MRT Ad',
    thaiSubtitle: 'ป้ายจอ LED ฉลองวันเกิดใจกลางเมือง',
    description:
      'ขึ้นจอ LED และป้ายโฆษณา MRT สถานีพหลโยธิน / สยาม ตลอดช่วงสัปดาห์วันเกิด (1 – 14 ก.ย. 2027) เพื่อส่งต่อแสงดาวและความรักให้จีอู',
  },
  {
    id: 'charity',
    amount: 30000,
    percent: 100,
    emoji: '🤍',
    title: 'ทำบุญในนามจีอู (Charity)',
    thaiSubtitle: 'สมทบทุนการกุศลในนาม CHOE JIWOO',
    description:
      'บริจาคทุนการศึกษาและอุปกรณ์ดนตรี-ศิลปะให้มูลนิธิเด็กในนาม "ชเว จีอู (Hearts2Hearts) & S2U Thailand" พร้อมเผยแพร่ใบอนุโมทนาบัตรโปร่งใส',
  },
];

export const PRESET_AMOUNTS = [
  {
    amount: 97,
    emoji: '✦',
    label: 'เก็บดาวให้จีอู',
    popular: false,
  },
  {
    amount: 206,
    emoji: '🎂',
    label: 'เค้กวันเกิดปี 2006',
    popular: true,
  },
  {
    amount: 500,
    emoji: '🩵',
    label: 'สมทบทุนป้าย LED',
    popular: false,
  },
  {
    amount: 907,
    emoji: '👑',
    label: 'JIWOO DAY Special',
    popular: false,
  },
];

export const QUICK_EMOJIS = ['✦', '🩵', '🎂', '🌿', '✨'];

export const INITIAL_LEADERBOARD = [
  {
    id: 'lb-1',
    name: '@jiwoostar_0907',
    amount: 2907,
    badge: 'gold',
    note: 'S2U ใต้แสงดาว ✦🩵',
  },
  {
    id: 'lb-2',
    name: 'Mimi for Jiwoo',
    amount: 2006,
    badge: 'silver',
    note: 'เพื่อเจ้าหญิงลีดเดอร์ ⋆｡°✩',
  },
  {
    id: 'lb-3',
    name: '@hearts2jiwoo_th',
    amount: 1500,
    badge: 'bronze',
    note: 'HBD ล่วงหน้าน้าา 🩵',
  },
  {
    id: 'lb-4',
    name: 'พี่พายสายเปย์น้องจีอู',
    amount: 907,
    badge: 'star',
    note: 'เปล่งประกายไปนานๆ นะลูก',
  },
  {
    id: 'lb-5',
    name: '@s2u_midnightblue',
    amount: 907,
    badge: 'star',
    note: 'เจอกันที่คาเฟ่สวนแสงดาว!',
  },
];

export const INITIAL_WISHES = [
  {
    id: 'wish-1',
    name: '@jiwoostar_0907',
    amount: 907,
    hideAmount: false,
    timestamp: '5 นาทีที่แล้ว',
    createdAt: Date.now() - 5 * 60 * 1000,
    message:
      'สุขสันต์วันเกิดล่วงหน้านะคะน้องจีอู ✦🩵 ขอบคุณที่เป็นลีดเดอร์ที่อบอุ่นและเปล่งประกายเหมือนดวงดาวของ Hearts2Hearts ขอให้ปีนี้มีแต่เรื่องดีๆ และรอยยิ้มนะคะ!',
    likes: 28,
    liked: false,
    tint: 'moon',
  },
  {
    id: 'wish-2',
    name: 'น้องมิน S2U',
    amount: 206,
    hideAmount: false,
    timestamp: '18 นาทีที่แล้ว',
    createdAt: Date.now() - 18 * 60 * 1000,
    message:
      'แฮปปี้เบิร์ดเดย์เจ้าจีอูคนเก่ง 🎂✨ ขอให้สุขภาพแข็งแรง พักผ่อนเยอะๆ น้า เหล่า S2U ไทยคอยเป็นแสงไฟเล็กๆ อยู่เคียงข้างเสมอเลย 🌿🩵',
    likes: 19,
    liked: false,
    tint: 'forest',
  },
  {
    id: 'wish-3',
    name: 'Anonymous S2U',
    amount: 500,
    hideAmount: true,
    timestamp: '42 นาทีที่แล้ว',
    createdAt: Date.now() - 42 * 60 * 1000,
    message:
      'ขอให้น้องจีอูเปล่งประกายบนเวทีไปนานๆ เลยนะคะ รักเสียงหวานๆ และความตั้งใจของน้องที่สุดเลย ⋆｡°✩🩵',
    likes: 15,
    liked: false,
    tint: 'holo',
  },
  {
    id: 'wish-4',
    name: '@cherrie_h2h',
    amount: 206,
    hideAmount: false,
    timestamp: '1 ชั่วโมงที่แล้ว',
    createdAt: Date.now() - 65 * 60 * 1000,
    message:
      'มาช่วยดันโปรเจกต์ให้ถึงเป้าทำบุญ 30,000 บาทกันค่า! 🤍 ขอให้น้องจีอูมีความสุขมากๆ ในวันเกิดปีนี้น้า 🎂✦',
    likes: 22,
    liked: false,
    tint: 'moon',
  },
  {
    id: 'wish-5',
    name: 'P’Beam (S2U)',
    amount: 97,
    hideAmount: false,
    timestamp: '2 ชั่วโมงที่แล้ว',
    createdAt: Date.now() - 130 * 60 * 1000,
    message:
      'ส่งดาวดวงเล็กๆ ให้น้องจีอู ✦✨ ขอบคุณบ้านโปรเจกต์ที่จัดงานธีมสวนแสงดาวสวยๆ แบบนี้ให้น้องนะคะ รอไปถ่ายรูปที่คาเฟ่เลย!',
    likes: 12,
    liked: false,
    tint: 'forest',
  },
  {
    id: 'wish-6',
    name: '@blue_ribbon_jw',
    amount: 1500,
    hideAmount: false,
    timestamp: '3 ชั่วโมงที่แล้ว',
    createdAt: Date.now() - 190 * 60 * 1000,
    message:
      'Happy Jiwoo Day 09.07 ୨୧ ขอให้ทุกคืนวันของจีอูอบอวลไปด้วยความรักและแสงดาวจาก S2U ทั่วโลกเลยนะคะ 🩵✨',
    likes: 34,
    liked: false,
    tint: 'holo',
  },
];

export const REWARD_TIERS = [
  {
    id: 'tier-1',
    minAmount: 97,
    tierLabel: 'Tier 1 • 97 ฿+',
    title: 'Starlit Digital Wallpaper',
    subtitle: 'เซ็ตวอลเปเปอร์มือถือ & ล็อกสกรีน 4K ธีมแสงดาว',
    badge: 'ดาวน์โหลดทันที',
    accent: 'moon',
    perks: [
      'วอลเปเปอร์มือถือ 4K จำนวน 3 ลาย (ธีม Starlit Midnight Garden)',
      'ชุดไอคอนและกรอบรูปฉลอง JIWOO DAY 09.07',
      'การ์ดขอบคุณดิจิทัลพร้อมชื่อผู้สนับสนุน',
    ],
    delivery: 'ลิงก์ดาวน์โหลดส่งให้ทันทีหลังยืนยันสลิป',
  },
  {
    id: 'tier-2',
    minAmount: 206,
    tierLabel: 'Tier 2 • 206 ฿+',
    title: 'Holographic Photocard & Sticker Set',
    subtitle: 'เซ็ตโฟโต้การ์ด + สติกเกอร์โฮโลแกรมจีอู',
    badge: 'ยอดนิยม ✦',
    accent: 'holo',
    popular: true,
    perks: [
      'สิทธิ์ทั้งหมดจาก Tier 1 (Starlit Digital Wallpaper)',
      'โฟโต้การ์ดแฟนเมดเคลือบดาวโฮโลแกรม 3 ใบ (พร้อมซอง)',
      'สติกเกอร์โฮโลแกรมไดคัทธีมริบบิ้นฟ้า & ดวงดาว 1 แผ่น',
      'โปสการ์ดคำอวยพร Starlit Garden 1 ใบ',
    ],
    delivery: 'รับฟรีที่หน้างานคาเฟ่ หรือจัดส่งไปรษณีย์ (ค่าส่ง 40 ฿)',
  },
  {
    id: 'tier-3',
    minAmount: 500,
    tierLabel: 'Tier 3 • 500 ฿+',
    title: 'Full Birthday Kit + Ribbon Keyring',
    subtitle: 'บ็อกซ์เซ็ตวันเกิดครบชุด + พวงกุญแจริบบิ้นฟ้า',
    badge: 'Limited Edition 👑',
    accent: 'premium',
    perks: [
      'สิทธิ์ทั้งหมดจาก Tier 1 & Tier 2 ครบชุด',
      'พวงกุญแจริบบิ้นสีฟ้าพาสเทลพร้อมจี้ดาวโฮโลแกรม 09.07',
      'คัพสลีฟรุ่นลิมิเต็ด + เข็มกลัด Starlit Jiwoo',
      'ขึ้นชื่อเรืองแสงพิเศษบนบอร์ดผู้สนับสนุนหน้างานคาเฟ่',
    ],
    delivery: 'รับที่หน้างานคาเฟ่ (ช่อง Fast Track) หรือจัดส่งฟรี!',
  },
];

export const PROJECT_PLANS = [
  {
    id: 'plan-cafe',
    emoji: '🎂',
    badge: 'Milestone 1 • 10,000 ฿',
    title: 'Birthday Cafe Event — "Starlit Midnight Garden"',
    date: '5 – 7 กันยายน 2027 (เวลา 10:30 – 19:00 น.)',
    location: 'โซนสยามสแควร์ / อารีย์ (รอประกาศชื่อร้านอย่างเป็นทางการ)',
    budget: '10,000 ฿',
    concept:
      'เนรมิตคาเฟ่ในบรรยากาศสวนป่ากลางคืนแสนฝัน ตกแต่งด้วยใบไม้เขียวเข้ม แสงแฟรี่ไลท์ ริบบิ้นสีฟ้าพาสเทล และดาวโฮโลแกรม มีมุมแกลเลอรีรูปน้องจีอู ตู้ Photo Booth กรอบพิเศษ และโซนแจกคัพสลีฟ & โฟโต้การ์ดฟรีให้เหล่า S2U',
    highlights: ['แกลเลอรี & มุมแสงแฟรี่ไลท์', 'คัพสลีฟ & โฟโต้การ์ดแจกหน้างาน', 'เมนูพิเศษ Moonlit Blue Milk'],
  },
  {
    id: 'plan-led',
    emoji: '📺',
    badge: 'Milestone 2 • 20,000 ฿',
    title: 'LED Screen / MRT Birthday Ad',
    date: '1 – 14 กันยายน 2027 (ฉายต่อเนื่อง 14 วัน)',
    location: 'MRT สถานีพหลโยธิน ทางออก 3 / จอ LED ย่านสยาม',
    budget: '10,000 ฿',
    concept:
      'จัดทำวิดีโอแอนิเมชันความละเอียดสูง 15 วินาที พร้อมข้อความอวยพรจากแฟนคลับชาวไทย ขึ้นฉายบนจอ LED และป้ายดิจิทัลใจกลางเมือง เพื่อให้แฟนๆ และผู้สัญจรได้ร่วมเก็บภาพความประทับใจตลอดสัปดาห์วันเกิด',
    highlights: ['ฉายวนกว่า 180 รอบ/วัน', 'วิดีโอธีม Starlit Garden 09.07', 'QR Code รวมคำอวยพรจาก S2U'],
  },
  {
    id: 'plan-charity',
    emoji: '🤍',
    badge: 'Milestone 3 • 30,000 ฿',
    title: 'ทำบุญในนามชเว จีอู (Charity Project)',
    date: '7 กันยายน 2027 (วันเกิดน้องจีอู)',
    location: 'มูลนิธิเพื่อเด็กและเยาวชนด้านดนตรีและศิลปะ (กรุงเทพฯ)',
    budget: '10,000 ฿+',
    concept:
      'ส่งต่อความสุขและความรักในวันเกิดน้องจีอู ด้วยการมอบทุนสนับสนุนอุปกรณ์ดนตรี หนังสือ และของใช้จำเป็นให้แก่น้องๆ ในนาม "CHOE JIWOO (Hearts2Hearts) & S2U Thailand" พร้อมเผยแพร่ใบเสร็จและภาพกิจกรรมครบถ้วน',
    highlights: ['บริจาคในนาม CHOE JIWOO', 'แนบใบอนุโมทนาบัตรตรวจสอบได้', 'เงินส่วนเกินเป้าสมทบเข้าการกุศลทั้งหมด'],
  },
];

export const AUDIT_LOGS = [
  {
    id: 'TX-2027-018',
    date: '20 ธ.ค. 2026',
    item: 'รับยอดโดเนทสะสมรอบสัปดาห์ที่ 3 (42 รายการ)',
    category: 'รายรับ',
    amount: 7650,
    type: 'income',
    status: 'ยืนยันแล้ว',
  },
  {
    id: 'TX-2027-017',
    date: '16 ธ.ค. 2026',
    item: 'มัดจำสถานที่จัดงาน Birthday Cafe (งวดที่ 1)',
    category: 'ค่าสถานที่',
    amount: -3500,
    type: 'expense',
    status: 'มีใบเสร็จ',
  },
  {
    id: 'TX-2027-016',
    date: '14 ธ.ค. 2026',
    item: 'ค่ามัดจำผลิตของที่ระลึก (โฟโต้การ์ดโฮโลแกรม + พวงกุญแจริบบิ้น)',
    category: 'ของที่ระลึก',
    amount: -2400,
    type: 'expense',
    status: 'มีใบเสร็จ',
  },
  {
    id: 'TX-2027-015',
    date: '12 ธ.ค. 2026',
    item: 'รับยอดโดเนทสะสมรอบสัปดาห์ที่ 2 (58 รายการ)',
    category: 'รายรับ',
    amount: 8200,
    type: 'income',
    status: 'ยืนยันแล้ว',
  },
  {
    id: 'TX-2027-014',
    date: '05 ธ.ค. 2026',
    item: 'รับยอดโดเนทเปิดตัวโปรเจกต์รอบแรก (48 รายการ)',
    category: 'รายรับ',
    amount: 5600,
    type: 'income',
    status: 'ยืนยันแล้ว',
  },
];

export const TOTAL_SPENT = 5900;

export const FAQ_ITEMS = [
  {
    id: 'faq-1',
    question: 'ระบบตรวจสอบสลิปทำงานอย่างไร และยอดจะอัปเดตเมื่อไหร่?',
    answer:
      'เมื่ออัปโหลดสลิปการโอนผ่าน PromptPay หรือ TrueMoney Wallet ระบบจะตรวจสอบความถูกต้องของสลิปอัตโนมัติภายในไม่กี่วินาที ยอดโดเนทและคำอวยพรของคุณจะขึ้นแสดงบนหน้าเว็บและกำแพงคำอวยพรทันที พร้อมรับ Starlit S2U Certificate สำหรับแชร์ลงโซเชียลค่ะ',
  },
  {
    id: 'faq-2',
    question: 'สามารถรับของที่ระลึก (Giveaway) ได้ช่องทางไหนบ้าง?',
    answer:
      'ผู้สนับสนุนตั้งแต่ 206 ฿ ขึ้นไป สามารถเลือกรับของที่ระลึกได้ 2 ช่องทาง ได้แก่ (1) รับฟรีด้วยตนเองที่หน้างาน Birthday Cafe วันที่ 5–7 ก.ย. 2027 โดยแสดงการ์ดขอบคุณหรือชื่อแอคเคาท์ X หรือ (2) จัดส่งทางไปรษณีย์ (Tier 2 ค่าส่ง 40 ฿ / Tier 3 จัดส่งฟรี!) โดยทีมงานจะเปิดฟอร์มกรอกที่อยู่ให้ก่อนวันงาน 2 สัปดาห์ค่ะ',
  },
  {
    id: 'faq-3',
    question: 'กรณีโอนเงินแล้วแต่ระบบแจ้งว่าสลิปไม่ผ่าน ต้องทำอย่างไร?',
    answer:
      'ไม่ต้องกังวลนะคะ! หากสลิปมีรอยครอป ภาพไม่ชัด หรือโอนผ่านแอปที่ระบบอ่าน QR บนสลิปไม่สำเร็จ สามารถแคปหน้าจอสลิปตัวเต็มพร้อมระบุชื่อแอคเคาท์ X และคำอวยพร ส่งมาทาง DM ของ X (@[ชื่อบ้านโปรเจกต์]) หรือ Line OpenChat เพื่อให้แอดมินตรวจสอบและอัปเดตยอดให้ด้วยตนเองภายใน 15–30 นาทีค่ะ',
  },
  {
    id: 'faq-4',
    question: 'หากยอดโดเนททะลุเป้าหมาย 30,000 ฿ จะนำเงินส่วนเกินไปทำอะไร?',
    answer:
      'เงินส่วนเกินจากเป้าหมายทุกบาททุกสตางค์จะถูกนำไปอัปเกรดคุณภาพโปรเจกต์ (เช่น เพิ่มจำนวนวันฉายจอ LED หรือเพิ่มจำนวนของแจกหน้างานคาเฟ่) และส่วนที่เหลือหลังหักค่าใช้จ่ายทั้งหมดจะนำไปสมทบทุน "โครงการทำบุญในนาม ชเว จีอู (Hearts2Hearts)" 100% พร้อมสรุปบัญชีและใบเสร็จทุกใบใน Google Sheet สาธารณะค่ะ',
  },
];

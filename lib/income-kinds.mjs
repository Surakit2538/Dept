/**
 * ประเภทรายรับ (เก็บในช่อง category ของ wallet_entries type=income และ wallet_templates)
 * รายการเก่าที่ไม่มีประเภท: เดาจากชื่อตอนแสดงผล ไม่แก้ข้อมูลเก่า
 * โบนัสไม่นับในงบแนะนำ (เข้าทีเดียวก้อนใหญ่ งบเดือนนั้นจะพุ่ง)
 * ห้าม import แพ็กเกจ npm (ใช้ทั้งเซิร์ฟเวอร์และเว็บ)
 */
export const INCOME_KINDS = [
    { key: "salary", label: "เงินเดือน" },
    { key: "bonus", label: "โบนัส" },
    { key: "side", label: "รายได้เสริม" },
    { key: "other", label: "อื่นๆ" }
];
const KEYS = new Set(INCOME_KINDS.map((k) => k.key));
const LABEL = Object.fromEntries(INCOME_KINDS.map((k) => [k.key, k.label]));

export const isIncomeKind = (k) => KEYS.has(k);
export const incomeKindLabel = (k) => LABEL[k] || LABEL.other;

/** เดาประเภทจากชื่อรายการ */
export function guessIncomeKind(desc) {
    const s = String(desc || "").toLowerCase();
    if (/โบนัส|bonus/.test(s)) return "bonus";
    if (/เงินเดือน|ค่าจ้าง|salary|payroll/.test(s)) return "salary";
    if (/ขาย|ฟรีแลนซ์|freelance|ค่าคอม|รับจ้าง|งานพิเศษ|พาร์ทไทม์|part.?time/.test(s)) return "side";
    return "other";
}

/** ประเภทของรายการ: ที่เก็บไว้ > เดาจากชื่อ */
export function incomeKindOf(entry) {
    const c = entry && entry.category;
    return isIncomeKind(c) ? c : guessIncomeKind(entry && entry.desc);
}

/** นับในงบแนะนำไหม */
export const countsInBudget = (kind) => kind !== "bonus";

/** เดือนที่ถามเรื่องปรับเงินเดือน (มี.ค.) */
export const RAISE_MONTH = "03";

/**
 * ถึงเวลาถาม "ปีนี้ปรับเงินเดือนไหม" หรือยัง (t = แม่แบบ wallet_templates)
 * ถามตั้งแต่ 1 มี.ค. จนกว่าจะตอบ · raiseYear = ปีที่ตอบแล้ว · raiseAsk = เดือนที่ขอให้ถามใหม่
 * เงินเดือนที่เพิ่งตั้งตั้งแต่ มี.ค. ปีนี้ = ยอดใหม่อยู่แล้ว ไม่ถาม
 */
export function raiseDue(t, today) {
    const year = String(today).slice(0, 4);
    const month = String(today).slice(0, 7);
    if (!t || t.active === false || t.type !== "income" || incomeKindOf(t) !== "salary") return false;
    if (month < `${year}-${RAISE_MONTH}` || String(t.raiseYear || "") >= year) return false;
    if (t.raiseAsk && month < t.raiseAsk) return false;
    return String(t.createdAt || "").slice(0, 7) < `${year}-${RAISE_MONTH}`;
}

/** ยอดของแม่แบบในเดือนนั้น (ตั้งปรับยอดล่วงหน้าไว้ = ใช้ยอดใหม่เมื่อถึงเดือน) */
export const templateAmount = (t, month) => (t.nextFrom && month >= t.nextFrom ? t.nextAmount : t.amount);

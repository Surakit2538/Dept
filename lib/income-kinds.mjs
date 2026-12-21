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

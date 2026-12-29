/**
 * Dept Money - ฟังก์ชันหลักสำหรับสแกนสลิป (ไม่แตะฐานข้อมูล ทดสอบได้ด้วย node --test)
 * - parseSlipText: แกะยอดเงิน/ธนาคาร/ผู้รับ/เลขอ้างอิง จากข้อความ OCR
 * - buildEqualSplits: หารเท่าแบบไม่เศษหาย (หน่วยสตางค์)
 * - resolveParticipants: แปลงรายชื่อที่เลือกจาก Shortcut เป็นชื่อสมาชิกจริง
 */
import crypto from "crypto";

const THAI_MONTH_PATTERN =
    "ม\\.?ค\\.?|ก\\.?พ\\.?|มี\\.?ค\\.?|เม\\.?ย\\.?|พ\\.?ค\\.?|มิ\\.?ย\\.?|ก\\.?ค\\.?|ส\\.?ค\\.?|ก\\.?ย\\.?|ต\\.?ค\\.?|พ\\.?ย\\.?|ธ\\.?ค\\.?";
const EN_MONTH_PATTERN = "jan|feb|mar|apr|may|jun|jul|aug|sep|oct|nov|dec";

// ==========================================
// 🔧 เครื่องมือทั่วไป
// ==========================================
export function normalizeOcrText(text) {
    let s = Array.isArray(text) ? text.join("\n") : String(text ?? "");
    // เลขไทย -> เลขอารบิก
    s = s.replace(/[๐-๙]/g, (d) => String(d.charCodeAt(0) - 0x0e50));
    // อักขระล่องหน / ช่องว่างพิเศษ
    s = s.replace(/[ ​‎‏⁠﻿]/g, " ").replace(/\r/g, "");
    return s.slice(0, 20000);
}

export function formatBaht(num) {
    const val = Number(num) || 0;
    return "฿" + val.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
}

export function getBangkokDateString(date = new Date()) {
    const parts = new Intl.DateTimeFormat("en-US", {
        timeZone: "Asia/Bangkok",
        year: "numeric",
        month: "2-digit",
        day: "2-digit"
    }).formatToParts(date);
    const get = (t) => parts.find((p) => p.type === t)?.value;
    return `${get("year")}-${get("month")}-${get("day")}`;
}

export function normalizeName(name) {
    return String(name ?? "").replace(/\s+/g, " ").trim().toUpperCase();
}

const TEA_RE = /ชา(?:เย็น|ไทย|เขียว|นม|มะนาว|ไข่มุก|ดำ|ร้อน|มะลิ)|(?:^|\s)ชา(?:\s|$)|ร้านชา/;

export function resolveIcon(desc = "", bank = "") {
    const text = (desc + " " + bank).toLowerCase();
    // "ชา" ต้องเป็นเครื่องดื่มจริง: Live Text มักอ่าน "ชำระ" เป็น "ชาระ" (เคยทำให้จ่ายบิลกลายเป็นหมวดกาแฟ) และ ชาบู = อาหาร
    if (text.includes("coffee") || text.includes("cafe") || text.includes("กาแฟ") || TEA_RE.test(text)) return "fa-mug-hot";
    if (text.includes("food") || text.includes("อาหาร") || text.includes("ข้าว") || text.includes("ส้มตำ") || text.includes("kfc") || text.includes("mcdonald")) return "fa-utensils";
    if (text.includes("oil") || text.includes("ปั๊ม") || text.includes("น้ำมัน") || text.includes("ptt") || text.includes("bcp") || text.includes("shell")) return "fa-gas-pump";
    if (text.includes("seven") || text.includes("7-11") || text.includes("cj") || text.includes("lotus") || text.includes("big c") || text.includes("mart")) return "fa-shopping-basket";
    if (text.includes("shopee") || text.includes("lazada") || text.includes("tiktok")) return "fa-shopping-bag";
    if (text.includes("grab") || text.includes("lineman") || text.includes("robinhood")) return "fa-motorcycle";
    if (text.includes("bill") || text.includes("ค่าน้ำ") || text.includes("ค่าไฟ") || text.includes("เน็ต")) return "fa-file-invoice-dollar";
    return "fa-receipt";
}

// ==========================================
// 🏦 ธนาคาร (เลือกชื่อที่ปรากฏก่อนสุดในสลิป)
// ==========================================
const BANKS = [
    ["KBANK", /k\s*plus|kplus|kbank|make\s*by\s*k|กสิกร/i],
    ["SCB", /scb|ไทยพาณิชย์|cardx/i],
    ["KTB", /krungthai|กรุงไทย/i],
    ["TTB", /\bttb\b|ทหารไทยธนชาต|ธนชาต/i],
    ["UOB", /\buob\b|tmrw/i],
    ["BAY", /krungsri|กรุงศรี|\bkept\b|uchoose/i],
    ["DIME", /\bdime\b/i],
    ["BBL", /bualuang|bangkok\s*bank|ธนาคารกรุงเทพ|ธ\.\s*กรุงเทพ/i],
    ["GSB", /\bgsb\b|ออมสิน|mymo/i],
    ["GHB", /ธอส|อาคารสงเคราะห์/i]
];

export function detectBank(text) {
    let best = null;
    for (const [code, re] of BANKS) {
        const m = re.exec(text);
        if (m && (best === null || m.index < best.index)) best = { code, index: m.index };
    }
    return best ? best.code : "TRANSFER";
}

// ==========================================
// 💰 ยอดเงิน
// ==========================================
const AMOUNT_RE = /(?<![\d.,])(\d{1,3}(?:,\d{3})+|\d+)\.(\d{2})(?!\d|\.\d)/g;
const LABEL_RE = /(จำนวนเงิน|จำนวน|ยอดเงิน|ยอดโอน|ยอดชำระ|ยอดรวม|ยอดสุทธิ|amount|total)/i;
const FEE_RE = /(ค่าธรรมเนียม|ค่าบริการ|ค่าธรรมเนียมการโอน|fee|vat|ภาษี)/i;
const BALANCE_RE = /(คงเหลือ|balance|วงเงิน|limit|ยอดที่ใช้ได้)/i;

export function extractAmount(text) {
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const candidates = [];

    lines.forEach((line, i) => {
        const prev = i > 0 ? lines[i - 1] : "";
        AMOUNT_RE.lastIndex = 0;
        let m;
        while ((m = AMOUNT_RE.exec(line)) !== null) {
            const value = parseFloat(m[1].replace(/,/g, "") + "." + m[2]);
            if (!(value > 0) || value > 99999999) continue;

            const before = line.slice(0, m.index);
            const after = line.slice(m.index + m[0].length);
            const beforeEmpty = before.replace(/[:：\s฿]/g, "") === "";
            const ctx = beforeEmpty ? prev : before;

            if (FEE_RE.test(ctx) || BALANCE_RE.test(ctx)) continue;
            if (/^\s*น(\.|\s|$)/.test(after)) continue; // เวลา เช่น 14.23 น.

            let score = 0;
            if (LABEL_RE.test(ctx)) score += 10;
            if (/^\s*(บาท|baht|thb)/i.test(after) || /(฿|thb|บาท)\s*$/i.test(before)) score += 3;
            candidates.push({ value, score, order: candidates.length });
        }
    });

    const scored = candidates.filter((c) => c.score >= 3);
    if (scored.length > 0) {
        scored.sort((a, b) => b.score - a.score || a.order - b.order);
        return scored[0].value;
    }
    // ถ้าไม่มีป้ายกำกับเลย แต่มีตัวเลขทศนิยมแค่ค่าเดียว ให้ถือว่าเป็นยอดเงิน
    const unique = [...new Set(candidates.map((c) => c.value))];
    return unique.length === 1 ? unique[0] : 0;
}

// ==========================================
// 👤 ผู้รับ / ร้านค้า
// ==========================================
const PAYEE_LABEL_TH = /^(?:ไปยัง|โอนให้|ผู้รับเงิน|ชื่อบัญชีผู้รับ|ชื่อผู้รับ|ผู้รับ|ชำระให้|ชื่อร้านค้า|ร้านค้า|ถึง)\s*[:：]?\s*(.*)$/;
const PAYEE_LABEL_EN = /^(?:to|payee|merchant)(?:\s*[:：]\s*|\s+|$)(.*)$/i;
const TITLE_RE = /^(นาย|นางสาว|นาง|น\.ส\.|นส\.|mr\.?|mrs\.?|ms\.?|miss|บจก\.?|บริษัท|หจก\.?|ร้าน)\s*\S/i;

function isNoiseLine(line) {
    const s = line.trim();
    if (!s) return true;
    if (/^[xX*\d\-\s]{6,}$/.test(s)) return true; // เลขบัญชี
    if (/[xX*]{2,}/.test(s) && /\d/.test(s)) return true; // xxx-x-x1234-x
    if (/^(ธ\.|ธนาคาร|bank\b)/i.test(s)) return true;
    if (/^\d[\d,]*\.\d{2}/.test(s)) return true;
    if (LABEL_RE.test(s) || FEE_RE.test(s)) return true;
    if (/^(จาก|from|เลขที่|รหัส|วันที่|เวลา|สถานะ|โอนเงินสำเร็จ|จ่ายบิลสำเร็จ|ชำระเงินสำเร็จ|รายการสำเร็จ|ทำรายการสำเร็จ|บันทึกช่วยจำ|memo|biller)/i.test(s)) return true;
    if (/\d{1,2}:\d{2}/.test(s)) return true; // เวลา
    // ข้อความโฆษณา/คำอธิบายท้ายสลิป (เช่น "สามารถสแกนคิวอาร์โค้ดนี้เพื่อตรวจสอบสลิป") ไม่ใช่ชื่อผู้รับ
    if (/สามารถสแกน|สแกน.{0,12}(คิวอาร์|qr)|(คิวอาร์|qr).{0,16}(ตรวจสอบ|สลิป)|ตรวจสอบสลิป|ตรวจสอบสถานะ|ขอบคุณที่ใช้|scan\s+(this\s+)?qr|verify\s+(this\s+)?slip/i.test(s)) return true;
    if (new RegExp(`\\d{1,2}\\s*(${THAI_MONTH_PATTERN})\\s*\\d{2,4}`).test(s)) return true; // วันที่แบบไทย
    return false;
}

// ไอคอนหน้าชื่อผู้รับ (เช่น รูปโทรศัพท์ของพร้อมเพย์ใน SCB) ที่ Live Text อ่านเป็น "0)" "O)" "(0)" "[]" (12 ธ.ค. 2569 ได้ "0) นาง ...")
const ICON_JUNK_RE = /^[(\[{]?[0-9OoDdQ@©®|lI]{0,2}[)\]}]\s+/;
const TITLE_AFTER_JUNK_RE = /^[^\u0E00-\u0E7FA-Za-z]{1,3}\s+(?=(?:นาย|นางสาว|นาง|น\.ส\.|นส\.)\s*\S)/;

function cleanPayee(s) {
    return String(s)
        .trim()
        .replace(ICON_JUNK_RE, "")
        .replace(TITLE_AFTER_JUNK_RE, "")
        .replace(/[xX*\d\-]{6,}\s*$/, "")
        .replace(/\s+/g, " ")
        .trim()
        .slice(0, 60);
}

/**
 * Live Text อ่านสลิปบางแบบเป็นคอลัมน์: "จาก" "ไปยัง" ติดกันก่อน แล้วค่อยเป็นชื่อผู้โอนกับผู้รับ
 * คืน { sender, payee } หรือ null ถ้าไม่ใช่รูปแบบนี้
 */
function stackedParties(lines) {
    for (let i = 0; i < lines.length - 1; i++) {
        if (!/^(?:จาก|from)\s*[:：]?\s*$/i.test(lines[i])) continue;
        const j = PAYEE_LABEL_TH.test(lines[i + 1]) && !(lines[i + 1].match(PAYEE_LABEL_TH)[1] || "").trim() ? i + 1
            : PAYEE_LABEL_EN.test(lines[i + 1]) && !(lines[i + 1].match(PAYEE_LABEL_EN)[1] || "").trim() ? i + 1 : -1;
        if (j < 0) continue;
        const names = [];
        for (let k = j + 1; k < lines.length && names.length < 2; k++) {
            if (isNoiseLine(lines[k]) || PAYEE_LABEL_TH.test(lines[k]) || /[:：]/.test(lines[k])) continue;
            names.push(cleanPayee(lines[k]));
        }
        if (names.length === 2) return { sender: names[0], payee: names[1] };
    }
    return null;
}

export function extractPayee(text) {
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const stacked = stackedParties(lines);
    if (stacked) return stacked.payee;

    for (let i = 0; i < lines.length; i++) {
        const m = lines[i].match(PAYEE_LABEL_TH) || lines[i].match(PAYEE_LABEL_EN);
        if (!m) continue;
        const rest = (m[1] || "").trim();
        if (rest && !isNoiseLine(rest)) return cleanPayee(rest);
        for (let j = i + 1; j <= i + 3 && j < lines.length; j++) {
            if (isNoiseLine(lines[j])) continue;
            // ชื่อยาวที่ถูกตัดขึ้นบรรทัดใหม่ เช่น METROPOLITAN / ELECTRICITY AUTHORITY ให้ต่อกัน
            const parts = [lines[j]];
            for (let k = j + 1; k <= j + 2 && k < lines.length; k++) {
                if (isNoiseLine(lines[k]) || /[:：]/.test(lines[k]) || PAYEE_LABEL_TH.test(lines[k])) break;
                parts.push(lines[k]);
            }
            return cleanPayee(parts.join(" "));
        }
    }

    // ไม่มีป้ายกำกับ: ใช้บรรทัดที่ขึ้นต้นด้วยคำนำหน้าชื่อ โดยเลือกอันสุดท้าย (ผู้รับมักอยู่หลังผู้โอน)
    const titled = lines.filter((l) => TITLE_RE.test(l) && !isNoiseLine(l));
    return titled.length ? cleanPayee(titled[titled.length - 1]) : "";
}

const SENDER_LABEL = /^(?:จาก|ผู้โอน|ชื่อผู้โอน|from)\s*[:：]?\s*(.*)$/i;

/** ผู้โอน: ข้อความหลังป้าย "จาก/From/ผู้โอน" หรือ (ถ้าไม่มีป้าย) ชื่อมีคำนำหน้าบรรทัดแรกเมื่อมีตั้งแต่ 2 ชื่อ */
export function extractSender(text) {
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    const stacked = stackedParties(lines);
    if (stacked) return stacked.sender;
    for (let i = 0; i < lines.length; i++) {
        const m = lines[i].match(SENDER_LABEL);
        if (!m) continue;
        const rest = (m[1] || "").trim();
        if (rest && !isNoiseLine(rest)) return cleanPayee(rest);
        for (let j = i + 1; j <= i + 2 && j < lines.length; j++) {
            // ป้าย "ไปยัง" ไม่ใช่ชื่อผู้โอน (เคยได้ "รับจาก ไปยัง")
            if (isNoiseLine(lines[j]) || PAYEE_LABEL_TH.test(lines[j]) || PAYEE_LABEL_EN.test(lines[j])) continue;
            return cleanPayee(lines[j]);
        }
    }
    const titled = lines.filter((l) => TITLE_RE.test(l) && !isNoiseLine(l));
    return titled.length >= 2 ? cleanPayee(titled[0]) : "";
}

// ==========================================
// 🔖 เลขอ้างอิง + วันเวลาในสลิป
// ==========================================
const REF_LABEL_RE =
    /(เลขที่รายการ|เลขที่อ้างอิง|รหัสอ้างอิง|หมายเลขอ้างอิง|เลขอ้างอิง|รหัสรายการ|transaction\s*(?:id|no\.?|number)|trans\.?\s*(?:id|no\.?)|(?<![a-z])ref(?:erence)?\.?\s*(?:no\.?|id|code|number)?)/i;

export function extractTransRef(text) {
    const lines = text.split("\n").map((l) => l.trim()).filter(Boolean);
    for (let i = 0; i < lines.length; i++) {
        const m = REF_LABEL_RE.exec(lines[i]);
        if (!m) continue;
        const rest = lines[i].slice(m.index + m[0].length);
        const same = rest.match(/^[\s:：.\-]*([A-Za-z0-9]{8,40})\s*$/);
        if (same) return same[1];
        const next = lines[i + 1];
        if (next && /^[A-Za-z0-9]{8,40}$/.test(next)) return next;
    }
    return "";
}

export function extractSlipStamp(text) {
    let date = "";
    let time = "";

    const thaiDate = new RegExp(`(\\d{1,2})\\s*(${THAI_MONTH_PATTERN})\\s*(\\d{2,4})`).exec(text);
    const enDate = new RegExp(`(\\d{1,2})\\s*(${EN_MONTH_PATTERN})[a-z]*\\.?,?\\s*(\\d{2,4})`, "i").exec(text);
    const numDate = /(?<!\d)(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})(?!\d)/.exec(text);
    const found = thaiDate || enDate || numDate;
    if (found) date = found[0].replace(/\s+/g, "").toLowerCase();

    const colonTime = /(?<!\d)(\d{1,2}):(\d{2})(?::(\d{2}))?(?!\d)(?:\s*([AP])M\b)?/i.exec(text);
    const thaiTime = /(?<!\d)(\d{1,2})\.(\d{2})\s*น\.?/.exec(text);
    const t = colonTime || thaiTime;
    if (t && t[4]) t[1] = String((Number(t[1]) % 12) + (/p/i.test(t[4]) ? 12 : 0)); // 02:05 PM (UOB) = 14:05
    if (t) time = `${t[1].padStart(2, "0")}:${t[2]}${t[3] ? ":" + t[3] : ""}`;

    return { date, time };
}

// ==========================================
// 🧩 รวมทุกอย่าง
// ==========================================
const THAI_MONTH_INDEX = { มค: 1, กพ: 2, มีค: 3, เมย: 4, พค: 5, มิย: 6, กค: 7, สค: 8, กย: 9, ตค: 10, พย: 11, ธค: 12 };
const EN_MONTH_INDEX = { jan: 1, feb: 2, mar: 3, apr: 4, may: 5, jun: 6, jul: 7, aug: 8, sep: 9, oct: 10, nov: 11, dec: 12 };

/**
 * แปลงวันที่ที่แกะจากสลิป (เช่น "9พ.ย.2569", "6พ.ย.69", "09/11/2569", "2026-11-09") เป็น YYYY-MM-DD ปีค.ศ.
 * คืนค่าว่างถ้าแปลงไม่ได้หรือดูไม่สมเหตุสมผล (เก่าเกิน ~2 ปี หรืออยู่ในอนาคตเกิน 2 วัน) เพื่อให้ผู้เรียกใช้วันนี้แทน
 */
export function slipDateToIso(raw, now = new Date()) {
    const s = String(raw || "").replace(/\s+/g, "").toLowerCase();
    if (!s) return "";
    let d, m, y;

    let match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(s);
    if (match) {
        y = Number(match[1]); m = Number(match[2]); d = Number(match[3]);
    } else if ((match = /^(\d{1,2})[\/\-.](\d{1,2})[\/\-.](\d{2,4})$/.exec(s))) {
        d = Number(match[1]); m = Number(match[2]); y = Number(match[3]);
    } else if ((match = /^(\d{1,2})([^\d]+?)\.?,?(\d{2,4})$/.exec(s))) {
        d = Number(match[1]);
        y = Number(match[3]);
        const token = match[2].replace(/[.,]/g, "");
        m = THAI_MONTH_INDEX[token] || EN_MONTH_INDEX[token.slice(0, 3)] || 0;
    } else {
        return "";
    }

    if (y >= 2400) y -= 543; // พ.ศ. 4 หลัก
    else if (y < 100) {
        // ปี 2 หลัก: เลือกระหว่าง ค.ศ. (2000+y) กับ พ.ศ. (2500+y-543) ที่ใกล้ปัจจุบันและไม่ใช่อนาคตไกล
        const cy = now.getFullYear();
        const candidates = [2000 + y, 1957 + y].filter((c) => c <= cy + 1 && c >= cy - 5);
        if (candidates.length === 0) return "";
        y = candidates.sort((a, b) => Math.abs(cy - a) - Math.abs(cy - b))[0];
    }
    if (!(m >= 1 && m <= 12 && d >= 1 && d <= 31 && y >= 2000)) return "";

    const iso = `${y}-${String(m).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const t = Date.parse(iso + "T00:00:00+07:00");
    if (Number.isNaN(t)) return "";
    const diffDays = (now.getTime() - t) / 86400000;
    if (diffDays > 730 || diffDays < -2) return "";
    return iso;
}

/** สร้างผลลัพธ์มาตรฐาน (รวม dedupKey) จากข้อมูลที่แกะได้ ไม่ว่าจะมาจาก regex หรือจาก AI อ่านรูป */
export function buildParsed({ amount, bank, payee, sender, transRef, date, time }, nowDate = new Date()) {
    const amt = Number(amount);
    const out = {
        amount: amt > 0 && amt <= 99999999 ? Math.round(amt * 100) / 100 : 0,
        bank: bank || "TRANSFER",
        payee: String(payee || "").replace(/\s+/g, " ").trim().slice(0, 60),
        sender: String(sender || "").replace(/\s+/g, " ").trim().slice(0, 60),
        transRef: String(transRef || "").replace(/[^A-Za-z0-9]/g, "").slice(0, 40),
        dedupKey: "",
        strong: false,
        slipDate: String(date || ""),
        slipTime: String(time || ""),
        slipIso: slipDateToIso(date, nowDate)
    };
    if (out.amount > 0) {
        if (out.transRef.length >= 8) {
            out.dedupKey = "ref:" + out.transRef.toUpperCase();
            out.strong = true;
        } else {
            out.transRef = "";
            const base = [out.amount.toFixed(2), normalizeName(out.payee), out.slipDate, out.slipTime].join("|");
            out.dedupKey = "fp:" + crypto.createHash("sha256").update(base).digest("hex").slice(0, 32);
            out.strong = Boolean(out.slipDate && out.slipTime);
        }
    }
    return out;
}

export function parseSlipText(rawText, nowDate = new Date()) {
    const text = normalizeOcrText(rawText);
    if (!text.trim()) return buildParsed({}, nowDate);

    const { date, time } = extractSlipStamp(text);
    return buildParsed({
        amount: extractAmount(text),
        bank: detectBank(text),
        payee: extractPayee(text),
        sender: extractSender(text),
        transRef: extractTransRef(text),
        date,
        time
    }, nowDate);
}

/** เลขท้าย 4 ตัวของบัตรที่จ่ายบิล (จากหมายเลขบัตรแบบปิดเลข) ไม่มี = "" */
export function cardBillLast4(rawText) {
    const t = normalizeOcrText(rawText);
    const m = CARD_LABELED_RE.exec(t) || CARD_MASKED_RE.exec(t) || CARD_REF1_RE.exec(t);
    return m ? m[1] : "";
}

// เลขบัตรแบบปิดเลข: "5239 10xx xxxx 1234", "4050-16XX-XXXX-0518", "xxxx xxxx xxxx 7989"
const CARD_MASK = String.raw`(?<![\dxX*])[\dxX*]{4}[ -]?[\dxX*]{2}[xX*]{2}[ -]?[xX*]{4}[ -]?(\d{4})(?!\d)`;
const CARD_MASKED_RE = new RegExp(CARD_MASK);
const CARD_LABELED_RE = new RegExp(String.raw`(?:หมายเลขบัตร|เลขที่บัตร|เลขบัตร|card\s*(?:no|number))[\s\S]{0,40}?` + CARD_MASK, "i");
// เฟิร์สช้อยส์: เลขบัตรเต็มอยู่ในช่อง "รหัสลูกค้า/Ref.1" (ใช้แค่ 4 ตัวท้าย ไม่เก็บเลขเต็ม)
const CARD_REF1_RE = /(?:รหัสลูกค้า|ref\.?\s*1)[^\n]{0,20}?[:：]\s*[3-6]\d{3}[ -]?\d{4}[ -]?\d{4}[ -]?(\d{4})(?!\d)/i;

/**
 * สลิปนี้เป็นการจ่ายบิลบัตรเครดิตไหม (ดูทั้งข้อความ) มีป้าย "หมายเลขบัตร" + เลขบัตรแบบปิดเลข
 * หรือ (UOB ไม่มีป้าย) บรรทัดก่อนเลขบัตรเป็นชื่อบัตรของธนาคาร
 */
export function isCardBillText(rawText) {
    const t = normalizeOcrText(rawText);
    if (CARD_LABELED_RE.test(t)) return true;
    const m = CARD_MASKED_RE.exec(t);
    return Boolean(m) && isCardPaymentPayee(t.slice(0, m.index).trim().split("\n").pop());
}

/** ชื่อบัตรบนสลิปจ่ายบิลบัตร ("บัตรเครดิต ทีทีบี") สลิปที่ไม่มีป้าย "ไปยัง" extractPayee ได้ชื่อผู้โอนแทน */
export function cardBillPayee(rawText) {
    const line = normalizeOcrText(rawText).split("\n").map((l) => l.trim()).find((l) => isCardPaymentPayee(l));
    return line ? line.slice(0, 60) : "";
}

/**
 * ผู้รับเป็น "บัตรเครดิต" = จ่ายบิลบัตร ไม่ใช่รายจ่ายใหม่ (รายจ่ายของบัตรบันทึกจากข้อความแจ้งเตือนไปแล้ว)
 * ต้องเป็นรูป "ชื่อบัตร/ธนาคาร + Master Card/Visa/JCB" หรือมีคำว่า บัตรเครดิต/ชำระบัตร กันชื่อร้านที่บังเอิญคล้ายกัน
 */
export function isCardPaymentPayee(payee) {
    const s = String(payee || "").trim();
    if (!s) return false;
    if (/บัตรเครดิต|ชำระบัตร|credit\s*card/i.test(s)) return true;
    // บริษัทบัตรที่ชื่อไม่มีคำว่าบัตรเครดิต (สลิปจ่ายบิลจริง 25 พ.ย. 2569: KRUNGTHAI CARD PUBLIC COMPANY LIMITED, บริษัท บัตรกรุงศรีอยุธยา)
    if (/krungthai\s*card|\bktc\b|card\s*x\b|\bcardx\b|บัตรกรุงศรี|บัตรกรุงไทย|เคทีซี|first\s*choice|เฟิร์สช้อยส์|\baeon\b|อิออน|บริษัท\s*บัตร/i.test(s)) return true;
    return /\b(master\s*card|visa|jcb)\b|มาสเตอร์\s*การ์ด|มาสเตอร์\s*คาร์ด|วีซ่า|เจซีบี/i.test(s) && /\b(ktc|cardx|uob|ttb|scb|kbank|krungsri|bay|first\s*choice)\b|ยูโอบี|ทีทีบี|กสิกร|ไทยพาณิชย์|กรุงศรี/i.test(s);
}

export function buildDescription(payee, bank) {
    if (payee) return payee;
    return bank && bank !== "TRANSFER" ? `โอนเงิน (${bank})` : "โอนเงิน";
}

// ==========================================
// 👥 การหาร
// ==========================================
/** หารเท่าเป็นหน่วยสตางค์ ผลรวมเท่ายอดเดิมเสมอ (เศษสตางค์แจกให้คนแรกๆ) */
export function buildEqualSplits(amount, participants) {
    const n = participants.length;
    if (n === 0) return {};
    const cents = Math.round(Number(amount) * 100);
    const base = Math.floor(cents / n);
    const rem = cents - base * n;
    const splits = {};
    participants.forEach((name, i) => {
        splits[name] = (base + (i < rem ? 1 : 0)) / 100;
    });
    return splits;
}

/** แปลงชื่อที่ Shortcut ส่งมา (อาจมี ⭐ ... (ฉัน)) ให้เป็นรายชื่อมาตรฐาน */
export function parseNameList(input) {
    let items;
    if (Array.isArray(input)) items = input;
    else if (typeof input === "string") items = input.split(/\r?\n/);
    else items = [];
    return items
        .map((s) => String(s).replace(/^\s*⭐\s*/, "").replace(/\s*\(ฉัน\)\s*$/, ""))
        .map(normalizeName)
        .filter(Boolean);
}

/**
 * @param {string[]} requested ชื่อที่เลือก (ผ่าน parseNameList แล้ว)
 * @param {string[]} memberNames ชื่อสมาชิกทั้งหมด (ตัวพิมพ์ใหญ่)
 * @returns {{participants: string[], unknown: string[]}}
 */
export function resolveParticipants(requested, memberNames) {
    const known = new Set(memberNames);
    const participants = [];
    const unknown = [];
    for (const name of requested) {
        if (!known.has(name)) {
            unknown.push(name);
        } else if (!participants.includes(name)) {
            participants.push(name);
        }
    }
    return { participants, unknown };
}

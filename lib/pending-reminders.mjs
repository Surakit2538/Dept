/**
 * เตือนรายการบันทึกอัตโนมัติที่ยังไม่ยืนยันทาง LINE (cron รายวัน 10 โมงเช้า) คนละไม่เกิน 1 ข้อความต่อวัน
 * - ส่งเมื่อมีรายการใหม่ค้างข้ามวัน (บันทึกก่อนวันนี้ และหลังเตือนครั้งก่อน) หรือยังค้างอยู่ครบ 7 วันหลังเตือนครั้งก่อน
 * - ทุกคนได้รับ เว้นแต่ปิดเองในแท็บ "ฉัน" (members.pendingAlerts === false)
 * - โควต้าข้อความ LINE เหลือไม่ถึง 20% ของเดือน = หยุดส่งแบบนี้ เก็บไว้ให้เตือนหนี้และเตือนบัตร
 * - จดเวลาที่ส่งไว้ใน job_logs/pending_sent { owners: { ชื่อ: ms } }
 * ห้าม import แพ็กเกจ npm · REMINDER_DRY_RUN=1 = ดูว่าจะส่งหาใครโดยไม่ส่งและไม่จด
 */
import { normalizeName, getBangkokDateString } from "./slip-core.mjs";
import { JOB_LOG_COL } from "./admin-status.mjs";
import { lineQuota } from "./card-service.mjs";
import { buildPendingSummaryCard } from "./line-cards.mjs";
import { pendingItem } from "./line-report.mjs";

const LOG_ID = "pending_sent";
export const REPEAT_DAYS = 7;
export const QUOTA_RESERVE = 0.2;

/** ถึงเวลาเตือนไหม · stamps = เวลาที่บันทึกของรายการที่ค้าง (ms) · last = เวลาที่เตือนครั้งก่อน (0 = ไม่เคย) */
export function pendingDue(stamps, last, nowMs) {
    const dayStart = Date.parse(`${getBangkokDateString(new Date(nowMs))}T00:00:00+07:00`);
    const old = stamps.filter((t) => t < dayStart);
    if (!old.length) return false;
    if (!last || old.some((t) => t > last)) return true;
    const lastDay = Date.parse(`${getBangkokDateString(new Date(last))}T00:00:00+07:00`);
    return dayStart - lastDay >= REPEAT_DAYS * 86400000;
}

export function createPendingReminderJob({ db, fs, fetchFn = globalThis.fetch, env = process.env, now = () => Date.now() }) {
    const { collection, doc, getDoc, getDocs, setDoc, query, where } = fs;
    return async function run() {
        const t = now();
        const dryRun = env.REMINDER_DRY_RUN === "1";
        const token = env.LINE_CHANNEL_ACCESS_TOKEN;
        if (!token && !dryRun) throw new Error("LINE_CHANNEL_ACCESS_TOKEN is missing from environment variables.");
        const out = { status: "success", sent: [], failed: [], skipped: [], dryRun };

        const snap = await getDocs(query(collection(db, "wallet_entries"), where("unconfirmed", "==", true)));
        const byOwner = new Map();
        for (const d of snap.docs) {
            const x = { id: d.id, ...d.data() };
            const owner = normalizeName(x.ownerName);
            if (owner) byOwner.set(owner, [...(byOwner.get(owner) || []), x]);
        }
        if (!byOwner.size) return out;

        const logRef = doc(db, JOB_LOG_COL, LOG_ID);
        const log = await getDoc(logRef);
        const owners = { ...((log.exists() && log.data().owners) || {}) };
        const due = [...byOwner].filter(([owner, list]) => pendingDue(list.map((x) => Number(x.timestamp) || 0), Number(owners[owner]) || 0, t));
        if (!due.length) return out;

        const line = new Map();
        const off = new Set();
        for (const d of (await getDocs(collection(db, "members"))).docs) {
            const m = d.data();
            const name = normalizeName(m.name);
            if (m.lineUserId) line.set(name, m.lineUserId);
            if (m.pendingAlerts === false) off.add(name);
        }
        const targets = due.filter(([owner]) => !off.has(owner));
        if (!targets.length) return out;

        let room = Infinity;
        if (!dryRun) {
            const q = await lineQuota({ fetchFn, token }).catch(() => ({ ok: false }));
            if (q.ok && q.limit !== null) room = Math.floor(q.limit * (1 - QUOTA_RESERVE)) - q.used;
        }
        for (const [owner, list] of targets) {
            const to = line.get(owner);
            if (!to || room <= 0) { out.skipped.push(owner); continue; }
            if (dryRun) { out.sent.push(owner); continue; }
            try {
                const items = list.sort((a, b) => (Number(b.timestamp) || 0) - (Number(a.timestamp) || 0)).map((x) => pendingItem(x, t));
                const res = await fetchFn("https://api.line.me/v2/bot/message/push", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ to, messages: [buildPendingSummaryCard({ items })] })
                });
                if (!res || !res.ok) { out.failed.push(owner); continue; }
                room -= 1;
                out.sent.push(owner);
                owners[owner] = t;
                await setDoc(logRef, { owners, at: new Date(t).toISOString() });
            } catch (e) {
                console.error("pending push failed for", owner, e && e.message);
                if (!out.sent.includes(owner)) out.failed.push(owner);
            }
        }
        if (out.failed.length) out.status = "partial";
        return out;
    };
}

/**
 * งานเตือนยอดค้างชำระประจำเดือน (cron วันที่ 1 เตือนยอดของเดือนที่เพิ่งปิด lib/month-lock.mjs เดิมวันที่ 25) — รับ DB/fetch/นาฬิกาเป็นพารามิเตอร์เพื่อให้ทดสอบได้
 *
 * ต่างจากของเดิม: ใช้ "ชื่อ" เป็นกุญแจ (ข้อมูลบิล/เคลียร์หนี้เก็บเป็นชื่อ ไม่ใช่รหัสเอกสาร) และบันทึกผลตามจริง
 * - ส่งครบทุกคนที่ส่งได้ = success
 * - ส่งไม่สำเร็จบางคน = partial (รันซ้ำได้ ข้ามคนที่ส่งไปแล้ว ไม่ส่งซ้ำ)
 * - คนที่ยังไม่ผูก LINE = skipped (ไม่นับเป็นความล้มเหลว)
 * ตั้ง REMINDER_DRY_RUN=1 เพื่อดูรายชื่อโดยไม่ส่งและไม่บันทึก
 */
import { computeMonthBalances, buildSettlementPlan, normalizeName, oweBreakdown } from "./ledger.mjs";
import { buildReminderCard, monthLabelTh } from "./line-cards.mjs";

export function bangkokMonth(date) {
    const parts = new Intl.DateTimeFormat("en-US", { timeZone: "Asia/Bangkok", year: "numeric", month: "2-digit" }).formatToParts(date);
    const y = parts.find((p) => p.type === "year").value;
    const m = parts.find((p) => p.type === "month").value;
    return `${y}-${m}`;
}

function formatBaht(n) {
    return Number(n).toLocaleString("th-TH", { minimumFractionDigits: 0, maximumFractionDigits: 2 });
}

/** ข้อความเตือนประจำเดือน (ใช้การ์ดเดียวกับปุ่มเตือนใน LINE: การ์ดละคนพร้อม QR) debts = [{ toDisplay, amount, promptpay?, pictureUrl? }] */
export function buildReminderFlex(debts, month = bangkokMonth(new Date()), from = {}, breakdown = null) {
    return buildReminderCard({ monthLabel: monthLabelTh(month), from, breakdown, month, debts: debts.map((d) => ({ to: d.toDisplay, amount: d.amount, promptpay: d.promptpay, pictureUrl: d.pictureUrl })) });
}

export function createReminderJob({ db, fs, fetchFn = globalThis.fetch, env = process.env, now = () => Date.now() }) {
    const { collection, getDocs, query, where, doc, getDoc, setDoc } = fs;

    /** force=true: แอดมินสั่งเตือนทุกคนที่ค้างจากเว็บ (ไม่สนว่าเดือนนี้ส่งอัตโนมัติไปแล้ว) กันกดซ้ำภายใน 12 ชั่วโมง */
    // month: เดือนที่จะเตือน (cron วันที่ 1 ส่งเดือนที่เพิ่งปิด / ผู้ดูแลกดเองส่งเดือนที่ดูอยู่) ไม่ระบุ = เดือนนี้
    return async function run({ force = false, month: want = "" } = {}) {
        const month = /^\d{4}-(0[1-9]|1[0-2])$/.test(String(want)) ? String(want) : bangkokMonth(new Date(now()));
        const dryRun = env.REMINDER_DRY_RUN === "1";

        const logRef = doc(db, "reminder_logs", force ? `${month}_manual` : month);
        const prevSnap = await getDoc(logRef);
        const prev = prevSnap.exists() ? prevSnap.data() : null;
        if (force) {
            if (prev && now() - Number(prev.timestamp || 0) < 12 * 60 * 60 * 1000 && !dryRun) return { status: "cooldown", month };
        } else if (prev && prev.status === "success" && !dryRun) return { status: "already_sent", month };

        const token = env.LINE_CHANNEL_ACCESS_TOKEN;
        if (!token && !dryRun) throw new Error("LINE_CHANNEL_ACCESS_TOKEN is missing from environment variables.");

        // สมาชิก: รวมเอกสารที่ชื่อซ้ำ (เช่น G A M E 👾 สองรายการ) โดยเก็บตัวที่มี lineUserId
        const memberSnap = await getDocs(collection(db, "members"));
        const members = new Map();
        for (const d of memberSnap.docs) {
            const data = d.data();
            const key = normalizeName(data.name);
            if (!key) continue;
            const existing = members.get(key);
            if (!existing || (!existing.lineUserId && data.lineUserId)) {
                members.set(key, { name: String(data.name || "").trim(), lineUserId: data.lineUserId || "", promptpay: data.promptpay || "", pictureUrl: String(data.pictureUrl || "").startsWith("https://") ? data.pictureUrl : "" });
            }
        }

        const txSnap = await getDocs(query(collection(db, "transactions"), where("date", ">=", `${month}-01`), where("date", "<=", `${month}-31`)));
        const setSnap = await getDocs(query(collection(db, "settlements"), where("month", "==", month)));
        const transactions = txSnap.docs.map((d) => ({ id: d.id, ...d.data() }));
        const settlements = setSnap.docs.map((d) => ({ id: d.id, ...d.data() }));

        const { balances } = computeMonthBalances({ memberNames: [...members.keys()], transactions, settlements, month });
        const plan = buildSettlementPlan(balances);

        const byDebtor = new Map();
        for (const line of plan) {
            if (!byDebtor.has(line.from)) byDebtor.set(line.from, []);
            byDebtor.get(line.from).push({
                amount: line.amount,
                toDisplay: (members.get(line.to) && members.get(line.to).name) || line.to,
                promptpay: (members.get(line.to) && members.get(line.to).promptpay) || "",
                pictureUrl: (members.get(line.to) && members.get(line.to).pictureUrl) || ""
            });
        }

        const already = new Set(!force && prev && Array.isArray(prev.sentTo) ? prev.sentTo : []);
        const sent = [];
        const failed = [];
        const skipped = [];

        for (const [name, debts] of byDebtor) {
            if (already.has(name)) { sent.push(name); continue; }
            const member = members.get(name);
            if (!member || !member.lineUserId) { skipped.push(name); continue; }
            if (dryRun) { sent.push(name); continue; }
            try {
                const res = await fetchFn("https://api.line.me/v2/bot/message/push", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ to: member.lineUserId, messages: [buildReminderFlex(debts, month, { name: member.name, pictureUrl: member.pictureUrl }, oweBreakdown({ name, transactions, settlements, month }))] })
                });
                if (res && res.ok) sent.push(name);
                else failed.push(name);
            } catch (e) {
                console.error("reminder push failed for", name, e && e.message);
                failed.push(name);
            }
        }

        const status = failed.length > 0 ? "partial" : "success";
        const summary = { status, month, sentTo: sent, sentCount: sent.length, failed, skipped, debtors: [...byDebtor.keys()], dryRun };
        if (!dryRun) {
            await setDoc(logRef, { status, month, sentTo: sent, sentCount: sent.length, failed, skipped, timestamp: now() });
        }
        return summary;
    };
}

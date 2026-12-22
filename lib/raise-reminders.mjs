/**
 * ถามเรื่องปรับเงินเดือนทาง LINE ปีละครั้งต่อคน (cron รายวัน วันที่ 1-3 มี.ค. ส่งพลาดวันแรกลองใหม่วันถัดไป)
 * ถามเฉพาะคนที่ตั้งเงินเดือน "ทุกเดือน" ไว้และยังไม่ตอบ จดปีที่ส่งไว้ที่แม่แบบ (raiseSent)
 * ห้าม import แพ็กเกจ npm
 */
import { normalizeName, getBangkokDateString } from "./slip-core.mjs";
import { raiseDue, RAISE_MONTH } from "./income-kinds.mjs";
import { buildRaiseCard } from "./line-cards.mjs";

export function createRaiseReminderJob({ db, fs, fetchFn = globalThis.fetch, env = process.env, now = () => Date.now() }) {
    const { collection, getDocs, query, where, updateDoc } = fs;
    return async function run() {
        const today = getBangkokDateString(new Date(now()));
        const year = today.slice(0, 4);
        if (today.slice(5, 7) !== RAISE_MONTH || Number(today.slice(8, 10)) > 3) return { status: "not_due", sent: [], failed: [], skipped: [] };
        const dryRun = env.REMINDER_DRY_RUN === "1";
        const token = env.LINE_CHANNEL_ACCESS_TOKEN;
        if (!token && !dryRun) throw new Error("LINE_CHANNEL_ACCESS_TOKEN is missing from environment variables.");
        const snap = await getDocs(query(collection(db, "wallet_templates"), where("type", "==", "income")));
        const byOwner = new Map();
        for (const d of snap.docs) {
            const t = d.data();
            if (!raiseDue(t, today) || String(t.raiseSent || "") === year) continue;
            const owner = normalizeName(t.ownerName);
            byOwner.set(owner, [...(byOwner.get(owner) || []), { ref: d.ref, t }]);
        }
        const out = { status: "success", sent: [], failed: [], skipped: [], dryRun };
        if (!byOwner.size) return out;
        const line = new Map();
        for (const d of (await getDocs(collection(db, "members"))).docs) if (d.data().lineUserId) line.set(normalizeName(d.data().name), d.data().lineUserId);
        for (const [owner, list] of byOwner) {
            const to = line.get(owner);
            if (!to) { out.skipped.push(owner); continue; }
            if (dryRun) { out.sent.push(owner); continue; }
            try {
                const res = await fetchFn("https://api.line.me/v2/bot/message/push", {
                    method: "POST",
                    headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
                    body: JSON.stringify({ to, messages: [buildRaiseCard({ amount: list.reduce((a, x) => a + Number(x.t.amount), 0) })] })
                });
                if (!res || !res.ok) { out.failed.push(owner); continue; }
                for (const x of list) await updateDoc(x.ref, { raiseSent: year });
                out.sent.push(owner);
            } catch (e) {
                console.error("raise push failed for", owner, e && e.message);
                out.failed.push(owner);
            }
        }
        if (out.failed.length) out.status = "partial";
        return out;
    };
}

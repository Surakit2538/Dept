/**
 * บัตรเครดิต: บริการหลังบ้าน (ใช้ใน shortcut-service, งานเตือนรายวัน และปุ่ม "จ่ายแล้ว" ใน LINE) รับฐานข้อมูลเป็นพารามิเตอร์ ทดสอบได้
 * - ใช้ได้เฉพาะสมาชิกที่ผู้ดูแลเปิดให้ (members.cardAlerts === true)
 * - เอกสารเดียวต่อคนใน wallet_cards รหัสเอกสารมาจากชื่อที่ล็อกอิน จึงแก้บัตรของคนอื่นไม่ได้
 * - ยอดของรอบ = รวมรายจ่ายในกระเป๋า (wallet_entries) ที่ระบุบัตรนั้น + บิลหารที่เจ้าของจ่ายด้วยบัตรนั้น (ยอดเต็ม) อ่านเฉพาะเดือนที่รอบครอบคลุม
 * ห้าม import แพ็กเกจ npm
 */
import { normalizeName, getBangkokDateString } from "./slip-core.mjs";
import { WALLET_COL } from "./wallet-service.mjs";
import {
    CARDS_COL, CARD_MAX, cardsDocId, normalizeCards, cleanCardInput, newCardId, cardStatus, monthsNeeded,
    cycleSpend, cardLabel, trimKeys, cardForPayment, cardCycles, paidSatOf, bankOfPayee, slipSig, PAY_SLACK_SAT
} from "./card-cycle.mjs";

const SLIPS_KEEP = 20; // สลิปรอเลือกบัตร + ที่ตอบแล้วว่าไม่ใช่ (กันถามซ้ำ)

export function createCardService({ db, fs, now = () => Date.now() }) {
    const { collection, doc, getDoc, getDocs, query, where, setDoc } = fs;
    const today = () => getBangkokDateString(new Date(now()));

    async function readCards(owner) {
        const ref = doc(db, CARDS_COL, cardsDocId(owner));
        const snap = await getDoc(ref);
        return { ref, exists: snap.exists(), cards: normalizeCards(snap.exists() ? snap.data() : {}), slips: (snap.exists() && Array.isArray(snap.data().slips) ? snap.data().slips : []) };
    }
    /** ไม่ส่ง slips = คงของเดิม (merge) งานเตือนรายวันเขียนทับแล้วสลิปรอเลือกต้องไม่หาย */
    async function writeCards(ref, owner, cards, slips) {
        await setDoc(ref, {
            ownerName: owner,
            cards: cards.map((c) => ({ ...c, paid: trimKeys(c.paid), pays: trimKeys(c.pays), skip: trimKeys(c.skip), sent: trimKeys(c.sent) })),
            ...(slips ? { slips: slips.slice(-SLIPS_KEEP) } : {}),
            updatedAt: new Date(now()).toISOString()
        }, { merge: true });
    }

    /** สมาชิกคนนี้ผู้ดูแลเปิดเตือนบัตรให้ไหม */
    async function allowed(memberId) {
        if (!memberId) return false;
        const m = await getDoc(doc(db, "members", String(memberId)));
        return m.exists() && m.data().cardAlerts === true;
    }

    /** รายจ่ายในกระเป๋าของเจ้าของ เฉพาะเดือนที่ใช้ (ไม่อ่านทั้งประวัติ) + บิลหารที่เจ้าของจ่ายด้วยบัตรเหล่านี้ (นับยอดเต็มบิล เพราะบัตรถูกรูดเต็ม) */
    async function loadItems(owner, months, cards = []) {
        if (!months.length) return [];
        const snap = await getDocs(query(collection(db, WALLET_COL), where("ownerName", "==", owner), where("month", "in", months.slice(0, 10))));
        const items = snap.docs.map((d) => {
            const x = d.data();
            return { id: d.id, type: x.type === "income" ? "income" : "expense", date: x.date || "", desc: x.desc || "", amount: Number(x.amount) || 0, icon: x.icon || "", card: x.card || "", bank: x.bank || "", cardId: x.cardId || "" };
        });
        // อ่านเฉพาะบิลที่ติดบัตรของคนนี้ (cardId สุ่มต่อคน ดัชนีช่องเดียว ไม่ต้องสร้าง index)
        const ids = (cards || []).map((c) => c.id).filter(Boolean).slice(0, 30);
        if (ids.length) {
            const bills = await getDocs(query(collection(db, "transactions"), where("cardId", "in", ids)));
            for (const d of bills.docs) {
                const x = d.data();
                if (normalizeName(x.payer) !== owner || !months.includes(String(x.date || "").slice(0, 7))) continue;
                items.push({ id: d.id, type: "expense", date: x.date, desc: x.desc || "", amount: Number(x.amount) || 0, icon: x.icon || "", card: "", bank: "", cardId: x.cardId, bill: true });
            }
        }
        return items;
    }

    const brief = (list) => list.slice().sort((a, b) => (a.date < b.date ? 1 : -1)).slice(0, 60).map((x) => ({ id: x.id, date: x.date, desc: x.desc, amount: x.amount, icon: x.icon, ...(x.bill ? { bill: true } : {}) }));

    /** บัตรทั้งหมดพร้อมยอดรอบที่ต้องจ่าย/รอบที่ใช้อยู่ และรายการในแต่ละรอบ + สลิปที่รอเลือกบัตร */
    async function list(owner) {
        const { cards, slips } = await readCards(owner);
        const t = today();
        const items = await loadItems(owner, monthsNeeded(cards, t), cards);
        const out = cards.map((c) => {
            const s = cardStatus(c, cards, items, t);
            s.last.items = brief(cycleSpend(c, cards, items, s.last.start, s.last.end).items);
            if (s.due) s.due.items = s.last.items;
            s.open.items = brief(cycleSpend(c, cards, items, s.open.start, s.open.end).items);
            return s;
        });
        return { cards: out, slips: slips.filter((x) => !x.no).map(({ id, amountSat, date, time, payee, last4 }) => ({ id, amountSat, date, time, payee, last4, bank: bankOfPayee(payee) })) };
    }

    async function save(owner, body) {
        const c = cleanCardInput(body);
        if (!c.ok) return { ok: false, code: 400, message: c.message };
        const { ref, cards } = await readCards(owner);
        let id = typeof body.id === "string" ? body.id.trim() : "";
        const isEdit = Boolean(id);
        if (id) {
            const i = cards.findIndex((x) => x.id === id);
            if (i < 0) return { ok: false, code: 404, message: "ไม่พบบัตรนี้" };
            cards[i] = { ...cards[i], ...c.card };
        } else {
            if (cards.length >= CARD_MAX) return { ok: false, code: 400, message: `เพิ่มบัตรได้ไม่เกิน ${CARD_MAX} ใบ` };
            if (c.card.last4 && cards.some((x) => x.bank === c.card.bank && x.last4 === c.card.last4)) return { ok: false, code: 400, message: "มีบัตรนี้อยู่แล้ว" };
            id = newCardId(now(), cards);
            cards.push({ id, ...c.card, createdAt: new Date(now()).toISOString(), paid: {}, sent: {} });
        }
        await writeCards(ref, owner, cards);
        return { ok: true, id, message: isEdit ? `แก้บัตร ${cardLabel(c.card)} แล้ว` : `เพิ่มบัตร ${cardLabel(c.card)} แล้ว` };
    }

    async function remove(owner, id) {
        const { ref, cards } = await readCards(owner);
        const card = cards.find((x) => x.id === id);
        if (!card) return { ok: false, code: 404, message: "ไม่พบบัตรนี้" };
        await writeCards(ref, owner, cards.filter((x) => x.id !== id));
        return { ok: true, message: `ลบบัตร ${cardLabel(card)} แล้ว` };
    }

    /** กด "จ่ายแล้ว" (paid = true) หรือยกเลิก (false) ของรอบ key ไม่ระบุ key = รอบที่ต้องจ่ายตอนนี้ */
    async function setPaid(owner, id, paid = true, key = "") {
        const { ref, cards } = await readCards(owner);
        const card = cards.find((x) => x.id === id);
        if (!card) return { ok: false, code: 404, message: "ไม่พบบัตรนี้" };
        const s = cardStatus(card, cards, [], today());
        const k = /^\d{4}-\d{2}$/.test(String(key || "")) ? key : (s.due ? s.due.key : "");
        if (!k) return { ok: false, code: 400, message: "ตอนนี้ยังไม่มีรอบที่ต้องจ่าย" };
        if (paid) card.paid = { ...card.paid, [k]: new Date(now()).toISOString() };
        else for (const f of ["paid", "pays", "skip"]) { card[f] = { ...card[f] }; delete card[f][k]; } // ยกเลิก = ลืมยอดจากสลิปของรอบนี้ด้วย
        await writeCards(ref, owner, cards);
        return { ok: true, card, key: k, message: paid ? `จ่ายบัตร ${cardLabel(card)} แล้ว ไม่เตือนรอบนี้อีก` : `ยกเลิก จ่ายแล้ว ของบัตร ${cardLabel(card)}` };
    }

    /** ลงยอดจากสลิปในรอบที่ตัดล่าสุด ณ วันที่ในสลิป (สลิปเก่าลงรอบเก่า) แก้ card ในที่เดิม จ่ายครบที่จดไว้ = จ่ายแล้ว ไม่ครบ = จ่ายบางส่วน ยังเตือนต่อ */
    async function applyPay(owner, cards, card, slip) {
        const t = today();
        const cyc = cardCycles(card, slip.date && slip.date <= t ? slip.date : t).due;
        const months = [...new Set([cyc.start.slice(0, 7), cyc.end.slice(0, 7)])];
        const spentSat = cycleSpend(card, cards, await loadItems(owner, months, cards), cyc.start, cyc.end).amountSat;
        card.pays = { ...card.pays, [cyc.key]: [...((card.pays || {})[cyc.key] || []), { amountSat: slip.amountSat, date: slip.date, time: slip.time, key: slip.key }] };
        const paidSat = paidSatOf(card, cyc.key);
        const full = Boolean(card.paid && card.paid[cyc.key]) || paidSat > spentSat - PAY_SLACK_SAT;
        if (full) card.paid = { ...card.paid, [cyc.key]: new Date(now()).toISOString() };
        return { state: full ? "paid" : "partial", cardId: card.id, label: cardLabel(card), spentSat, paidSat, key: cyc.key, old: cyc.key !== cardCycles(card, t).due.key };
    }

    /**
     * สลิปจ่ายบิลบัตรเข้ามา { payee, last4, amount, date, time, key }
     * คืน { state: "paid" | "partial" | "choose" (ไม่แน่ใจว่าใบไหน เก็บไว้ให้เจ้าของเลือก) | "dup" | "error", ... }
     */
    async function recordSlip(owner, { payee = "", last4 = "", amount, date = "", time = "", key = "" }) {
        try {
            const { ref, cards, slips } = await readCards(owner);
            const seen = key && (slips.some((x) => x.key === key) || cards.some((c) => Object.values(c.pays).some((l) => l.some((p) => p.key === key))));
            if (seen) return { state: "dup" };
            const slip = { amountSat: Math.round(Number(amount) * 100), date, time, key };
            const card = cards.find((c) => c.id === cardForPayment(cards, payee, last4));
            if (!card) {
                const id = "s" + Number(now()).toString(36) + slips.length;
                await writeCards(ref, owner, cards, [...slips, { id, ...slip, payee: String(payee).slice(0, 60), last4 }]);
                return { state: "choose", slipId: id };
            }
            const r = await applyPay(owner, cards, card, slip);
            await writeCards(ref, owner, cards);
            return r;
        } catch (e) {
            console.warn("recordSlip:", e && e.message);
            return { state: "error" };
        }
    }

    /** เจ้าของเลือกบัตรให้สลิปที่รออยู่ (จำไว้ใช้ครั้งหน้า) cardId ว่าง = ไม่ใช่การจ่ายบัตร */
    async function assignSlip(owner, slipId, cardId) {
        const { ref, cards, slips } = await readCards(owner);
        const slip = slips.find((x) => x.id === slipId && !x.no);
        if (!slip) return { ok: false, code: 404, message: "ไม่พบสลิปนี้ (อาจเลือกบัตรไปแล้ว)" };
        if (!cardId) {
            await writeCards(ref, owner, cards, slips.map((x) => (x === slip ? { ...x, no: true } : x)));
            return { ok: true, message: "ไม่นับเป็นการจ่ายบัตรแล้ว" };
        }
        const card = cards.find((x) => x.id === cardId);
        if (!card) return { ok: false, code: 404, message: "ไม่พบบัตรนี้" };
        const sig = slipSig(slip.payee, slip.last4);
        if (sig) {
            for (const c of cards) c.aka = c.aka.filter((x) => x !== sig);
            card.aka = [...card.aka, sig].slice(-5);
        }
        const r = await applyPay(owner, cards, card, slip);
        await writeCards(ref, owner, cards, slips.filter((x) => x !== slip));
        return { ok: true, message: r.state === "paid" ? `จ่ายบัตร ${r.label} แล้ว` : `จ่ายบัตร ${r.label} บางส่วน` };
    }

    /** กด "ไม่ต้อง" จดส่วนต่างของรอบ key */
    async function skipDiff(owner, id, key) {
        const { ref, cards } = await readCards(owner);
        const card = cards.find((x) => x.id === id);
        if (!card || !/^\d{4}-\d{2}$/.test(String(key || ""))) return { ok: false, code: 404, message: "ไม่พบบัตรนี้" };
        card.skip = { ...card.skip, [key]: new Date(now()).toISOString() };
        await writeCards(ref, owner, cards);
        return { ok: true, message: "ไม่จดส่วนต่างรอบนี้" };
    }

    return { readCards, writeCards, allowed, loadItems, list, save, remove, setPaid, recordSlip, assignSlip, skipDiff, ownerOf: normalizeName };
}

/** โควต้าข้อความ LINE ที่ส่งหาเองได้ต่อเดือน และที่ใช้ไปแล้ว (ข้อความตอบกลับในแชตไม่นับ) */
export async function lineQuota({ fetchFn, token }) {
    if (!token || !fetchFn) return { ok: false };
    const h = { Authorization: `Bearer ${token}` };
    const [q, c] = await Promise.all([
        fetchFn("https://api.line.me/v2/bot/message/quota", { headers: h }),
        fetchFn("https://api.line.me/v2/bot/message/quota/consumption", { headers: h })
    ]);
    if (!q.ok || !c.ok) return { ok: false };
    const qj = await q.json();
    const cj = await c.json();
    return { ok: true, limit: qj.type === "limited" ? Number(qj.value) || 0 : null, used: Number(cj.totalUsage) || 0 };
}

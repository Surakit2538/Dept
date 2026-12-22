/**
 * แก้/ลบบิลกลุ่มที่บันทึกแล้ว (เจ้าของตกลง 22 ธ.ค. 2569)
 * - คนบันทึก (createdBy) หรือคนจ่าย แก้ได้ทุกช่อง ตราบใดที่ยังไม่มีคนในบิลโอนเคลียร์เงินของเดือนนั้น และเดือนยังไม่ปิด
 * - ล็อกแล้ว: แก้ได้แค่ชื่อ/หมวด ลบไม่ได้ · ผู้ดูแลหลักแก้/ลบได้เสมอ แต่ต้องส่ง confirm (หน้าเว็บให้ดูผลก่อน)
 * - ทุกการแก้เก็บใน edits ของบิล (คนในบิลเห็น)
 * ฟังก์ชันล้วน ใช้ทั้งเซิร์ฟเวอร์ (action bill-*) และเว็บ ทดสอบใน tests/bill-edit.test.mjs
 */
import { normalizeName, toSatang } from "./ledger.mjs";
import { billPeople } from "./privacy.mjs";
import { isClosedMonth, monthShortTh } from "./month-lock.mjs";

export const EDITS_KEEP = 20;
const MAX_BILL = 10000000;

/** แบ่งเท่ากันเป็นสตางค์ เศษไล่ให้คนแรกๆ ผลรวมเท่ายอดเต็มเป๊ะ */
export function equalSplit(amount, people) {
    const total = Math.round(Number(amount) * 100);
    const n = people.length;
    const base = Math.floor(total / n);
    const extra = total - base * n;
    return Object.fromEntries(people.map((p, i) => [p, (base + (i < extra ? 1 : 0)) / 100]));
}

/**
 * แบ่งยอดงวดอื่นของบิลผ่อนตามสัดส่วนเดียวกับงวดที่แก้ (สตางค์ เศษไล่ให้คนที่ปัดทิ้งมากสุด ผลรวมเท่ายอดงวดเป๊ะ)
 * หารเท่ากันใช้ equalSplit ตรงๆ (คนจ่ายอยู่ท้าย) แบบเดียวกับตอนเพิ่มบิล
 */
export function splitsForAmount({ splits, amount, payer, mode }) {
    const names = Object.keys(splits || {});
    if (mode !== "custom") {
        const pay = normalizeName(payer);
        const ordered = names.includes(pay) ? [...names.filter((p) => p !== pay), pay] : names;
        return equalSplit(amount, ordered);
    }
    const total = Math.round(Number(amount) * 100);
    const weights = names.map((k) => Math.round(Number(splits[k]) * 100));
    const wsum = weights.reduce((a, b) => a + b, 0) || 1;
    const raw = weights.map((w) => (total * w) / wsum);
    const parts = raw.map(Math.floor);
    let left = total - parts.reduce((a, b) => a + b, 0);
    const order = raw.map((r, i) => [r - Math.floor(r), i]).sort((a, b) => b[0] - a[0] || a[1] - b[1]);
    for (let k = 0; left > 0; k = (k + 1) % order.length, left--) parts[order[k][1]] += 1;
    return Object.fromEntries(names.map((k, i) => [k, parts[i] / 100]));
}

const satMap = (splits) => {
    const out = {};
    for (const [k, v] of Object.entries(splits || {})) out[normalizeName(k)] = (out[normalizeName(k)] || 0) + toSatang(v);
    return out;
};
/** slack = สตางค์ที่ต่างกันได้ต่อคน (เศษจากการแบ่งงวดผ่อน) */
export function sameSplits(a, b, slack = 0) {
    const x = satMap(a);
    const y = satMap(b);
    return Object.keys(x).length === Object.keys(y).length && Object.keys(x).every((k) => k in y && Math.abs(x[k] - y[k]) <= slack);
}

/** แก้หรือลบบิลนี้ได้ไหม: คนบันทึก คนจ่าย หรือผู้ดูแลหลัก (บิลเก่าไม่มี createdBy = คนจ่าย) */
export function canEditBill(bill, me, isSuper = false) {
    const n = normalizeName(me);
    return Boolean(isSuper) || (Boolean(n) && (normalizeName(bill.payer) === n || normalizeName(bill.createdBy) === n));
}

const msOf = (v) => (v && typeof v.toMillis === "function" ? v.toMillis() : typeof v === "number" ? v : Date.parse(v) || 0);

/** คนในบิลที่โอนเคลียร์เงินของเดือนนั้นแล้ว [{ name, to, at }] (settlements = ของเดือนเดียวกับบิล) */
export function paidInBill(settlements, people) {
    const set = new Set(people.map(normalizeName));
    return (settlements || []).filter((s) => s && s.status === "verified" && set.has(normalizeName(s.from)))
        .map((s) => ({ name: normalizeName(s.from), to: normalizeName(s.to), at: msOf(s.createdAt) }));
}

const validDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && new Date(`${d}T00:00:00Z`).toISOString().slice(0, 10) === d;

/**
 * ตรวจค่าที่ส่งมาแก้ คืน { ok, next, money } · next = บิลทั้งใบหลังแก้ · money = ยอด/วันที่/คนจ่าย/คนหารเปลี่ยน (ติดล็อก)
 * names = สมาชิกปัจจุบัน คนเดิมในบิลที่ออกจากกลุ่มแล้วยังอยู่ในบิลต่อได้
 */
export function applyBillEdit(bill, body, { names, today }) {
    const bad = (message) => ({ ok: false, message });
    const next = { ...bill };
    const installment = bill.paymentType === "installment";
    if (typeof body.desc === "string" && !installment) next.desc = body.desc.trim().slice(0, 100) || "ไม่ระบุ";
    if (typeof body.icon === "string" && /^fa-[a-z0-9-]{1,37}$/.test(body.icon)) next.icon = body.icon;
    if (body.amount !== undefined) {
        const a = Number(body.amount);
        if (!Number.isFinite(a) || toSatang(a) <= 0 || a > MAX_BILL) return bad("ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0");
        next.amount = toSatang(a) / 100;
    }
    if (body.date !== undefined && body.date !== bill.date) {
        if (typeof body.date !== "string" || !validDate(body.date)) return bad("เลือกวันที่ให้ถูกต้อง");
        if (!installment && body.date > today) return bad("เลือกวันที่ไม่เกินวันนี้");
        next.date = body.date;
    }
    const allowed = new Set([...names, ...billPeople(bill)].map(normalizeName));
    if (body.payer !== undefined && normalizeName(body.payer) !== normalizeName(bill.payer)) {
        next.payer = normalizeName(body.payer);
        if (!allowed.has(next.payer)) return bad("ไม่พบชื่อคนจ่ายในกลุ่ม");
    }
    if (body.splits !== undefined) {
        const s = body.splits;
        if (!s || typeof s !== "object" || Array.isArray(s)) return bad("เลือกคนหารอย่างน้อย 1 คน");
        const out = {};
        for (const [k, v] of Object.entries(s)) {
            const n = normalizeName(k);
            if (!allowed.has(n)) return bad(`ไม่พบสมาชิกชื่อ: ${n}`);
            if (n in out || !Number.isFinite(Number(v)) || toSatang(v) < 0) return bad("ยอดของแต่ละคนไม่ถูกต้อง");
            out[n] = toSatang(v) / 100;
        }
        if (Object.keys(out).length === 0) return bad("เลือกคนหารอย่างน้อย 1 คน");
        next.splits = out;
    }
    const money = toSatang(next.amount) !== toSatang(bill.amount) || next.date !== bill.date || next.payer !== bill.payer || !sameSplits(next.splits, bill.splits);
    if (money) {
        const sat = satMap(next.splits);
        const who = Object.keys(sat);
        if (Object.values(sat).reduce((a, b) => a + b, 0) !== toSatang(next.amount)) return bad("ยอดของแต่ละคนรวมกันไม่เท่ายอดบิล");
        if (who.length === 1 && who[0] === normalizeName(next.payer)) return bad("บิลที่มีแต่คนจ่ายคนเดียวไม่ต้องหาร ถ้าไม่มีเพื่อนหารแล้วให้ลบบิลนี้");
    }
    return { ok: true, next: tidyBill(bill, next), money };
}

/** ของที่ไม่ตรงแล้วหลังแก้: ป้าย people, รายการสินค้าในใบเสร็จ, บัตร/บัญชีของคนจ่ายเดิม */
export function tidyBill(before, next) {
    const out = { ...next, people: billPeople(next) };
    if (toSatang(next.amount) !== toSatang(before.amount) || !sameSplits(next.splits, before.splits)) delete out.receipt;
    if (normalizeName(next.payer) !== normalizeName(before.payer)) {
        delete out.receipt;
        delete out.cardId;
        delete out.account;
        // บิลเก่าไม่มีชื่อคนบันทึก: คนจ่ายเดิมยังแก้ต่อได้หลังเปลี่ยนคนจ่าย
        if (!out.createdBy) out.createdBy = normalizeName(before.payer);
    }
    return out;
}

const money = (v) => "฿" + (toSatang(v) / 100).toLocaleString("en-US", { minimumFractionDigits: toSatang(v) % 100 ? 2 : 0, maximumFractionDigits: 2 });
const dayTh = (d) => `${Number(String(d).slice(8, 10))} ${monthShortTh(String(d).slice(0, 7))}`;

/** ข้อความในประวัติ เช่น "แก้ยอด ฿1,500 เป็น ฿1,200" ("" = ไม่มีอะไรเปลี่ยน) */
export function describeEdit(before, after) {
    const out = [];
    if (String(before.desc || "") !== String(after.desc || "")) out.push(`แก้ชื่อ "${before.desc || "ไม่ระบุ"}" เป็น "${after.desc}"`);
    if (String(before.icon || "") !== String(after.icon || "")) out.push("เปลี่ยนหมวด");
    if (toSatang(before.amount) !== toSatang(after.amount)) out.push(`แก้ยอด ${money(before.amount)} เป็น ${money(after.amount)}`);
    if (before.date !== after.date) out.push(`ย้ายวันที่ ${dayTh(before.date)} เป็น ${dayTh(after.date)}`);
    if (normalizeName(before.payer) !== normalizeName(after.payer)) out.push(`เปลี่ยนคนจ่าย ${normalizeName(before.payer)} เป็น ${normalizeName(after.payer)}`);
    const a = Object.keys(satMap(before.splits));
    const b = Object.keys(satMap(after.splits));
    const add = b.filter((n) => !a.includes(n));
    const cut = a.filter((n) => !b.includes(n));
    if (add.length) out.push(`เพิ่ม ${add.join(", ")} เข้าคนหาร`);
    if (cut.length) out.push(`เอา ${cut.join(", ")} ออกจากคนหาร`);
    if (!add.length && !cut.length && toSatang(before.amount) === toSatang(after.amount) && !sameSplits(before.splits, after.splits)) out.push("แก้ยอดที่แต่ละคนหาร");
    return out.join(" · ");
}

/** ใครเปลี่ยนเท่าไร (หน้าตรวจก่อนบันทึกของผู้ดูแลหลัก) สตางค์ · net = จ่ายไป − ส่วนของตัวเองในบิลนี้ */
export function editEffects(before, after) {
    const x = satMap(before.splits);
    const y = satMap(after.splits);
    const net = (t, m, n) => (normalizeName(t.payer) === n ? toSatang(t.amount) : 0) - (m[n] || 0);
    return [...new Set([...billPeople(before), ...billPeople(after)])]
        .map((name) => ({ name, from: net(before, x, name), to: net(after, y, name), shareFrom: x[name] || 0, shareTo: y[name] || 0 }))
        .filter((e) => e.from !== e.to || e.shareFrom !== e.shareTo);
}

/** บริการหลังบ้าน (action bill-lock / bill-edit / bill-delete) */
export function createBillEditService({ db, fs, now, isSuper, memberNames }) {
    const { collection, doc, getDoc, getDocs, query, where, writeBatch } = fs;
    const today = () => new Date(now() + 7 * 3600 * 1000).toISOString().slice(0, 10);
    const fail = (code, message, extra = {}) => ({ code, status: "error", message, ...extra });

    /** อ่านการโอนของแต่ละเดือนครั้งเดียวต่อคำสั่ง */
    function lockReader() {
        const cache = new Map();
        const month = (m) => {
            if (!cache.has(m)) cache.set(m, getDocs(query(collection(db, "settlements"), where("month", "==", m))).then((s) => s.docs.map((d) => d.data())));
            return cache.get(m);
        };
        return async (...bills) => {
            const people = [...new Set(bills.flatMap(billPeople))];
            const months = [...new Set(bills.map((b) => String(b.date).slice(0, 7)))];
            const paid = (await Promise.all(months.map(month))).flatMap((s) => paidInBill(s, people));
            const closed = months.find((m) => isClosedMonth(m, now())) || "";
            return { closed, paid, locked: Boolean(closed) || paid.length > 0 };
        };
    }
    const lockText = (l) => (l.closed ? `เดือน ${monthShortTh(l.closed)} ปิดยอดแล้ว` : "มีคนในบิลนี้โอนเงินของเดือนนี้แล้ว");

    async function load(auth, id) {
        const ref = doc(db, "transactions", String(id));
        const [snap, sup] = await Promise.all([getDoc(ref), isSuper(auth)]);
        if (!snap.exists()) return { error: fail(404, "ไม่พบบิลนี้ อาจถูกลบไปแล้ว") };
        const bill = snap.data();
        if (!canEditBill(bill, auth.name, sup)) return { error: fail(403, "แก้หรือลบได้เฉพาะคนบันทึกหรือคนจ่ายบิลนี้") };
        return { ref, bill, sup };
    }
    const badId = (id) => typeof id !== "string" || !id || id.length > 200 || id.includes("/");

    async function lock(auth, body) {
        if (badId(body.id)) return fail(400, "ไม่พบรหัสบิล");
        const r = await load(auth, body.id);
        if (r.error) return r.error;
        const l = await lockReader()(r.bill);
        const me = normalizeName(auth.name);
        // ชื่อคนโอนเห็นเฉพาะคู่ที่โอนกันและผู้ดูแลหลัก (ตรงกับการซ่อนประวัติเคลียร์เงิน)
        const paid = l.paid.map((p) => (r.sup || p.name === me || p.to === me ? { name: p.name, at: p.at } : { name: "", at: 0 }));
        return { code: 200, status: "ok", message: "ok", closed: Boolean(l.closed), locked: l.locked, paid, isSuper: r.sup };
    }

    async function edit(auth, body) {
        if (badId(body.id)) return fail(400, "ไม่พบรหัสบิล");
        const r = await load(auth, body.id);
        if (r.error) return r.error;
        const { bill, sup, ref } = r;
        const c = applyBillEdit(bill, body, { names: await memberNames(), today: today() });
        if (!c.ok) return fail(400, c.message);
        const lockOf = lockReader();
        if (c.money) {
            const l = await lockOf(bill, c.next);
            if (l.locked && !sup) return fail(409, `${lockText(l)} แก้ได้แค่ชื่อและหมวด ถ้ายอดผิดจริงให้แจ้งผู้ดูแลหลัก`);
            if (l.locked && body.confirm !== true) return fail(409, `${lockText(l)} เปิดหน้าแก้ไขบิลใหม่เพื่อตรวจผลก่อนบันทึก`);
        }
        const entry = { at: now(), by: normalizeName(auth.name) };
        if (sup && !canEditBill(bill, auth.name)) entry.admin = true;
        const rows = [{ ref, before: bill, after: c.next }];
        let skipped = 0;
        const payerChanged = c.next.payer !== bill.payer;
        const splitChanged = !sameSplits(splitsForAmount({ splits: c.next.splits, amount: bill.amount, payer: c.next.payer, mode: body.mode }), bill.splits, 1);
        if (bill.paymentType === "installment" && bill.groupId && (payerChanged || splitChanged)) {
            // คนจ่าย/คนหารเปลี่ยนให้ทุกงวดที่ยังไม่ล็อก ยอดและวันที่เปลี่ยนเฉพาะงวดที่แก้
            const more = await getDocs(query(collection(db, "transactions"), where("groupId", "==", bill.groupId)));
            for (const d of more.docs) {
                if (d.id === String(body.id)) continue;
                const before = d.data();
                const after = tidyBill(before, { ...before, payer: c.next.payer, splits: splitsForAmount({ splits: c.next.splits, amount: before.amount, payer: c.next.payer, mode: body.mode }) });
                if ((await lockOf(before, after)).locked) { skipped++; continue; }
                rows.push({ ref: d.ref, before, after });
            }
        }
        const batch = writeBatch(db);
        let changed = 0;
        const months = new Set();
        for (const x of rows) {
            const text = describeEdit(x.before, x.after);
            if (!text) continue;
            // เขียนทั้งใบ เพราะต้องลบบางช่อง (receipt, cardId) ออกด้วย
            batch.set(x.ref, { ...x.after, edits: [...(Array.isArray(x.before.edits) ? x.before.edits : []), { ...entry, text }].slice(-EDITS_KEEP) });
            changed++;
            months.add(String(x.before.date).slice(0, 7)).add(String(x.after.date).slice(0, 7));
        }
        if (changed) await batch.commit();
        const message = !changed ? "ไม่มีอะไรเปลี่ยน" : !c.money ? "บันทึกแล้ว"
            : `แก้บิลแล้ว ยอดเคลียร์เงินเปลี่ยนตามทันที${skipped ? ` (ข้าม ${skipped} งวดที่ล็อกแล้ว)` : ""}`;
        return { code: 200, status: "saved", message, changed, skipped, months: [...months] };
    }

    async function remove(auth, body) {
        const ids = [...new Set((Array.isArray(body.ids) ? body.ids : []).map(String))];
        if (!ids.length || ids.length > 100 || ids.some(badId)) return fail(400, "เลือกบิลที่จะลบ 1-100 บิล");
        const lockOf = lockReader();
        const batch = writeBatch(db);
        const out = { deleted: 0, locked: 0, denied: 0 };
        let reason = "";
        const checked = await Promise.all(ids.map(async (id) => {
            const r = await load(auth, id);
            return r.error ? r : { ...r, l: await lockOf(r.bill) };
        }));
        for (const r of checked) {
            if (r.error) { out.denied++; reason = reason || r.error.message; continue; }
            if (r.l.locked && !(r.sup && body.confirm === true)) {
                out.locked++;
                reason = reason || (r.sup ? `${lockText(r.l)} ต้องยืนยันก่อนลบ` : `${lockText(r.l)} ลบไม่ได้ ถ้าจำเป็นให้แจ้งผู้ดูแลหลัก`);
                continue;
            }
            batch.delete(r.ref);
            out.deleted++;
        }
        if (out.deleted) await batch.commit();
        // บิลเดียวที่ล็อก: ผู้ดูแลหลักได้ needConfirm ให้เว็บถามก่อนลบ
        if (!out.deleted) return ids.length === 1 && out.locked && checked[0].sup
            ? { code: 200, status: "ok", needConfirm: true, message: reason, ...out }
            : fail(out.locked ? 409 : 403, reason, out);
        return { code: 200, status: "deleted", message: `ลบแล้ว ${out.deleted} บิล`, ...out };
    }

    return { lock, edit, remove };
}

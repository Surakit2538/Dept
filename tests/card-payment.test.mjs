// สลิปจ่ายบัตรเครดิต: อ่านได้ทุกธนาคาร จับคู่บัตร ลงรอบตามวันที่ในสลิป ไม่นับซ้ำ จ่ายบางส่วน ส่วนต่าง สลิปรอเลือกบัตร (ชื่อ/เลขเป็นค่าสมมติ รูปแบบจากสลิปจริง 26 ธ.ค. 2569)
import test from "node:test";
import assert from "node:assert/strict";
import { isCardBillText, cardBillLast4, extractSlipStamp } from "../lib/slip-core.mjs";
import { bankOfPayee, CARDS_COL } from "../lib/card-cycle.mjs";
import { createShortcutHandler } from "../lib/shortcut-service.mjs";
import { createCardReminderJob } from "../lib/card-reminders.mjs";
import { createFakeFirestore, createFakeRes } from "./fake-firestore.mjs";

const UOB = "หมายเลขอ้างอิง 2612260000000001\nUOB | TMRW\nTHB 11,839.00\nฟรีค่าธรรมเนียม\nนาย ธนกร พงษ์ประเสริฐ\nTMRW Everyday Account\nxxx xxx 111 1\nยูโอบี/TMRW มาสเตอร์ คาร์ด\nxxxx xxxx xxxx 1111\n26 Dec 2026\nทันที\n02:05 PM\nโน้ตช่วยจำ\nจ่ายบิล";
const TTB = "ttb\nจ่ายบิลสำเร็จ\n26 ธ.ค. 69, 02:02 น.\n8,218.47\nค่าธรรมเนียม 0.00\nนาย ธนกร พงษ์ประเสริฐ\nXXX-X-XX111-1\nttb\nบัตรเครดิต ทีทีบี\n(0699)\nรายละเอียด\nหมายเลขบัตร\n4050-16XX-XXXX-2222\nรหัสอ้างอิง: 261226000000000002";
const FC = "SCB\nจ่ายบิลสำเร็จ\n26 ธ.ค. 2569 - 02:04\nรหัสอ้างอิง: 20261226TEST00000003\nจาก\nนาย ธนกร พ.\nxxx-xxx111-1\nไปยัง\nเฟิร์สช้อยส์ / เดอะวันเฟิร์สช้อยส์\nบัญชีรับชำระ : xxx-xxx333-3\nรหัสลูกค้า/Ref.1 : 4000000000003333\nจำนวนเงิน\n167.95";
const SHOP = "SCB\nจ่ายเงินสำเร็จ\n26 ธ.ค. 2569 - 02:04\nรหัสอ้างอิง: 20261226TEST00000004\nจาก\nนาย ธนกร พ.\nxxxx xxxx xxxx 1111\nไปยัง\nร้านข้าวมันไก่\nจำนวนเงิน\n60.00";

function setup(at = "2026-12-26T08:00:00Z") {
    const db = createFakeFirestore();
    db.seed("members", "me", { name: "GAME", realName: "ธนกร พงษ์ประเสริฐ", lineUserId: "U", cardAlerts: true });
    const env = { at };
    const pushes = [];
    const fetchFn = async (url, o) => { pushes.push(JSON.parse(o.body)); return { ok: true }; };
    const h = createShortcutHandler({ db: {}, fs: db.fs, env: {}, fetchFn, now: () => Date.parse(env.at), verifyDeviceToken: async () => ({ authenticated: true, memberId: "me", name: "GAME" }) });
    const call = async (body) => { const res = createFakeRes(); await h({ method: "POST", headers: { authorization: "Bearer x" }, body }, res); return res.body; };
    const spend = (id, date, amount, card) => db.seed("wallet_entries", id, { ownerName: "GAME", type: "expense", date, month: date.slice(0, 7), amount, desc: id, card });
    const add = (bank, last4) => call({ action: "card-save", bank, last4, statementDay: 10, dueDay: 28 });
    const remind = createCardReminderJob({ db: {}, fs: db.fs, fetchFn, env: { LINE_CHANNEL_ACCESS_TOKEN: "t" }, now: () => Date.parse(env.at) });
    return { db, call, add, spend, env, pushes, remind, list: () => call({ action: "card-list" }), slip: (text) => call({ action: "auto", text }) };
}

test("อ่านสลิป: UOB / ttb / First Choice เป็นการจ่ายบัตร ได้เลขท้าย ร้านค้าทั่วไปไม่ใช่", () => {
    assert.ok(isCardBillText(UOB) && isCardBillText(TTB));
    assert.ok(!isCardBillText(SHOP), "เลขบัญชีผู้โอนแบบปิดเลข ไม่ใช่บัตร");
    assert.deepEqual([UOB, TTB, FC].map(cardBillLast4), ["1111", "2222", "3333"]);
    assert.equal(bankOfPayee("Krungsri First Choice"), "First Choice");
    assert.equal(extractSlipStamp(UOB).time, "14:05");
    assert.equal(extractSlipStamp("12:10 AM").time, "00:10");
});

test("สลิปลงบัตรถูกใบ: ตรงกับที่จด / ยังไม่ได้จด / สลิปเดิมเงียบ ไม่นับซ้ำ", async () => {
    const t = setup();
    await t.add("UOB", "1111");
    await t.add("ttb", "2222");
    t.spend("a", "2026-12-01", 11839, "UOB-1111");
    t.spend("b", "2026-12-01", 7900, "ttb-2222");
    const u = await t.slip(UOB);
    assert.equal(u.kind, "card_payment");
    assert.match(u.title, /จ่ายบัตร UOB •• 1111 แล้ว/);
    assert.match(u.body, /ตรงกับที่จดไว้/);
    assert.match(u.link, /^#card=c/);
    assert.match((await t.slip(TTB)).body, /ยังไม่ได้จด ฿318\.47/);
    assert.equal((await t.slip(TTB)).message, "");
    const { cards } = await t.list();
    assert.equal(cards[1].last.paidSat, 821847);
    assert.equal(cards[1].last.diffSat, 31847);
    assert.ok(cards.every((c) => c.due.paid));
    await t.call({ action: "card-slip", id: cards[1].id, key: cards[1].last.key });
    assert.equal((await t.list()).cards[1].last.diffSat, 0, "กด ไม่ต้อง");
    assert.equal(t.db.all("wallet_entries").length, 2);
});

test("สลิปเก่าลงรอบเก่า ไม่ติ๊กรอบใหม่", async () => {
    const t = setup("2027-01-15T03:00:00Z");
    await t.add("UOB", "1111");
    assert.match((await t.slip(UOB)).body, /รอบก่อน/);
    const c = t.db.all(CARDS_COL)[0].cards[0];
    assert.deepEqual(Object.keys(c.paid), ["2026-12"]);
    assert.equal((await t.list()).cards[0].due.paid, false);
});

test("จ่ายบางส่วน: ยังเตือนต่อด้วยยอดที่เหลือ จ่ายอีกสลิปจนครบ = จ่ายแล้ว ยกเลิก = ลืมยอด", async () => {
    const t = setup("2026-12-28T03:00:00Z");
    await t.add("UOB", "1111");
    t.spend("a", "2026-12-01", 20000, "UOB-1111");
    const r = await t.slip(UOB);
    assert.match(r.title, /บางส่วน/);
    assert.match(r.body, /ยังเหลือ ฿8,161\.00/);
    assert.equal((await t.remind()).sent.length, 1);
    assert.match(JSON.stringify(t.pushes[0]), /8,161/);
    await t.slip(UOB.replace("11,839.00", "8,161.00").replace("0001\n", "0009\n"));
    let c = (await t.list()).cards[0];
    assert.equal(c.due.paid, true);
    assert.equal(c.due.paidSat, 2000000);
    await t.call({ action: "card-paid", id: c.id, paid: false, key: c.due.key });
    c = (await t.list()).cards[0];
    assert.deepEqual([c.due.paid, c.due.paidSat], [false, 0]);
});

test("ไม่รู้ว่าใบไหน: รอให้เลือก ผูกบัตรใหม่จากสลิปได้ จำไว้ครั้งหน้า และไม่เก็บเลขบัตรเต็ม", async () => {
    const t = setup();
    await t.add("Krungsri", "4444");
    const r = await t.slip(FC);
    assert.equal(r.title, "จ่ายบัตรใบไหน");
    let l = await t.list();
    assert.equal(l.slips.length, 1);
    assert.equal(r.link, `#cardslip=${l.slips[0].id}`);
    assert.deepEqual([l.slips[0].bank, l.slips[0].last4, l.slips[0].amountSat], ["First Choice", "3333", 16795]);
    assert.ok(!JSON.stringify([t.db.all(CARDS_COL), t.db.all("pending_slips")]).includes("4000000000003333"));
    assert.equal((await t.slip(FC)).message, "", "ยังไม่เลือก ไม่ถามซ้ำ");
    // เลือกบัตรเดิม (เลขท้ายไม่ตรง) แล้วสลิปหน้าลงให้เอง
    await t.call({ action: "card-slip", slipId: l.slips[0].id, id: l.cards[0].id });
    l = await t.list();
    assert.equal(l.slips.length, 0);
    assert.equal(l.cards[0].last.paidSat, 16795);
    assert.match((await t.slip(FC.replace("00000003\n", "00000005\n"))).title, /Krungsri •• 4444/);

    const n = setup();
    const s = await n.slip(FC);
    await n.call({ action: "card-save", bank: "First Choice", last4: "3333", statementDay: 10, dueDay: 28, slipId: s.link.split("=")[1] });
    l = await n.list();
    assert.deepEqual([l.slips.length, l.cards[0].bank, l.cards[0].last.paid], [0, "First Choice", true]);
});

test("ไม่ใช่การจ่ายบัตร: หายจากรายการและไม่ถามซ้ำ / งานเตือนเขียนทับแล้วสลิปรอเลือกยังอยู่", async () => {
    const t = setup("2026-12-28T03:00:00Z");
    await t.add("UOB", "1111");
    t.spend("a", "2026-12-01", 500, "UOB-1111");
    await t.slip(FC);
    assert.equal((await t.remind()).sent.length, 1);
    const l = await t.list();
    assert.equal(l.slips.length, 1);
    await t.call({ action: "card-slip", slipId: l.slips[0].id });
    assert.equal((await t.list()).slips.length, 0);
    assert.equal((await t.slip(FC)).message, "");
    assert.equal((await t.list()).slips.length, 0);
});

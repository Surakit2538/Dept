// แก้/ลบบิลกลุ่ม: สิทธิ์ ล็อกเมื่อมีคนโอน ประวัติ งวดผ่อน (lib/bill-edit.mjs ผ่าน action ของเซิร์ฟเวอร์จริง)
import test from "node:test";
import assert from "node:assert/strict";
import { createShortcutHandler } from "../lib/shortcut-service.mjs";
import { SUPER_ADMIN_LINE_ID } from "../lib/line-auth.mjs";
import { editEffects, describeEdit, canEditBill } from "../lib/bill-edit.mjs";
import { buildBill } from "../web/src/model.js";
import { createFakeFirestore, createFakeRes } from "./fake-firestore.mjs";

const NOW = Date.parse("2026-12-22T07:00:00Z");
function setup() {
    const db = createFakeFirestore();
    for (const n of ["GAME", "CARE", "ANN", "BOY", "DAN"]) db.seed("members", n, { name: n, ...(n === "GAME" ? { lineUserId: SUPER_ADMIN_LINE_ID } : n === "DAN" ? { role: "admin" } : {}) });
    db.seed("transactions", "b", { payer: "CARE", amount: 1500, desc: "หมูกระทะ", icon: "fa-utensils", date: "2026-12-20", paymentType: "normal", timestamp: 1,
        splits: { GAME: 375, ANN: 375, BOY: 375, CARE: 375 }, people: ["ANN", "BOY", "CARE", "GAME"], cardId: "k1", receipt: { items: [] } });
    const as = (name) => async (body) => {
        const h = createShortcutHandler({ db: {}, fs: db.fs, verifyDeviceToken: async () => ({ authenticated: true, memberId: name, name }), env: {}, now: () => NOW });
        const res = createFakeRes();
        await h({ method: "POST", headers: { authorization: "Bearer x" }, body }, res);
        return res;
    };
    const bill = (id = "b") => { let d; return db.fs.getDoc({ col: "transactions", id }).then((s) => (d = s.data())); };
    const pay = (from, to = "CARE", month = "2026-12") => db.seed("settlements", from + month, { from, to, month, amount: 375, status: "verified", createdAt: "2026-12-21T05:00:00Z" });
    return { db, as, bill, pay };
}
const eq4 = (v) => ({ GAME: v, ANN: v, BOY: v, CARE: v });
const NEW = { action: "bill-edit", id: "b", desc: "หมูกระทะ", icon: "fa-utensils", amount: 1200, date: "2026-12-20", payer: "CARE", splits: eq4(300), mode: "equal" };

test("ยังไม่มีใครโอน: คนจ่ายแก้ได้ทุกช่อง เก็บประวัติ และเอาของที่ไม่ตรงออก", async () => {
    const { as, bill } = setup();
    const r = await as("CARE")({ ...NEW, desc: "ชาบู", date: "2026-12-21", payer: "ANN", splits: { GAME: 600, ANN: 600 } });
    assert.equal(r.body.status, "saved");
    const b = await bill();
    assert.deepEqual([b.desc, b.amount, b.date, b.payer, b.splits, b.people], ["ชาบู", 1200, "2026-12-21", "ANN", { GAME: 600, ANN: 600 }, ["ANN", "GAME"]]);
    assert.ok(!("receipt" in b) && !("cardId" in b), "ใบเสร็จและบัตรของคนจ่ายเดิมต้องหาย");
    assert.equal(b.timestamp, 1);
    assert.equal(b.edits.length, 1);
    assert.equal(b.edits[0].by, "CARE");
    assert.match(b.edits[0].text, /แก้ยอด ฿1,500 เป็น ฿1,200/);
    assert.match(b.edits[0].text, /เปลี่ยนคนจ่าย CARE เป็น ANN/);
    assert.equal((await as("CARE")({ action: "bill-lock", id: "b" })).statusCode, 200, "คนจ่ายเดิมกลายเป็นคนบันทึก ยังแก้ต่อได้");
});

test("แก้ชื่ออย่างเดียวไม่แตะยอด บัตร และใบเสร็จ", async () => {
    const { as, bill, pay } = setup();
    pay("ANN");
    assert.equal((await as("CARE")({ action: "bill-edit", id: "b", desc: "ชาบู", icon: "fa-utensils" })).body.status, "saved", "ล็อกแล้วก็แก้ชื่อได้");
    const b = await bill();
    assert.equal(b.cardId, "k1");
    assert.ok(b.receipt);
    assert.equal(b.edits[0].text, 'แก้ชื่อ "หมูกระทะ" เป็น "ชาบู"');
});

test("สิทธิ์: คนหาร และผู้ดูแลคนอื่น แก้/ลบ/ดูล็อกไม่ได้ · คนบันทึกแก้ได้ · ผู้ดูแลหลักแก้ได้ทุกบิล", async () => {
    const { db, as, bill } = setup();
    for (const who of ["ANN", "DAN"]) {
        assert.equal((await as(who)(NEW)).statusCode, 403);
        assert.equal((await as(who)({ action: "bill-lock", id: "b" })).statusCode, 403);
        assert.equal((await as(who)({ action: "bill-delete", ids: ["b"], confirm: true })).statusCode, 403);
    }
    assert.equal((await bill()).amount, 1500);
    db.seed("transactions", "c", { ...(await bill()), createdBy: "BOY" });
    assert.equal((await as("BOY")({ ...NEW, id: "c" })).body.status, "saved");
    assert.equal((await as("GAME")(NEW)).body.status, "saved");
    assert.equal((await bill()).edits[0].admin, true);
    assert.equal(canEditBill({ payer: "CARE" }, ""), false);
});

test("มีคนในบิลโอนแล้ว: คนจ่ายแก้ยอด/ลบไม่ได้ ผู้ดูแลหลักต้องยืนยัน", async () => {
    const { as, bill, pay } = setup();
    pay("ANN");
    assert.equal((await as("CARE")({ ...NEW, confirm: true })).statusCode, 409);
    assert.equal((await as("CARE")({ action: "bill-delete", ids: ["b"], confirm: true })).statusCode, 409);
    assert.equal((await as("GAME")(NEW)).statusCode, 409, "ยังไม่ยืนยัน");
    const d = await as("GAME")({ action: "bill-delete", ids: ["b"] });
    assert.equal(d.body.needConfirm, true);
    assert.equal((await bill()).amount, 1500);
    assert.equal((await as("GAME")({ ...NEW, confirm: true })).body.status, "saved");
    assert.equal((await bill()).amount, 1200);
    assert.equal((await as("GAME")({ action: "bill-delete", ids: ["b"], confirm: true })).body.deleted, 1);
});

test("ล็อกดูเฉพาะคนในบิลและเดือนของบิล และซ่อนชื่อคนโอนจากคนที่ไม่เกี่ยว", async () => {
    const { as, pay, db } = setup();
    pay("DAN");
    pay("ANN", "CARE", "2026-11");
    db.seed("settlements", "p", { from: "ANN", to: "CARE", month: "2026-12", status: "pending" });
    const lock = async (who) => (await as(who)({ action: "bill-lock", id: "b" })).body;
    assert.equal((await lock("CARE")).locked, false);
    pay("ANN", "BOY");
    assert.deepEqual((await lock("CARE")).paid, [{ name: "", at: 0 }]);
    assert.equal((await lock("GAME")).paid[0].name, "ANN");
    pay("BOY", "CARE");
    assert.ok((await lock("CARE")).paid.some((p) => p.name === "BOY"), "โอนให้ฉัน เห็นชื่อได้");
});

test("เพิ่มคนที่โอนแล้วเข้าบิล หรือย้ายไปเดือนที่ปิด ไม่ได้", async () => {
    const { as, pay, bill } = setup();
    pay("DAN");
    assert.equal((await as("CARE")({ ...NEW, splits: { DAN: 600, CARE: 600 } })).statusCode, 409);
    assert.equal((await as("CARE")({ ...NEW, date: "2026-11-30" })).statusCode, 409);
    assert.equal((await bill()).amount, 1500);
});

test("ค่าที่ส่งมาผิด: ไม่บันทึก", async () => {
    const { as, bill } = setup();
    const bads = [{ amount: 0 }, { amount: "x" }, { amount: 1300 }, { date: "2026-12-23" }, { date: "2026-02-31" }, { payer: "คนนอก" }, { splits: { "คนนอก": 1200 } },
        { splits: {} }, { splits: { CARE: 1200 } }, { splits: { GAME: -100, CARE: 1300 } }, { splits: null }, { id: "a/b" }];
    for (const x of bads) assert.equal((await as("CARE")({ ...NEW, ...x })).statusCode, 400, JSON.stringify(x));
    assert.equal((await as("CARE")({ ...NEW, id: "ไม่มี" })).statusCode, 404);
    assert.ok(!(await bill()).edits);
});

test("บิลผ่อน: ยอดเปลี่ยนเฉพาะงวดนี้ คนหารเปลี่ยนทุกงวดที่ยังไม่ล็อก", async () => {
    const { db, as, bill } = setup();
    const rows = { i1: ["2026-11-10", 333.34], i2: ["2026-12-10", 333.33], i3: ["2027-01-10", 333.33] };
    for (const [id, [date, amount]] of Object.entries(rows)) db.seed("transactions", id, { payer: "CARE", paymentType: "installment", groupId: "g", desc: id, date, amount, splits: { ANN: Math.ceil(amount * 50) / 100, CARE: Math.floor(amount * 50) / 100 } });
    let r = await as("CARE")({ action: "bill-edit", id: "i2", amount: 400, date: "2026-12-10", payer: "CARE", splits: { ANN: 200, CARE: 200 }, mode: "equal" });
    assert.equal(r.body.changed, 1, "แก้ยอดอย่างเดียว งวดอื่นไม่แตะ");
    r = await as("CARE")({ action: "bill-edit", id: "i2", amount: 400, date: "2026-12-10", payer: "CARE", splits: { ANN: 133.34, BOY: 133.33, CARE: 133.33 }, mode: "equal" });
    assert.deepEqual([r.body.changed, r.body.skipped, r.body.months.sort()], [2, 1, ["2026-12", "2027-01"]]);
    assert.equal(Object.keys((await bill("i1")).splits).length, 2, "งวดเดือนที่ปิดคงเดิม");
    const i3 = await bill("i3");
    assert.equal(Math.round(Object.values(i3.splits).reduce((a, b) => a + b, 0) * 100), 33333);
    assert.deepEqual(i3.people, ["ANN", "BOY", "CARE"]);
});

test("ลบหลายบิล: ลบที่ลบได้ ข้ามที่ล็อก และประวัติเก็บ 20 ครั้งล่าสุด", async () => {
    const { db, as, bill, pay } = setup();
    db.seed("transactions", "x", { payer: "CARE", amount: 10, date: "2026-12-01", splits: { DAN: 10 } });
    pay("ANN");
    const r = await as("CARE")({ action: "bill-delete", ids: ["b", "x"] });
    assert.deepEqual([r.body.deleted, r.body.locked, db.has("transactions", "b"), db.has("transactions", "x")], [1, 1, true, false]);
    for (let i = 0; i < 22; i++) await as("CARE")({ action: "bill-edit", id: "b", desc: "ชื่อ " + i });
    const { edits } = await bill();
    assert.equal(edits.length, 20);
    assert.match(edits[19].text, /ชื่อ 21/);
});

test("ผลกระทบต่อคน, ข้อความประวัติ และบิลใหม่เก็บชื่อคนบันทึก", () => {
    const a = { payer: "CARE", amount: 1500, date: "2026-12-20", splits: eq4(375) };
    const e = Object.fromEntries(editEffects(a, { ...a, amount: 1200, splits: eq4(300) }).map((x) => [x.name, [x.from, x.to]]));
    assert.deepEqual(e, { ANN: [-37500, -30000], BOY: [-37500, -30000], GAME: [-37500, -30000], CARE: [112500, 90000] });
    assert.equal(describeEdit(a, a), "");
    assert.equal(describeEdit(a, { ...a, splits: { ...eq4(375), ANN: 400, BOY: 350 } }), "แก้ยอดที่แต่ละคนหาร");
    assert.equal(buildBill({ amount: 100, payer: "CARE", me: "game", participants: ["GAME", "CARE"], date: "2026-12-10" }).docs[0].createdBy, "GAME");
});

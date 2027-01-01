// วันที่ 1 ม.ค. 2570: ยอดค้างเดือนก่อนต้องยังเห็นใน LINE (แยกการ์ดตามเดือน เก่าก่อน) และกด "ยืนยันว่าเคลียร์แล้ว" ซ้ำกับสลิปไม่ได้
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildMyTransfersMessage, buildOwedMessage, buildMemberReportMessage, prepareRemind, executeRemind, parsePostback, OUTSTANDING_BACK } from "../lib/line-report.mjs";
import { buildTransferMonthsMessage } from "../lib/line-cards.mjs";
import { createShortcutHandler } from "../lib/shortcut-service.mjs";
import { createFakeFirestore, createFakeRes } from "./fake-firestore.mjs";

const NOW = Date.parse("2027-01-01T07:05:00Z"); // 1 ม.ค. 2570 14:05 เวลาไทย
const bill = (date, payer, amount, splits, desc = "บิล") => ({ date, payer, amount, splits, desc });
const paid = (month, from, to, amount, extra = {}) => ({ status: "verified", month, from, to, amount, ...extra });

function seed() {
    const db = createFakeFirestore();
    db.seed("members", "g", { name: "GAME", role: "admin", lineUserId: "U_game", promptpay: "0812345678" });
    db.seed("members", "c", { name: "CARE", lineUserId: "U_care", promptpay: "0899999999" });
    db.seed("members", "b", { name: "BEN", lineUserId: "U_ben" });
    db.seed("transactions", "d1", bill("2026-12-10", "CARE", 8301.17, { GAME: 8301.17 }, "ทริป"));
    return db;
}
const FS = (db) => ({ db: {}, fs: db.fs });
const bubbles = (m) => (m.contents.type === "carousel" ? m.contents.contents : [m.contents]);

test("ฉันต้องโอน วันที่ 1: เห็นยอดเดือนที่เพิ่งจบ พร้อม QR และปุ่มเปิดเว็บของเดือนนั้น", async () => {
    const db = seed();
    const msg = await buildMyTransfersMessage({ ...FS(db), memberName: "GAME", now: NOW });
    const json = JSON.stringify(msg);
    assert.match(msg.altText, /ต้องโอน ฿8,301 ให้ CARE/);
    assert.ok(json.includes("ธ.ค. 2569") && !json.includes("ม.ค. 2570"));
    assert.ok(json.includes("https://promptpay.io/0899999999/8301.png"));
    db.seed("settlements", "s", paid("2026-12", "GAME", "CARE", 8301.17));
    const none = await buildMyTransfersMessage({ ...FS(db), memberName: "GAME", now: NOW });
    assert.match(none.altText, /คุณไม่ได้ค้างใคร/);
    assert.ok(JSON.stringify(none).includes("3 เดือนก่อนหน้า"));
});

test("ฉันต้องโอน ค้างสองเดือน: แยกการ์ด เดือนเก่าก่อน มีใบรวมและบอกให้โอนแยกเดือน", async () => {
    const db = seed();
    db.seed("transactions", "j1", bill("2027-01-01", "CARE", 200, { GAME: 200 }));
    const msg = await buildMyTransfersMessage({ ...FS(db), memberName: "GAME", now: NOW });
    const b = bubbles(msg).map((x) => JSON.stringify(x));
    assert.equal(b.length, 5, "โอน 2 + รวม 1 + ที่มา 2");
    assert.ok(b[0].includes("ธ.ค. 2569") && b[0].includes("8301.png"));
    assert.ok(b[1].includes("ม.ค. 2570") && b[1].includes("/200.png"));
    assert.ok(b[2].includes("฿8,501") && b[2].includes("2 เดือน") && b[2].includes("สลิปหนึ่งใบตัดยอดได้เดือนเดียว") && b[2].includes("#clear=2026-12"));
    assert.ok(b[3].includes("#list=2026-12") && b[4].includes("#list=2027-01"));
    assert.equal(msg.quickReply.items[0].action.type, "cameraRoll");
});

test("ย้อนหลัง 3 เดือน: ต.ค. ถึง ม.ค. เห็น ก.ย. ไม่เห็น", async () => {
    assert.equal(OUTSTANDING_BACK, 3);
    const db = seed();
    db.seed("transactions", "o", bill("2026-10-01", "CARE", 111, { GAME: 111 }));
    db.seed("transactions", "s", bill("2026-09-30", "CARE", 777, { GAME: 777 }));
    const json = JSON.stringify(await buildMyTransfersMessage({ ...FS(db), memberName: "GAME", now: NOW }));
    assert.ok(json.includes("ต.ค. 2569") && json.includes("฿111"));
    assert.ok(!json.includes("ก.ย. 2569") && !json.includes("777"));
});

test("การ์ดไม่เกิน 12 ใบแม้ค้างหลายคนหลายเดือน และยอดรวมนับครบ", () => {
    const groups = ["2026-10", "2026-11", "2026-12", "2027-01"].map((month) => ({
        month, monthLabel: month, debts: [1, 2, 3, 4].map((i) => ({ to: "P" + i, amount: 100, promptpay: "0812345678" })),
        breakdown: { items: [{ desc: "x", share: 400 }], share: 400, paid: 0, sent: 0, received: 0, owe: 400 }
    }));
    const msg = buildTransferMonthsMessage({ groups });
    assert.equal(msg.contents.contents.length, 12);
    assert.match(msg.altText, /฿1,600/);
    assert.ok(JSON.stringify(msg.contents.contents[7]).includes("อีก 9 ยอด"));
    assert.ok(JSON.stringify(msg).length < 50000, "LINE รับ carousel ไม่เกิน 50KB");
});

test("ใครค้างฉัน: ใบละเดือน เก่าก่อน ปุ่มเตือนผูกกับเดือนของใบนั้น", async () => {
    const db = seed();
    db.seed("transactions", "j1", bill("2027-01-01", "CARE", 50, { BEN: 50 }));
    const msg = await buildOwedMessage({ ...FS(db), memberName: "CARE", now: NOW });
    const b = bubbles(msg).map((x) => JSON.stringify(x));
    assert.equal(b.length, 2);
    assert.match(msg.altText, /฿8,351/);
    assert.ok(b[0].includes("ธ.ค. 2569") && b[0].includes("remind:2026-12:GAME") && b[0].includes("remind:2026-12:all"));
    assert.ok(b[1].includes("ม.ค. 2570") && b[1].includes("remind:2027-01:BEN"));
    const none = await buildOwedMessage({ ...FS(db), memberName: "BEN", now: NOW });
    assert.match(none.altText, /ไม่มีใครค้างคุณ/);
    assert.ok(JSON.stringify(none).includes("ม.ค. 2570"));
});

test("เตือนของเดือนก่อน: ถามยืนยันบอกเดือน ส่งยอดเดือนนั้น การ์ดสรุปผูกเดือนด้วย", async () => {
    assert.deepEqual(parsePostback("remind:2026-12:" + encodeURIComponent("CARE🦖")), { action: "remind", target: "CARE🦖", month: "2026-12" });
    assert.deepEqual(parsePostback("confirm:remind:2026-12:all"), { action: "confirm-remind", target: "all", month: "2026-12" });
    const db = seed();
    const p = await prepareRemind({ ...FS(db), memberName: "CARE", target: "GAME", month: "2026-12", now: NOW });
    assert.equal(p.total, 8301);
    assert.ok(JSON.stringify(p.confirm).includes("confirm:remind:2026-12:GAME") && JSON.stringify(p.confirm).includes("ยอดเดือน ธ.ค. 2569"));
    const pushed = [];
    const r = await executeRemind({ ...FS(db), memberName: "CARE", target: "GAME", month: "2026-12", push: async (to, m) => pushed.push([to, JSON.stringify(m)]), now: NOW });
    assert.deepEqual(r.sent, ["GAME"]);
    assert.ok(pushed[0][0] === "U_game" && pushed[0][1].includes("ธ.ค. 2569"));
    db.seed("transactions", "j1", bill("2027-01-01", "CARE", 50, { BEN: 50 }));
    assert.ok(JSON.stringify(await buildMemberReportMessage({ ...FS(db), memberName: "CARE", now: NOW })).includes("remind:2027-01:BEN"));
});

// ---------- ยืนยันว่าเคลียร์แล้ว (action settle-manual) ----------
function server(db) {
    const ids = { g: "GAME", c: "CARE" };
    const handler = createShortcutHandler({
        db: {}, fs: db.fs, env: {}, now: () => NOW,
        verifyDeviceToken: async (_d, req) => { const id = req.headers.authorization.slice(7); return { authenticated: true, memberId: id, name: ids[id] }; }
    });
    return async (body, who = "g") => { const res = createFakeRes(); await handler({ method: "POST", headers: { authorization: "Bearer " + who }, body: { action: "settle-manual", from: "GAME", to: "CARE", amount: 8301, month: "2026-12", ...body } }, res); return res; };
}

test("ยืนยันเคลียร์: สลิปบันทึกไปแล้ว กดซ้ำไม่บันทึกและยอดไม่กลับด้าน (เหตุ 1 ม.ค. 2570)", async () => {
    const db = seed();
    db.seed("settlements", "slip", paid("2026-12", "GAME", "CARE", 8301.17, { slip: { transRef: "x" } }));
    const r = await server(db)({});
    assert.equal(r.body.status, "already");
    assert.match(r.body.message, /เคลียร์แล้วจากสลิป/);
    assert.equal(db.count("settlements"), 1);
    const care = await buildMyTransfersMessage({ ...FS(db), memberName: "CARE", now: NOW });
    assert.match(care.altText, /คุณไม่ได้ค้างใคร/);
});

test("ยืนยันเคลียร์: ไม่มีสลิป บันทึกยอดเต็มสตางค์ กดสองครั้งได้ครั้งเดียว", async () => {
    const db = seed();
    const call = server(db);
    assert.equal((await call({})).body.status, "saved");
    const s = db.all("settlements")[0];
    assert.deepEqual([s.amount, s.month, s.from, s.to, s.people, s.verifiedByAdmin, s.adminId], [8301.17, "2026-12", "GAME", "CARE", ["CARE", "GAME"], true, "GAME"]);
    assert.equal((await call({})).body.status, "already");
    assert.equal(db.count("settlements"), 1);
});

test("ยืนยันเคลียร์: ยอดเปลี่ยน / ไม่ใช่แอดมิน / ข้อมูลผิด ไม่บันทึก", async () => {
    const db = seed();
    const call = server(db);
    const ch = await call({ amount: 5000 });
    assert.equal(ch.body.status, "changed");
    assert.match(ch.body.message, /8,301/);
    assert.equal((await call({ amount: "x" })).body.status, "changed");
    assert.equal((await call({}, "c")).statusCode, 403);
    for (const bad of [{ month: "2026-13" }, { month: "2027-02" }, { from: "" }, { to: "GAME" }]) assert.equal((await call(bad)).statusCode, 400, JSON.stringify(bad));
    assert.equal(db.count("settlements"), 0);
});

test("เว็บ: ปุ่มยืนยันผ่านเซิร์ฟเวอร์ หน้าเคลียร์เงินถามยอดใหม่เมื่อกลับมาจาก LINE และลิงก์ clear=เดือน", () => {
    const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
    assert.match(read("web/src/data.js"), /action: "settle-manual"/);
    assert.doesNotMatch(read("web/src/data.js"), /addDoc\(collection\(db, "settlements"\)/);
    const main = read("web/src/main.jsx");
    assert.match(main, /loadPastMonth\(month, \{ force: true \}\)/);
    assert.match(main, /addEventListener\("visibilitychange", refresh\)/);
    assert.match(main, /\(list\|clear\)=/);
});

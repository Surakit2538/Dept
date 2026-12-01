// การ์ด LINE ใหม่ + ขั้นตอนเตือนหนี้ (ยืนยัน 2 ขั้น, กันเตือนซ้ำ, ไม่เชื่อค่าจากปุ่ม)
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { buildMonthlyCard, buildGroupDebtCard, buildReminderCard, buildRemindConfirm, formatBaht, LOGO_URL } from "../lib/line-cards.mjs";
import { buildMemberReportMessage, prepareRemind, executeRemind, remindResultText, parsePostback, monthLabelTh } from "../lib/line-report.mjs";
import { createFakeFirestore } from "./fake-firestore.mjs";

const hasEmoji = (obj) => /\p{Extended_Pictographic}/u.test(JSON.stringify(obj));
const NOW = Date.parse("2026-11-13T05:00:00Z");

function seed() {
    const db = createFakeFirestore();
    db.seed("members", "g", { name: "GAME", lineUserId: "U_game" });
    db.seed("members", "c", { name: "CARE", lineUserId: "U_care" });
    db.seed("members", "a", { name: "AOY" }); // ไม่ผูก LINE
    db.seed("members", "b", { name: "BEN", lineUserId: "U_ben" });
    // GAME จ่าย 400 หาร 4 คน (คนละ 100) → CARE, AOY, BEN ค้างคนละ 100
    db.seed("transactions", "t1", { date: "2026-11-02", payer: "GAME", amount: 400, splits: { GAME: 100, CARE: 100, AOY: 100, BEN: 100 }, icon: "fa-utensils" });
    // BEN จ่าย 50 หารกับ CARE
    db.seed("transactions", "t2", { date: "2026-11-03", payer: "GAME", amount: 100, splits: { GAME: 20, CARE: 80 } });
    db.seed("wallet_entries", "w1", { ownerName: "GAME", type: "income", amount: 10000, date: "2026-11-01", month: "2026-11" });
    db.seed("wallet_entries", "w2", { ownerName: "GAME", type: "expense", amount: 500, date: "2026-11-05", month: "2026-11" });
    return db;
}
const FS = (db) => ({ db: {}, fs: db.fs });

test("การ์ดรายเดือน: ไม่มี emoji, มีโลโก้, ใครค้างคุณมีปุ่มเตือนรายคนและทั้งหมด", () => {
    const card = buildMonthlyCard({
        name: "GAME", monthLabel: "พ.ย. 2569", hasIncome: true, netSatang: 406300, incomeBaht: 25000, spentBaht: 20937.23, spentPercent: 84,
        owedToMe: [{ name: "CARE", amount: 1093, share: 100 }, { name: "AOY", amount: 640, share: 59 }], iOwe: []
    });
    assert.equal(hasEmoji(card), false);
    const json = JSON.stringify(card);
    assert.ok(json.includes(LOGO_URL));
    assert.ok(json.includes("remind:CARE") && json.includes("remind:AOY") && json.includes("remind:all"));
    assert.match(card.altText, /เหลือใช้เดือนนี้ ฿4,063/);
    assert.match(card.altText, /฿1,733/);
    // สรุปเดือนแบบปัด: ภาพรวม + ใครค้างคุณ (ไม่มีข้อมูลหมวด/รายสัปดาห์ก็ไม่แสดงใบนั้น) และมีปุ่มลัดใต้ข้อความ
    assert.equal(card.contents.type, "carousel");
    assert.equal(card.contents.contents.length, 2);
    assert.deepEqual(card.quickReply.items.map((i) => i.action.text), ["สรุปเดือนนี้", "ใครค้างฉัน", "ฉันต้องโอน", "รอยืนยัน", "วิธีใช้"]);
});

test("การ์ดรายเดือน: ไม่มีรายรับ → แสดง ใช้ไป, ไม่มีคนค้าง → ไม่มีปุ่มเตือน, ค้างเพื่อนแสดงสีส้ม", () => {
    const card = buildMonthlyCard({
        name: "GAME", monthLabel: "พ.ย. 2569", hasIncome: false, netSatang: -1973700, incomeBaht: 0, spentBaht: 19737.23, spentPercent: null,
        owedToMe: [], iOwe: [{ name: "CARE", amount: 300, share: 100 }]
    });
    const json = JSON.stringify(card);
    assert.match(card.altText, /ใช้ไปเดือนนี้ ฿19,737/);
    assert.ok(!json.includes("remind:all"));
    assert.ok(json.includes("ไม่มีใครค้างคุณ"));
    assert.ok(json.includes("คุณค้างเพื่อน"));
    assert.equal(hasEmoji(card), false);
});

test("การ์ดกลุ่มและการ์ดเตือน: ไม่มี emoji ไม่มีตัวเลขกระเป๋าส่วนตัว", () => {
    const g = buildGroupDebtCard({ monthLabel: "พ.ย. 2569", lines: [{ from: "CARE", to: "GAME", amount: 1093 }, { from: "AOY", to: "GAME", amount: 640 }] });
    const gj = JSON.stringify(g);
    assert.equal(hasEmoji(g), false);
    assert.ok(!/รายรับ|สุทธิ|เหลือใช้/.test(gj));
    assert.ok(gj.includes("CARE  >  GAME"));
    const r = buildReminderCard({ monthLabel: "พ.ย. 2569", debts: [{ to: "GAME", amount: 100 }] });
    assert.equal(hasEmoji(r), false);
    assert.match(r.altText, /฿100/);
    assert.equal(formatBaht(1234.5, 2), "฿1,234.50");
});

test("parsePostback", () => {
    assert.deepEqual(parsePostback("remind:all"), { action: "remind", target: "all" });
    assert.deepEqual(parsePostback("remind:" + encodeURIComponent("CARE🦖")), { action: "remind", target: "CARE🦖" });
    assert.deepEqual(parsePostback("confirm:remind:CARE"), { action: "confirm-remind", target: "CARE" });
    assert.equal(parsePostback("cancel").action, "cancel");
    assert.equal(parsePostback("evil").action, "unknown");
});

test("รายงานจากข้อมูลจริงในฐานข้อมูลจำลอง: ตัวเลขถูก และลูกหนี้เรียงมากไปน้อย", async () => {
    const db = seed();
    const msg = await buildMemberReportMessage({ ...FS(db), memberName: "game", now: NOW });
    const json = JSON.stringify(msg);
    // GAME: paid 500, share 120 → +380 ; รายรับ 10000 ; ใช้ไป = ส่วนตัว 500 + ส่วนกลุ่ม 120 = 620 ; เหลือ 9380
    assert.match(msg.altText, /เหลือใช้เดือนนี้ ฿9,380/);
    assert.match(msg.altText, /เพื่อนค้างคุณ ฿380/);
    assert.ok(json.indexOf("CARE") < json.indexOf("AOY"));
    assert.equal(hasEmoji(msg), false);
    assert.equal(monthLabelTh("2026-11"), "พ.ย. 2569");
});

test("เตือนทีละคน: ถามยืนยันก่อน ใช้ยอดจากฐานข้อมูลจริง ไม่ใช่จากปุ่ม", async () => {
    const db = seed();
    const p = await prepareRemind({ ...FS(db), memberName: "GAME", target: "CARE", now: NOW });
    assert.equal(p.ok, true);
    assert.deepEqual(p.targets, ["CARE"]);
    assert.equal(p.total, 180);
    assert.match(p.confirm.altText, /ส่งข้อความเตือนถึง CARE/);
    assert.equal(p.confirm.type, "flex"); // การ์ดมีปุ่ม ส่งเตือน / ยกเลิก
    assert.ok(JSON.stringify(p.confirm).includes("confirm:remind:CARE"));
    const none = await prepareRemind({ ...FS(db), memberName: "GAME", target: "NOBODY", now: NOW });
    assert.equal(none.ok, false);
    // คนที่ไม่ได้ถูกค้าง (CARE เป็นลูกหนี้ของ GAME ไม่ใช่เจ้าหนี้) เตือนไม่ได้
    const wrong = await prepareRemind({ ...FS(db), memberName: "CARE", target: "all", now: NOW });
    assert.equal(wrong.ok, false);
});

test("ส่งเตือนจริง: ส่งหาคนที่มี LINE, ข้ามคนไม่มี LINE, กันซ้ำภายใน 12 ชั่วโมง", async () => {
    const db = seed();
    const pushed = [];
    const push = async (to, message) => { pushed.push({ to, message }); };
    const r1 = await executeRemind({ ...FS(db), memberName: "GAME", target: "all", push, now: NOW });
    assert.deepEqual(r1.sent.sort(), ["BEN", "CARE"]);
    assert.deepEqual(r1.noLine, ["AOY"]);
    assert.deepEqual(pushed.map((p) => p.to).sort(), ["U_ben", "U_care"]);
    assert.equal(hasEmoji(pushed[0].message), false);
    assert.equal(pushed[0].message.type, "flex");
    const r2 = await executeRemind({ ...FS(db), memberName: "GAME", target: "all", push, now: NOW + 60 * 60 * 1000 });
    assert.deepEqual(r2.sent, []);
    assert.deepEqual(r2.skipped.sort(), ["BEN", "CARE"]);
    const r3 = await executeRemind({ ...FS(db), memberName: "GAME", target: "CARE", push, now: NOW + 13 * 60 * 60 * 1000 });
    assert.deepEqual(r3.sent, ["CARE"]);
    assert.match(remindResultText(r1), /ส่งเตือนแล้ว: .*CARE/);
    assert.match(remindResultText(r1), /ยังไม่ได้ผูกบัญชี LINE.*AOY/);
});

test("ส่งไม่สำเร็จ: บันทึกว่า failed และไม่ลงบันทึกกันซ้ำ (ลองใหม่ได้)", async () => {
    const db = seed();
    const bad = async () => { throw new Error("LINE down"); };
    const r = await executeRemind({ ...FS(db), memberName: "GAME", target: "CARE", push: bad, now: NOW });
    assert.deepEqual(r.failed, ["CARE"]);
    const ok = await executeRemind({ ...FS(db), memberName: "GAME", target: "CARE", push: async () => {}, now: NOW });
    assert.deepEqual(ok.sent, ["CARE"]);
});

test("buildRemindConfirm: ทั้งกลุ่ม", () => {
    const c = buildRemindConfirm({ targets: ["A", "B"], total: 300 });
    assert.match(c.altText, /2 คน/);
    assert.ok(JSON.stringify(c).includes("confirm:remind:all"));
    const btns = c.contents.footer.contents[0].contents;
    assert.deepEqual(btns.map((b) => b.action.label), ["ยกเลิก", "ส่งเตือน"]);
    assert.equal(btns[0].action.data, "cancel");
    assert.ok(fs.existsSync(new URL("../icons/icon-192.png", import.meta.url)), "ไฟล์โลโก้ต้องมีอยู่จริงบนเว็บ");
});

test("ข้อความที่ผู้ใช้เห็น (บอท, iPhone, เว็บ) ไม่มี emoji เหลือ ยกเว้นเครื่องหมายในข้อมูล", () => {
    const files = ["api/webhook.js", "api/firestore-helpers.js", "api/send-line.js", "api/slipok-helpers.js", "api/cron/send-reminders.js",
        "lib/shortcut-service.mjs", "lib/line-cards.mjs", "lib/line-report.mjs", "scriptable/DeptSlip.js", "scriptable/DeptAuto.js", "scriptable/DeptWidget.js",
        "web/src/main.jsx", "web/src/icons.jsx", "api/get-members.js"];
    const allowed = new Set(["\u{1F4C5}", "\u{1F47E}", "\u{1F996}"]); // 📅 เครื่องหมายรายการรายเดือนในข้อมูล, ชื่อตัวอย่าง
    for (const f of files) {
        const s = fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
        const bad = [...s.matchAll(/\p{Extended_Pictographic}/gu)].map((m) => m[0]).filter((e) => !allowed.has(e));
        assert.deepEqual(bad, [], `${f} ยังมี emoji: ${bad.join(" ")}`);
    }
});

test("การ์ดเตือนหนี้: การ์ดละคน แนบ QR เฉพาะผู้รับที่มีพร้อมเพย์ถูกต้อง และลิงก์เปิดเว็บที่ราก", async () => {
    const { buildReminderCard, promptpayQrUrl } = await import("../lib/line-cards.mjs");
    assert.equal(promptpayQrUrl("081-234-5678", 100), "https://promptpay.io/0812345678/100.png");
    assert.equal(promptpayQrUrl("12345", 100), "");
    assert.equal(promptpayQrUrl("0812345678", 0), "");
    const card = buildReminderCard({
        monthLabel: "พ.ย. 2569",
        debts: [
            { to: "A", amount: 100.5, promptpay: "0812345678" },
            { to: "B", amount: 50 },
            { to: "C", amount: 20, promptpay: "1234567890123" },
            { to: "D", amount: 10, promptpay: "0899999999" },
            { to: "E", amount: 5, promptpay: "0877777777" }
        ]
    });
    // การ์ดละคน (5 ใบ) + ใบสรุป, QR เฉพาะคนที่มีพร้อมเพย์ถูกต้อง (A, D, E และ C ที่เป็นเลข 13 หลัก)
    assert.equal(card.contents.type, "carousel");
    assert.equal(card.contents.contents.length, 6);
    const qrOf = (b) => b.body.contents.filter((x) => x.type === "image").map((x) => x.url);
    assert.deepEqual(qrOf(card.contents.contents[0]), ["https://promptpay.io/0812345678/100.5.png"]);
    assert.deepEqual(qrOf(card.contents.contents[1]), []);
    assert.equal(card.contents.contents.slice(0, 5).filter((b) => qrOf(b).length).length, 4);
    assert.ok(JSON.stringify(card.contents.contents[1]).includes("https://liff.line.me/2008948704-db2goT00#clear"));
    assert.match(card.altText, /เตือนยอดค้างชำระ ฿186 ให้ 5 คน/);
    // ส่งสลิป = ปุ่มใต้แชตเปิดอัลบั้ม (ไม่มีปุ่ม ส่งสลิป ในการ์ดแล้ว)
    assert.equal(card.quickReply.items[0].action.type, "cameraRoll");
    assert.ok(!JSON.stringify(card.contents).includes('"label":"ส่งสลิป"'));
    const none = buildReminderCard({ monthLabel: "x", debts: [{ to: "B", amount: 50 }] });
    assert.equal(none.contents.type, "bubble");
    assert.equal(none.contents.body.contents.filter((x) => x.type === "image").length, 0);
});

test("พิมพ์รายรับใน LINE: แปลงข้อความเป็นรายรับเฉพาะรูปแบบที่ชัดเจน", async () => {
    const { parseIncomeText } = await import("../lib/line-income.mjs");
    assert.deepEqual(parseIncomeText("เงินเดือน 25000"), { desc: "เงินเดือน", amount: 25000 });
    assert.deepEqual(parseIncomeText("เงินเดือน 25,000 บาท"), { desc: "เงินเดือน", amount: 25000 });
    assert.deepEqual(parseIncomeText("รายรับ ฟรีแลนซ์ 3000"), { desc: "ฟรีแลนซ์", amount: 3000 });
    assert.deepEqual(parseIncomeText("รายรับ 3000 ฟรีแลนซ์"), { desc: "ฟรีแลนซ์", amount: 3000 });
    assert.deepEqual(parseIncomeText("โบนัส 5000.5"), { desc: "โบนัส", amount: 5000.5 });
    for (const t of ["ข้าวมันไก่ 50", "เงินเดือนออกแล้ว", "รายรับ 0", "เงินเดือน 25000 2", "สรุป", "", "เงินเดือน -5"]) assert.equal(parseIncomeText(t), null, t);
});

test("การ์ดยืนยันรายรับ: มียอด ชื่อรายการ และปุ่มเปิดกระเป๋า ไม่มี emoji", async () => {
    const { buildIncomeSavedCard } = await import("../lib/line-cards.mjs");
    const c = buildIncomeSavedCard({ monthLabel: "พ.ย. 2569", desc: "เงินเดือน", amount: 25000 });
    const json = JSON.stringify(c);
    assert.equal(c.type, "flex");
    assert.match(c.altText, /฿25,000/);
    assert.ok(json.includes("เงินเดือน") && json.includes("2008948704-db2goT00#wallet"));
    assert.ok(!/\p{Extended_Pictographic}/u.test(json), "การ์ดต้องไม่มี emoji");
    assert.match(buildIncomeSavedCard({ monthLabel: "x", desc: "y", amount: 10.5 }).altText, /฿10\.50/);
});

test("การ์ดเตือนยอดค้าง: การ์ด ยอดนี้มาจากอะไร รวมแล้วเท่ายอดที่ต้องโอน", async () => {
    const { oweBreakdown, computeMonthBalances, buildSettlementPlan } = await import("../lib/ledger.mjs");
    const { buildReminderCard } = await import("../lib/line-cards.mjs");
    const month = "2026-11";
    const transactions = [
        { date: "2026-11-03", desc: "ค่าไฟ", amount: 900, payer: "CARE", splits: { CARE: 300, GAME: 300, BEN: 300 } },
        { date: "2026-11-05", desc: "ข้าวเย็น", amount: 1000, payer: "BEN", splits: { BEN: 500, GAME: 500 } },
        { date: "2026-11-06", desc: "เน็ต", amount: 600, payer: "GAME", splits: { CARE: 200, GAME: 200, BEN: 200 } },
        { date: "2026-11-07", desc: "กาแฟ", amount: 60, payer: "GAME" },
        { date: "2026-11-08", desc: "UNIQLO", amount: 990, payer: "GAME", splits: { GAME: 990 } }
    ];
    const settlements = [{ month, from: "GAME", to: "CARE", amount: 100, status: "verified" }];
    const b = oweBreakdown({ name: "GAME", transactions, settlements, month });
    assert.deepEqual(b.items.map((x) => x.desc), ["ข้าวเย็น", "ค่าไฟ", "เน็ต"]); // ไม่รวมกาแฟ (ไม่มี splits) และ UNIQLO (จ่ายเองหารเองคนเดียว)
    assert.equal(b.share, 1000);
    assert.equal(b.paid, 600);
    assert.equal(b.sent, 100);
    const { balances } = computeMonthBalances({ memberNames: ["GAME", "CARE", "BEN"], transactions, settlements, month });
    assert.equal(b.owe, -balances.GAME / 100); // ตรงกับยอดสุทธิของระบบ
    const planTotal = buildSettlementPlan(balances).filter((l) => l.from === "GAME").reduce((a, l) => a + l.amount, 0);
    assert.equal(Math.round(b.owe), planTotal); // แผนโอนเป็นบาทอยู่แล้ว

    const card = buildReminderCard({ monthLabel: "พ.ย. 2569", month, debts: [{ to: "BEN", amount: 300 }], breakdown: b });
    assert.equal(card.contents.type, "carousel");
    const last = JSON.stringify(card.contents.contents.at(-1));
    assert.ok(last.includes("ยอดนี้มาจากอะไร") && last.includes("ข้าวเย็น") && last.includes("#list=2026-11"));
    // ไม่มีบิลกลุ่ม = การ์ดเดิมใบเดียว
    const solo = buildReminderCard({ monthLabel: "x", debts: [{ to: "B", amount: 50 }], breakdown: { items: [] } });
    assert.equal(solo.contents.type, "bubble");
});

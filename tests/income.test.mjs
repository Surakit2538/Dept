// รายรับใหม่: ประเภท (lib/income-kinds.mjs), งบแนะนำไม่รวมโบนัส, รายรับทุกเดือน (แม่แบบ + cron), แก้ประเภท
import test from "node:test";
import assert from "node:assert/strict";
import { guessIncomeKind, incomeKindOf, countsInBudget, raiseDue } from "../lib/income-kinds.mjs";
import { buildWalletEntry } from "../lib/wallet-service.mjs";
import { createShortcutHandler } from "../lib/shortcut-service.mjs";
import { createWalletSubscriptionJob } from "../lib/subscriptions.mjs";
import { createRaiseReminderJob } from "../lib/raise-reminders.mjs";
import { buildHomeModel, buildBudgetModel, buildIncomeModel, buildBillSchedule, buildWalletModel } from "../web/src/model.js";
import { createFakeFirestore, createFakeRes } from "./fake-firestore.mjs";

const NOV13 = Date.parse("2026-11-13T05:00:00Z");

function setup(nowMs = NOV13) {
    const db = createFakeFirestore();
    db.seed("members", "me", { name: "GAME", lineUserId: "U_me" });
    const handler = createShortcutHandler({
        db: {}, fs: db.fs,
        verifyDeviceToken: async () => ({ authenticated: true, memberId: "me", name: "GAME" }),
        env: {}, fetchFn: async () => ({ ok: true }), now: () => nowMs
    });
    const call = async (body) => {
        const res = createFakeRes();
        await handler({ method: "POST", headers: { authorization: "Bearer x" }, body }, res);
        return res;
    };
    return { db, call };
}

test("เดาประเภทจากชื่อ และรายการที่เก็บประเภทไว้ใช้ค่าที่เก็บ", () => {
    assert.equal(guessIncomeKind("เงินเดือน ธ.ค."), "salary");
    assert.equal(guessIncomeKind("โบนัสสิ้นปี"), "bonus");
    assert.equal(guessIncomeKind("ขายของออนไลน์"), "side");
    assert.equal(guessIncomeKind("รายรับ"), "other");
    assert.equal(incomeKindOf({ desc: "เงินเดือน", category: "bonus" }), "bonus");
    assert.equal(incomeKindOf({ desc: "เงินเดือน", category: "ขยะ" }), "salary");
    assert.equal(countsInBudget("bonus"), false);
    assert.equal(countsInBudget("salary"), true);
});

test("buildWalletEntry: รายรับได้ประเภท (ส่งมา หรือเดาจากชื่อ) รายจ่ายไม่เปลี่ยน", () => {
    const ctx = { ownerName: "GAME", nowMs: NOV13 };
    assert.equal(buildWalletEntry({ type: "income", amount: 5000, desc: "โบนัส" }, ctx).entry.category, "bonus");
    assert.equal(buildWalletEntry({ type: "income", amount: 5000, desc: "x", category: "side" }, ctx).entry.category, "side");
    assert.equal(buildWalletEntry({ type: "expense", amount: 50, desc: "กาแฟ", category: "food" }, ctx).entry.category, "food");
});

test("งบแนะนำคิดจากรายรับที่ไม่รวมโบนัส", () => {
    const walletItems = [
        { id: "a", type: "income", amount: 40000, date: "2026-11-25", desc: "เงินเดือน", category: "salary" },
        { id: "b", type: "income", amount: 20000, date: "2026-11-10", desc: "โบนัส", category: "bonus" }
    ];
    const m = buildHomeModel({ name: "GAME", month: "2026-11", today: "2026-11-13", members: ["GAME"], transactions: [], settlements: [], walletItems });
    assert.equal(m.incomeSat, 6000000);
    assert.equal(m.budgetIncomeSat, 4000000);
    const bm = buildBudgetModel({ budget: { total: 0, cats: {} }, months: {}, goals: [] }, m, "2026-11-13");
    assert.equal(bm.suggestSat, 4000000);
});

test("buildIncomeModel: ป้ายรอเข้า, ทุกเดือน, ยอดใช้คิดงบ", () => {
    const inc = buildIncomeModel({
        month: "2026-11", today: "2026-11-13",
        walletItems: [
            { id: "wsub_t1_2026-11", type: "income", amount: 40000, date: "2026-11-25", desc: "เงินเดือน" },
            { id: "x", type: "income", amount: 3000, date: "2026-11-02", desc: "ขายของ", category: "side" },
            { id: "y", type: "income", amount: 20000, date: "2026-11-05", desc: "โบนัส" },
            { id: "z", type: "expense", amount: 99, date: "2026-11-05", desc: "กาแฟ" },
            { id: "old", type: "income", amount: 1, date: "2026-10-05", desc: "เดือนก่อน" }
        ]
    });
    assert.equal(inc.items.length, 3);
    assert.equal(inc.totalSat, 6300000);
    assert.equal(inc.budgetSat, 4300000);
    assert.equal(inc.bonusSat, 2000000);
    const sal = inc.items.find((x) => x.kind === "salary");
    assert.equal(sal.pending, true);
    assert.equal(sal.tplId, "t1");
    assert.equal(inc.items.find((x) => x.id === "x").pending, false);
});

test("หน้ารายการส่งประเภทต่อ (แก้จากหน้ารายการต้องไม่เปลี่ยนโบนัสกลับเป็นเงินเดือน)", () => {
    const w = buildWalletModel({ name: "GAME", month: "2026-11", transactions: [], settlements: [], walletItems: [{ id: "a", type: "income", amount: 1, date: "2026-11-02", desc: "เงินเดือน", category: "bonus" }] });
    assert.equal(incomeKindOf(w.items[0]), "bonus");
});

test("ปฏิทินบิลไม่นับรายรับทุกเดือน", () => {
    const s = buildBillSchedule({ me: "GAME", month: "2026-11", today: "2026-11-13", personal: [
        { id: "p1", type: "income", desc: "เงินเดือน", amount: 40000, billingDay: 25, active: true },
        { id: "p2", type: "expense", desc: "Netflix", amount: 199, billingDay: 5, active: true }
    ] });
    assert.deepEqual(s.items.map((x) => x.desc), ["Netflix"]);
});

test("wallet-add รายรับทุกเดือน: สร้างแม่แบบ type income พร้อมประเภท แล้ว cron ลงให้เดือนถัดไป", async () => {
    const { db, call } = setup();
    const r = await call({ action: "wallet-add", type: "income", amount: 40000, desc: "เงินเดือน", category: "salary", date: "2026-11-25", recurring: true, every: 3 });
    assert.equal(r.body.status, "saved");
    const [tpl] = db.all("wallet_templates");
    assert.equal(tpl.type, "income");
    assert.equal(tpl.category, "salary");
    assert.equal(tpl.every, 1, "รายรับทำซ้ำได้แค่ทุกเดือน");
    assert.equal(tpl.billingDay, 25);
    await createWalletSubscriptionJob({ db: {}, fs: db.fs, now: () => new Date("2026-12-01T03:00:00Z") })();
    const made = db.all("wallet_entries").find((x) => x.month === "2026-12");
    assert.equal(made.type, "income");
    assert.equal(made.category, "salary");
    assert.equal(made.date, "2026-12-25");
});

test("wallet-update: เปลี่ยนประเภทรายรับได้ ค่าผิดถูกปฏิเสธ และแม่แบบเปลี่ยนตาม", async () => {
    const { db, call } = setup();
    const r = await call({ action: "wallet-add", type: "income", amount: 40000, desc: "เงินเดือน", date: "2026-11-25", recurring: true });
    const id = r.body.id;
    const bad = await call({ action: "wallet-update", id, category: "lottery" });
    assert.equal(bad.statusCode, 400);
    const ok = await call({ action: "wallet-update", id, category: "side" });
    assert.equal(ok.body.status, "saved");
    assert.equal(db.all("wallet_entries")[0].category, "side");
    assert.equal(db.all("wallet_templates")[0].category, "side");
    const list = await call({ action: "wallet-template-list" });
    assert.equal(list.body.items[0].type, "income");
});

test("เงินเดือนลงย้อนหลังของปีนี้: ข้ามเดือนที่มีแล้ว ปรับวันสิ้นเดือน และ cron ไม่ลงซ้ำ", async () => {
    const { db, call } = setup();
    db.seed("wallet_entries", "old", { ownerName: "GAME", payer: "GAME", type: "income", amount: 47897, date: "2026-10-30", month: "2026-10", desc: "เงินเดือน", timestamp: 1 });
    db.seed("wallet_entries", "bonus", { ownerName: "GAME", payer: "GAME", type: "income", amount: 9, date: "2026-02-01", month: "2026-02", desc: "โบนัส", category: "bonus", timestamp: 1 });
    const back = Array.from({ length: 11 }, (_, i) => `2026-${String(i + 1).padStart(2, "0")}`);
    const r = await call({ action: "wallet-add", type: "income", amount: 40000, desc: "เงินเดือน", category: "salary", date: "2026-11-30", recurring: true, backfill: back });
    assert.equal(r.body.status, "saved");
    assert.equal(r.body.months.length, 10, "พ.ย. + ม.ค.-ก.ย. (ต.ค. มีแล้ว)");
    const mine = db.all("wallet_entries").filter((x) => x.templateId);
    assert.equal(mine.length, 10);
    assert.equal(mine.filter((x) => x.month === "2026-10").length, 0);
    assert.equal(mine.find((x) => x.month === "2026-02").date, "2026-02-28");
    assert.equal(db.count("wallet_templates"), 1);
    const again = await createWalletSubscriptionJob({ db: {}, fs: db.fs, now: () => new Date(NOV13) })();
    assert.equal(again.created, 0);
});

test("ลงย้อนหลัง: ปฏิเสธเดือนอนาคต ปีก่อน และรายรับที่ไม่ใช่เงินเดือน", async () => {
    const { db, call } = setup();
    const base = { action: "wallet-add", type: "income", amount: 1, desc: "เงินเดือน", category: "salary", date: "2026-11-05", recurring: true };
    for (const x of [{ backfill: ["2026-12"] }, { backfill: ["2025-12"] }, { backfill: "2026-01" }, { backfill: ["2026-01"], category: "side" }]) {
        assert.equal((await call({ ...base, ...x })).statusCode, 400);
    }
    assert.equal(db.count("wallet_templates") + db.count("wallet_entries"), 0);
});

test("ปรับเงินเดือน: ย้อนหลังแก้เฉพาะตั้งแต่เดือนที่เลือก", async () => {
    const { db, call } = setup();
    await call({ action: "wallet-add", type: "income", amount: 40000, desc: "เงินเดือน", date: "2026-11-05", recurring: true, backfill: ["2026-09", "2026-10"] });
    const [tpl] = (await call({ action: "wallet-template-list" })).body.items;
    const r = await call({ action: "income-raise", id: tpl.id, amount: 43000, from: "2026-10" });
    assert.equal(r.body.updated, 2);
    const amt = Object.fromEntries(db.all("wallet_entries").map((x) => [x.month, x.amount]));
    assert.deepEqual(amt, { "2026-09": 40000, "2026-10": 43000, "2026-11": 43000 });
    assert.equal(db.all("wallet_templates")[0].amount, 43000);
});

test("ปรับเงินเดือนล่วงหน้า: เดือนนี้ยอดเดิม เดือนหน้า cron ใช้ยอดใหม่และใช้ต่อไป", async () => {
    const { db, call } = setup();
    await call({ action: "wallet-add", type: "income", amount: 40000, desc: "เงินเดือน", date: "2026-11-05", recurring: true });
    const id = (await call({ action: "wallet-template-list" })).body.items[0].id;
    assert.equal((await call({ action: "income-raise", id, amount: 43000, from: "2026-12" })).body.status, "saved");
    assert.equal(db.all("wallet_entries")[0].amount, 40000);
    for (const d of ["2026-12-01T03:00:00Z", "2027-01-01T03:00:00Z"]) await createWalletSubscriptionJob({ db: {}, fs: db.fs, now: () => new Date(d) })();
    const amt = Object.fromEntries(db.all("wallet_entries").map((x) => [x.month, x.amount]));
    assert.deepEqual(amt, { "2026-11": 40000, "2026-12": 43000, "2027-01": 43000 });
    assert.equal(db.all("wallet_templates")[0].nextFrom, null);
    for (const x of [{ amount: 0, from: "2026-11" }, { amount: 5, from: "2027-01" }, { amount: 5, from: "x" }, { answer: "maybe" }]) assert.equal((await call({ action: "income-raise", id, ...x })).statusCode, 400);
});

test("ปรับเงินเดือนของคนอื่นไม่ได้", async () => {
    const { db, call } = setup();
    db.seed("wallet_templates", "t9", { ownerName: "CARE", type: "income", desc: "เงินเดือน", amount: 1, active: true });
    assert.equal((await call({ action: "income-raise", id: "t9", amount: 5, from: "2026-11" })).statusCode, 403);
    assert.equal(db.all("wallet_templates")[0].amount, 1);
});

test("ถามปรับเงินเดือนตั้งแต่ มี.ค. จนกว่าจะตอบ", async () => {
    const t = { type: "income", category: "salary", active: true, createdAt: "2026-12-22T00:00:00Z" };
    assert.equal(raiseDue(t, "2027-02-28"), false);
    assert.equal(raiseDue(t, "2027-03-01"), true);
    assert.equal(raiseDue(t, "2027-07-01"), true);
    assert.equal(raiseDue({ ...t, raiseYear: "2027" }, "2027-03-01"), false);
    assert.equal(raiseDue({ ...t, raiseYear: "2027" }, "2028-03-01"), true);
    assert.equal(raiseDue({ ...t, raiseAsk: "2027-04" }, "2027-03-20"), false);
    assert.equal(raiseDue({ ...t, raiseAsk: "2027-04" }, "2027-04-01"), true);
    assert.equal(raiseDue({ ...t, createdAt: "2027-03-02T00:00:00Z" }, "2027-05-01"), false);
    assert.equal(raiseDue({ ...t, category: "side" }, "2027-03-01"), false);
    assert.equal(raiseDue({ ...t, active: false }, "2027-03-01"), false);

    const { db, call } = setup(Date.parse("2027-03-01T03:00:00Z"));
    db.seed("wallet_templates", "t1", { ...t, ownerName: "GAME", desc: "เงินเดือน", amount: 40000 });
    const ask = async () => (await call({ action: "wallet-template-list" })).body.items[0].askRaise;
    assert.equal(await ask(), true);
    await call({ action: "income-raise", id: "t1", answer: "later" });
    assert.equal(await ask(), false);
    assert.equal(db.all("wallet_templates")[0].raiseAsk, "2027-04");
    await call({ action: "income-raise", id: "t1", answer: "no" });
    assert.equal(db.all("wallet_templates")[0].raiseYear, "2027");
});

test("LINE ถามปรับเงินเดือน: 1-3 มี.ค. คนละครั้งเดียว ส่งพลาดลองใหม่วันถัดไป", async () => {
    const db = createFakeFirestore();
    db.seed("members", "a", { name: "GAME" });
    db.seed("members", "b", { name: "GAME", lineUserId: "U_me" });
    const t = { type: "income", category: "salary", active: true, createdAt: "2026-12-22T00:00:00Z", desc: "เงินเดือน", amount: 40000 };
    db.seed("wallet_templates", "t1", { ...t, ownerName: "GAME" });
    db.seed("wallet_templates", "t2", { ...t, ownerName: "GAME" });
    db.seed("wallet_templates", "t3", { ...t, ownerName: "CARE" });
    const calls = [];
    let ok = false;
    const run = (day) => createRaiseReminderJob({ db: {}, fs: db.fs, env: { LINE_CHANNEL_ACCESS_TOKEN: "x" }, now: () => Date.parse(day + "T03:00:00Z"), fetchFn: async (_u, o) => { calls.push(JSON.parse(o.body)); return { ok }; } })();
    assert.equal((await run("2027-02-28")).status, "not_due");
    assert.equal((await run("2027-03-01")).status, "partial");
    ok = true;
    const r = await run("2027-03-02");
    assert.deepEqual([r.sent, r.skipped], [["GAME"], ["CARE"]]);
    await run("2027-03-03");
    assert.equal(calls.length, 2);
    assert.equal(calls[1].to, "U_me");
    assert.ok(!calls[1].messages[0].altText.includes("40"), "ไม่มียอดในข้อความแจ้งเตือนหน้าจอล็อก");
});

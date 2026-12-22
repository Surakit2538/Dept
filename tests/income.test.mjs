// รายรับใหม่: ประเภท (lib/income-kinds.mjs), งบแนะนำไม่รวมโบนัส, รายรับทุกเดือน (แม่แบบ + cron), แก้ประเภท
import test from "node:test";
import assert from "node:assert/strict";
import { guessIncomeKind, incomeKindOf, countsInBudget } from "../lib/income-kinds.mjs";
import { buildWalletEntry } from "../lib/wallet-service.mjs";
import { createShortcutHandler } from "../lib/shortcut-service.mjs";
import { createWalletSubscriptionJob } from "../lib/subscriptions.mjs";
import { buildHomeModel, buildBudgetModel, buildIncomeModel, buildBillSchedule, buildWalletModel } from "../web/src/model.js";
import { createFakeFirestore, createFakeRes } from "./fake-firestore.mjs";

const NOV13 = Date.parse("2026-11-13T05:00:00Z");

function setup() {
    const db = createFakeFirestore();
    db.seed("members", "me", { name: "GAME", lineUserId: "U_me" });
    const handler = createShortcutHandler({
        db: {}, fs: db.fs,
        verifyDeviceToken: async () => ({ authenticated: true, memberId: "me", name: "GAME" }),
        env: {}, fetchFn: async () => ({ ok: true }), now: () => NOV13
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

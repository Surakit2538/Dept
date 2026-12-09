// สรุปเชิงลึก (web/src/model.js buildInsightModel): ยอดตรงกับหน้าแรก เทียบช่วงเดียวกันของเดือนก่อน คาดการณ์ ร้านที่จ่ายบ่อย
import test from "node:test";
import assert from "node:assert/strict";
import { buildInsightModel, buildHomeModel, buildBudgetModel } from "../web/src/model.js";

const members = ["GAME", "CARE"];
const tx = [
    // พ.ย. (เดือนก่อน)
    { id: "p1", date: "2026-11-03", payer: "GAME", amount: 200, splits: { GAME: 100, CARE: 100 }, icon: "fa-utensils", desc: "ชาบู" },
    { id: "p2", date: "2026-11-20", payer: "GAME", amount: 1000, splits: { GAME: 500, CARE: 500 }, icon: "fa-utensils", desc: "หมูกระทะ" },
    // ธ.ค. (เดือนนี้)
    { id: "c1", date: "2026-12-02", payer: "CARE", amount: 300, splits: { GAME: 150, CARE: 150 }, icon: "fa-utensils", desc: "ชาบู" },
    { id: "c2", date: "2026-12-05", payer: "CARE", amount: 100, splits: { CARE: 100 }, icon: "fa-car", desc: "ไม่ใช่ของฉัน" }
];
const wallet = [
    { id: "w1", type: "expense", amount: 60, date: "2026-11-04", desc: "Grab", icon: "fa-car" },
    { id: "w2", type: "expense", amount: 80, date: "2026-12-01", desc: "Grab", icon: "fa-car" },
    { id: "w3", type: "expense", amount: 70, date: "2026-12-06", desc: "grab ", icon: "fa-car" },
    { id: "w4", type: "income", amount: 5000, date: "2026-12-01", desc: "เงินเดือน" }
];

test("ยอดรวมของเดือนตรงกับยอดใช้ไปบนหน้าแรก (ส่วนของฉันในกลุ่ม + ส่วนตัว ไม่นับรายรับ)", () => {
    const i = buildInsightModel({ name: "game", month: "2026-12", today: "2026-12-09", transactions: tx, walletItems: wallet });
    const h = buildHomeModel({ name: "game", month: "2026-12", today: "2026-12-09", members, transactions: tx, settlements: [], walletItems: wallet });
    assert.equal(i.totalSat, h.spentSat);
    assert.equal(i.totalSat, 30000);
    assert.equal(i.count, 3);
    assert.equal(i.elapsed, 9);
    assert.equal(i.daily.length, 31);
    assert.equal(i.daily.filter((d) => d.future).length, 22);
    assert.ok(i.daily[8].today);
    assert.equal(i.avgSat, Math.round(30000 / 9));
    assert.equal(i.zeroDays, 6);
});

test("เดือนนี้เทียบกับช่วงวันเดียวกันของเดือนก่อน (ไม่นับวันที่ 20 พ.ย.)", () => {
    const i = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-09", transactions: tx, walletItems: wallet });
    assert.equal(i.compare.prevSat, 16000); // 100 + 60
    assert.equal(i.compare.label, "ช่วงเดียวกันของ พ.ย.");
    assert.equal(i.compare.pct, 88); // (300-160)/160
    const food = i.catDeltas.find((c) => c.key === "food");
    assert.equal(food.diffSat, 5000);
});

test("เดือนที่จบแล้วเทียบทั้งเดือน ไม่มีคาดการณ์ · ข้อมูลเดือนก่อนยังไม่มา = ยังไม่เทียบ", () => {
    const i = buildInsightModel({ name: "GAME", month: "2026-12", today: "2027-01-05", transactions: tx, walletItems: wallet });
    assert.equal(i.isNow, false);
    assert.equal(i.compare.prevSat, 66000);
    assert.equal(i.compare.label, "พ.ย.");
    assert.equal(i.forecast, null);
    const j = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-09", transactions: tx, walletItems: wallet, prevReady: false });
    assert.equal(j.compare, null);
    assert.deepEqual(j.catDeltas, []);
});

test("คาดการณ์สิ้นเดือนเทียบงบ และร้านที่จ่ายบ่อย (ชื่อเดียวกันไม่สนตัวพิมพ์)", () => {
    const h = buildHomeModel({ name: "GAME", month: "2026-12", today: "2026-12-09", members, transactions: tx, settlements: [], walletItems: wallet });
    const bm = buildBudgetModel({ budget: { total: 500, cats: {} }, months: {}, goals: [] }, h, "2026-12-09");
    const i = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-09", transactions: tx, walletItems: wallet, bm });
    assert.equal(i.forecast.sat, Math.round((30000 / 9) * 31));
    assert.equal(i.forecast.budgetSat, 50000);
    assert.equal(i.forecast.over, true);
    assert.equal(i.shops.length, 1);
    assert.equal(i.shops[0].name, "Grab");
    assert.equal(i.shops[0].count, 2);
    assert.equal(i.shops[0].sat, 15000);
    const early = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-02", transactions: tx, walletItems: wallet });
    assert.equal(early.forecast, null, "ผ่านมาไม่ถึง 3 วัน ยังไม่คาดการณ์");
});

test("ข้อสังเกต: วันในสัปดาห์ที่ใช้มากผิดปกติ และรายการใหญ่", () => {
    const many = [];
    for (let d = 1; d <= 28; d++) {
        const sat = new Date(Date.UTC(2026, 10, d)).getUTCDay() === 6 ? 900 : 100; // เสาร์ 900 วันอื่น 100
        many.push({ id: "x" + d, type: "expense", amount: sat, date: `2026-11-${String(d).padStart(2, "0")}`, desc: "ร้าน" + d, icon: "fa-utensils" });
    }
    const i = buildInsightModel({ name: "GAME", month: "2026-11", today: "2026-12-09", transactions: [], walletItems: many });
    assert.ok(i.notes.some((n) => /^วันเสาร์ใช้มากกว่าวันอื่นเฉลี่ย \d+ เท่า$/.test(n)), i.notes.join(" | "));
    const big = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-09", transactions: tx, walletItems: wallet });
    assert.ok(big.notes.some((n) => n.includes("รายการใหญ่สุด ชาบู")));
});

test("คาดการณ์ไม่นับรายการก้อนใหญ่ครั้งเดียว (ค่าห้อง) และมียอดสะสมรายวันสำหรับกราฟเส้น", () => {
    const w = [
        { type: "expense", amount: 8000, date: "2026-12-01", desc: "ค่าห้อง", icon: "fa-house" },
        { type: "expense", amount: 100, date: "2026-12-02", desc: "ข้าว", icon: "fa-utensils" },
        { type: "expense", amount: 120, date: "2026-12-03", desc: "ข้าว", icon: "fa-utensils" },
        { type: "expense", amount: 80, date: "2026-12-05", desc: "กาแฟ", icon: "fa-mug-hot" },
        { type: "expense", amount: 60, date: "2026-12-10", desc: "ขนม", icon: "fa-utensils" },
        { type: "expense", amount: 500, date: "2026-11-15", desc: "ข้าว", icon: "fa-utensils" }
    ];
    const i = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-10", transactions: [], walletItems: w });
    assert.equal(i.forecast.oneOffSat, 800000);
    assert.deepEqual(i.forecast.oneOffs, [{ desc: "ค่าห้อง", sat: 800000 }]);
    assert.equal(i.forecast.rateSat, 3600); // (100+120+80+60)/10 วัน
    assert.equal(i.forecast.sat, 836000 + 3600 * 21);
    assert.equal(i.cum.length, 10);
    assert.equal(i.cum[0], 800000);
    assert.equal(i.cum[9], 836000);
    assert.equal(i.prevCum.length, 30);
    assert.equal(i.prevCum[29], 50000);
    const noPrev = buildInsightModel({ name: "GAME", month: "2026-12", today: "2026-12-10", transactions: [], walletItems: w, prevReady: false });
    assert.equal(noPrev.prevCum, null);
});

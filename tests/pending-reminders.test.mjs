// เตือนรายการบันทึกอัตโนมัติที่ยังไม่ยืนยันทาง LINE
import test from "node:test";
import assert from "node:assert/strict";
import fs from "node:fs";
import { createPendingReminderJob, pendingDue } from "../lib/pending-reminders.mjs";
import { buildPendingSummaryCard } from "../lib/line-cards.mjs";
import { handleWalletAction, parsePostback } from "../lib/line-report.mjs";
import { createShortcutHandler } from "../lib/shortcut-service.mjs";
import { buildProfiles } from "../lib/member-profiles.mjs";
import { createFakeFirestore, createFakeRes } from "./fake-firestore.mjs";

const at = (s) => Date.parse(`${s}:00+07:00`);
const entry = (ownerName, when, more = {}) => ({ ownerName, type: "expense", amount: 100, desc: "7-Eleven", date: when.slice(0, 10), source: "ios_auto", unconfirmed: true, timestamp: at(when), ...more });

function setup({ quota = null } = {}) {
    const db = createFakeFirestore();
    db.seed("members", "g", { name: "GAME", lineUserId: "U_game" });
    db.seed("members", "c", { name: "CARE", lineUserId: "U_care" });
    db.seed("members", "b", { name: "BEN" });
    const pushed = [];
    const state = { ok: true };
    const fetchFn = async (url, o) => {
        if (url.endsWith("/quota")) return { ok: Boolean(quota), json: async () => ({ type: "limited", value: quota.limit }) };
        if (url.endsWith("/consumption")) return { ok: Boolean(quota), json: async () => ({ totalUsage: quota.used }) };
        pushed.push(JSON.parse(o.body));
        return { ok: state.ok };
    };
    const run = (when, env = { LINE_CHANNEL_ACCESS_TOKEN: "x" }) => createPendingReminderJob({ db: {}, fs: db.fs, env, fetchFn, now: () => at(when) })();
    const read = async (col, id) => { const s = await db.fs.getDoc(db.fs.doc({}, col, id)); return s.exists() ? s.data() : undefined; };
    return { db, pushed, run, state, read };
}

test("pendingDue: รอข้ามวัน เตือนเมื่อมีรายการใหม่ และซ้ำเมื่อครบ 7 วัน", () => {
    const now = at("2026-12-24T10:00");
    assert.equal(pendingDue([at("2026-12-24T09:00")], 0, now), false, "เพิ่งบันทึกวันนี้ รอพรุ่งนี้");
    assert.equal(pendingDue([at("2026-12-23T23:59")], 0, now), true);
    assert.equal(pendingDue([at("2026-12-22T12:00")], at("2026-12-23T10:00"), now), false, "เตือนรายการนี้ไปแล้ว");
    assert.equal(pendingDue([at("2026-12-23T10:30")], at("2026-12-23T10:00"), now), true, "เข้ามาหลังเตือนเมื่อวาน");
    assert.equal(pendingDue([at("2026-12-10T12:00")], at("2026-12-18T10:00"), now), false);
    assert.equal(pendingDue([at("2026-12-10T12:00")], at("2026-12-17T10:40"), now), true, "ครบ 7 วันนับตามวันที่ ไม่ใช่ชั่วโมง");
    assert.equal(pendingDue([], 0, now), false);
});

test("ส่งคนละ 1 ข้อความ เห็นเฉพาะของตัวเอง ไม่ส่งซ้ำวันถัดไป", async () => {
    const { db, pushed, run } = setup();
    db.seed("wallet_entries", "a", entry("GAME", "2026-12-23T08:00", { desc: "BTS" }));
    db.seed("wallet_entries", "b", entry("GAME", "2026-12-23T18:00", { desc: "LINE MAN" }));
    db.seed("wallet_entries", "c", entry("CARE", "2026-12-23T12:00", { desc: "ของ CARE" }));
    db.seed("wallet_entries", "d", entry("BEN", "2026-12-23T12:00"));
    db.seed("wallet_entries", "e", entry("GAME", "2026-12-23T12:00", { unconfirmed: false, desc: "ยืนยันแล้ว" }));
    const r = await run("2026-12-24T10:00");
    assert.deepEqual([r.sent, r.skipped], [["GAME", "CARE"], ["BEN"]]);
    assert.deepEqual(pushed.map((p) => p.to), ["U_game", "U_care"]);
    const j = JSON.stringify(pushed[0]);
    assert.ok(j.includes("LINE MAN") && j.includes("BTS") && !j.includes("ของ CARE") && !j.includes("ยืนยันแล้ว"));
    assert.deepEqual((await run("2026-12-25T10:00")).sent, []);
    db.seed("wallet_entries", "f", entry("CARE", "2026-12-25T12:00"));
    assert.deepEqual((await run("2026-12-26T10:00")).sent, ["CARE"]);
    assert.deepEqual((await run("2026-12-31T10:00")).sent, ["GAME"], "ค้างครบ 7 วัน");
});

test("ปิดสวิตช์แล้วไม่ส่ง · ส่งไม่สำเร็จไม่จด ลองใหม่วันถัดไป · dry run ไม่ส่งไม่จด", async () => {
    const { db, pushed, run, state, read } = setup();
    db.seed("members", "c", { name: "CARE", lineUserId: "U_care", pendingAlerts: false });
    db.seed("wallet_entries", "a", entry("GAME", "2026-12-23T08:00"));
    db.seed("wallet_entries", "c", entry("CARE", "2026-12-23T12:00"));
    assert.deepEqual((await run("2026-12-24T10:00", { REMINDER_DRY_RUN: "1" })).sent, ["GAME"]);
    assert.equal(pushed.length, 0);
    state.ok = false;
    const bad = await run("2026-12-24T10:00");
    assert.deepEqual([bad.status, bad.failed], ["partial", ["GAME"]]);
    assert.equal(await read("job_logs", "pending_sent"), undefined);
    state.ok = true;
    assert.deepEqual((await run("2026-12-25T10:00")).sent, ["GAME"]);
});

test("โควต้า LINE เหลือไม่ถึง 20% หยุดส่ง และนับลดระหว่างส่ง", async () => {
    const seed = (db) => { db.seed("wallet_entries", "a", entry("GAME", "2026-12-23T08:00")); db.seed("wallet_entries", "c", entry("CARE", "2026-12-23T12:00")); };
    const full = setup({ quota: { limit: 300, used: 240 } });
    seed(full.db);
    assert.deepEqual((await full.run("2026-12-24T10:00")).skipped, ["GAME", "CARE"]);
    assert.equal(full.pushed.length, 0);
    const one = setup({ quota: { limit: 300, used: 239 } });
    seed(one.db);
    const r = await one.run("2026-12-24T10:00");
    assert.deepEqual([r.sent, r.skipped], [["GAME"], ["CARE"]]);
});

test("การ์ด: ไม่บอกยอดบนหน้าจอล็อก ไม่มี emoji สีจาก tokens และบอกจำนวนที่ไม่ได้แสดง", () => {
    const items = Array.from({ length: 11 }, (_, i) => ({ id: "x" + i, desc: "ร้าน " + i, amount: 10.5, type: "expense", when: "เมื่อวาน 08:00", source: "สลิป", catKey: "food", at: 1000 - i }));
    const three = buildPendingSummaryCard({ items: items.slice(0, 3) });
    const j3 = JSON.stringify(three);
    assert.ok(!three.altText.includes("฿") && three.altText.includes("3 รายการ"));
    assert.ok(j3.includes("3 รายการ ฿31.50") && j3.includes("ถูกต้องทั้งหมด (3)") && j3.includes("w:okr:998:1000"));
    const many = JSON.stringify(buildPendingSummaryCard({ items }));
    assert.ok(many.includes("และอีก 3 รายการ") && many.includes("ถูกต้อง 8 รายการนี้") && many.includes("w:okr:993:1000") && !many.includes("ร้าน 8"));
    const mixed = JSON.stringify(buildPendingSummaryCard({ items: [items[0], { ...items[1], type: "income" }] }));
    assert.ok(mixed.includes('"2 รายการ"') && mixed.includes("+฿10.50"));
    const tokens = JSON.parse(fs.readFileSync(new URL("../design/tokens.json", import.meta.url), "utf8"));
    const ok = new Set(Object.values(tokens.color.light).map((v) => String(v).toLowerCase()));
    for (const hex of many.match(/#[0-9a-fA-F]{6}/g)) assert.ok(ok.has(hex.toLowerCase()), hex);
    assert.ok(!/\p{Extended_Pictographic}/u.test(many));
});

test("ถูกต้องทั้งหมด: ยืนยันเฉพาะรายการในการ์ด ของตัวเอง รายการที่เข้ามาทีหลังยังรออยู่", async () => {
    const { db, pushed, run, read } = setup();
    db.seed("wallet_entries", "a", entry("GAME", "2026-12-23T08:00"));
    db.seed("wallet_entries", "b", entry("GAME", "2026-12-23T18:00"));
    db.seed("wallet_entries", "c", entry("CARE", "2026-12-23T12:00", { ownerName: "CARE" }));
    await run("2026-12-24T10:00");
    db.seed("wallet_entries", "late", entry("GAME", "2026-12-24T10:05"));
    const data = JSON.stringify(pushed[0]).match(/w:okr:\d+:\d+/)[0];
    const press = () => handleWalletAction({ db: {}, fs: db.fs, memberName: "GAME", cmd: parsePostback(data), now: at("2026-12-24T10:10") });
    const r = await press();
    assert.match(r.altText, /ยืนยันแล้ว 2 รายการ/);
    assert.match(r.altText, /ยังรอยืนยันอีก 1 รายการ/);
    assert.deepEqual([(await read("wallet_entries", "a")).unconfirmed, (await read("wallet_entries", "b")).unconfirmed, (await read("wallet_entries", "late")).unconfirmed, (await read("wallet_entries", "c")).unconfirmed], [false, false, true, true]);
    assert.match((await press()).altText, /ยืนยันไปแล้ว/, "กดซ้ำไม่ยืนยันรายการอื่น");
    assert.equal(parsePostback("w:okr:1:x").action, "unknown");
});

test("สวิตช์: แก้เฉพาะของตัวเอง ทุกเอกสารชื่อเดียวกัน และค่าเริ่มต้นคือเปิด", async () => {
    const { db, read } = setup();
    db.seed("members", "g2", { name: "game" });
    const handler = createShortcutHandler({ db: {}, fs: db.fs, verifyDeviceToken: async () => ({ authenticated: true, memberId: "g", name: "GAME" }), env: {}, fetchFn: async () => ({ ok: true }), now: () => at("2026-12-24T10:00") });
    const call = async (body) => { const res = createFakeRes(); await handler({ method: "POST", headers: { authorization: "Bearer x" }, body: { action: "pending-alerts", ...body } }, res); return res; };
    assert.equal((await call({ on: "no" })).statusCode, 400);
    assert.equal((await call({ on: false })).statusCode, 200);
    assert.deepEqual([(await read("members", "g")).pendingAlerts, (await read("members", "g2")).pendingAlerts, (await read("members", "c")).pendingAlerts], [false, false, undefined]);
    const p = buildProfiles([{ id: "1", data: { name: "GAME", pendingAlerts: false } }, { id: "2", data: { name: "GAME" } }, { id: "3", data: { name: "CARE" } }]);
    assert.deepEqual(p.map((x) => x.pendingAlerts), [false, true]);
});

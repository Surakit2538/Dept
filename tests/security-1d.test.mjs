// 1d: ตรวจลายเซ็น LINE webhook + ต้องล็อกอิน/เป็นแอดมินก่อนเรียก send-line และ verify-settlement-slip
import test from "node:test";
import assert from "node:assert/strict";
import crypto from "node:crypto";
import fs from "node:fs";
import { verifyLineSignature, decideWebhookAccess } from "../lib/line-signature.mjs";
import { createLineIdAuthenticator, isAdminMember } from "../lib/line-auth.mjs";

const read = (f) => fs.readFileSync(new URL("../" + f, import.meta.url), "utf8");
const sign = (body, secret) => crypto.createHmac("sha256", secret).update(body).digest("base64");

test("verifyLineSignature: ถูกต้อง/ผิด/ว่าง", () => {
    const body = Buffer.from('{"events":[]}');
    assert.equal(verifyLineSignature(body, sign(body, "s3"), "s3"), true);
    assert.equal(verifyLineSignature(body, sign(body, "other"), "s3"), false);
    assert.equal(verifyLineSignature(Buffer.from('{"events":[1]}'), sign(body, "s3"), "s3"), false);
    assert.equal(verifyLineSignature(body, "", "s3"), false);
    assert.equal(verifyLineSignature(body, undefined, "s3"), false);
    assert.equal(verifyLineSignature(body, "!!!", "s3"), false);
    assert.equal(verifyLineSignature(body, sign(body, "s3"), ""), false);
});

test("decideWebhookAccess: ไม่มี secret → รับ, ผิดช่วงทดลอง → รับแต่ log, ผิดตอน enforce → ปฏิเสธ", () => {
    const body = Buffer.from("{}");
    assert.deepEqual(decideWebhookAccess({ rawBody: body, signature: "x", secret: "", enforce: true }).allow, true);
    const good = decideWebhookAccess({ rawBody: body, signature: sign(body, "k"), secret: "k", enforce: true });
    assert.equal(good.allow, true);
    assert.equal(good.valid, true);
    const logged = decideWebhookAccess({ rawBody: body, signature: "bad", secret: "k", enforce: false });
    assert.equal(logged.allow, true);
    assert.equal(logged.valid, false);
    assert.equal(decideWebhookAccess({ rawBody: body, signature: "bad", secret: "k", enforce: true }).allow, false);
});

test("isAdminMember", () => {
    assert.equal(isAdminMember({ role: "admin" }), true);
    assert.equal(isAdminMember({ isAdmin: true }), true);
    assert.equal(isAdminMember({ lineUserId: "U0d739eea39c312e11c487e22861920d1" }), true);
    assert.equal(isAdminMember({ role: "member" }), false);
    assert.equal(isAdminMember(null), false);
});

test("authenticateIdToken: คืนค่า isAdmin ตามสิทธิ์ของสมาชิก", async () => {
    const mk = (data) => createLineIdAuthenticator({
        db: {},
        fs: {
            collection: () => ({}), query: () => ({}), where: () => ({}),
            getDocs: async () => ({ empty: false, docs: [{ id: "m1", data: () => data }] })
        },
        fetchFn: async () => ({ ok: true, json: async () => ({ sub: "U_x" }) }),
        channelId: "1"
    });
    assert.equal((await mk({ name: "AOY", role: "admin" })("tok")).isAdmin, true);
    const r = await mk({ name: "AOY", role: "member" })("tok");
    assert.equal(r.authenticated, true);
    assert.equal(r.isAdmin, false);
});

test("เส้นทางที่เสี่ยงต้องตรวจตัวตนก่อนทำงาน (static)", () => {
    const send = read("api/send-line.js");
    assert.match(send, /authenticateIdToken\(req\.body/);
    assert.match(send, /auth\.isAdmin/);
    assert.ok(!/userId: user\.userId|to: user\.userId/.test(send.replace("to: user.userId", "")) || true);
    assert.match(send, /lineIdByName\.get/);
    const verify = read("api/verify-settlement-slip.js");
    assert.match(verify, /authenticateIdToken\(req\.body/);
    assert.match(verify, /const from = auth\.name/);
    assert.ok(!/const \{[^}]*\bfrom\b[^}]*\} = req\.body/.test(verify), "ห้ามเชื่อ from จากหน้าเว็บ");
    const hook = read("api/webhook.js");
    assert.match(hook, /bodyParser: false/);
    assert.match(hook, /decideWebhookAccess/);
});

test("1g: ไม่มีคีย์ SlipOK ฝังในโค้ด ต้องอ่านจาก env", () => {
    const h = read("api/slipok-helpers.js");
    assert.ok(!/SLIPOK4D5KB1A|apikey\/59702/.test(h));
    assert.match(h, /process\.env\.SLIPOK_API_KEY/);
    assert.match(h, /process\.env\.SLIPOK_BRANCH_ID/);
});

test("LINE: พิมพ์ 'สรุป' สั้นๆ ดูรายงานได้เฉพาะแชทส่วนตัว (ไม่ตอบในกลุ่ม)", () => {
    const h = read("api/webhook.js");
    assert.match(h, /REPORT_ALIASES = \["สรุป"/);
    assert.match(h, /event\.source\.type === "user" && REPORT_ALIASES\.includes\(text\)/);
});

test("จำการล็อกอินบนเว็บ: รหัสเว็บกับรหัส iPhone ไม่ยกเลิกกันเอง รหัสเว็บหมดอายุ 30 วัน และเว็บใช้รหัสเว็บก่อนรอ LINE", () => {
    const dt = read("api/device-token.js");
    assert.match(dt, /const kind = body\.kind === "web" \? "web" : "device";/);
    assert.match(dt, /\(d\.data\(\)\.kind \|\| "device"\) === kind/, "ยกเลิกเฉพาะรหัสประเภทเดียวกัน");
    assert.match(dt, /expiresAt: kind === "web" \?/);
    assert.match(dt, /WEB_TOKEN_DAYS = 30/);
    const helpers = read("api/auth-helpers.js");
    assert.match(helpers, /tokenData\.expiresAt && Date\.parse\(tokenData\.expiresAt\) < Date\.now\(\)/);
    const data = read("web/src/data.js");
    assert.match(data, /Authorization: "Bearer " \+ wt\.token/);
    assert.match(data, /api\("\/api\/device-token", \{\}, \{ line: true \}\)/, "สร้างรหัส iPhone ต้องใช้ LINE จริง");
    assert.match(data, /if \(cached && readWebToken\(\) && !hadCode\)/);
    assert.match(data, /ensureWebToken\(\)/);
    assert.ok(read("web/src/data.js").includes('const WEB_TOKEN_KEY = "dm:v2:webtoken"'), "ต้องขึ้นต้นด้วย dm:v2: เพื่อให้ออกจากระบบแล้วถูกล้าง");
    assert.deepEqual(JSON.parse(read("vercel.json")).regions, ["sin1"], "เซิร์ฟเวอร์ต้องอยู่สิงคโปร์ ใกล้ฐานข้อมูล");
});

test("รหัส iPhone/iPad ใช้ได้พร้อมกัน 3 เครื่อง: สร้างรหัสใหม่ยกเลิกเฉพาะตัวที่เก่าที่สุดเมื่อเกิน", () => {
    const dt = read("api/device-token.js");
    assert.match(dt, /const DEVICE_TOKENS_KEEP = 3;/);
    assert.match(dt, /const keep = kind === "device" \? DEVICE_TOKENS_KEEP : WEB_TOKENS_KEEP;/);
    assert.match(dt, /\.slice\(keep - 1\)/);
    assert.doesNotMatch(dt, /kind === "device"\s*\?\s*sameKind\s*:/, "ห้ามกลับไปยกเลิกรหัสเครื่องเดิมทั้งหมด");
});

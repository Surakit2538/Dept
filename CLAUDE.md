# Dept Money: คู่มือสำหรับ Claude (อ่านก่อนทำงานทุกครั้ง)

อัปเดต 30 พ.ย. 2569 · เว็บ https://dept-game.vercel.app · repo `Surakit2538/Dept` (`main`, push แล้ว Vercel deploy เอง) · รายละเอียดเต็มใน `HANDOVER_NOTES.md` (อ่านเมื่อต้องการ ไม่ต้องอ่านทั้งไฟล์) · **ไฟล์นี้ต้องสั้น: จบงานเพิ่มแค่บรรทัดเดียวในหัวข้อ 6 รายละเอียดใส่ HANDOVER_NOTES.md หัวข้อ 14**

## 1. โปรเจกต์
แอปเคลียร์หนี้และรายจ่ายของกลุ่มเพื่อน (ไม่เกิน 20 คน) ล็อกอิน LINE (LIFF `2008948704-db2goT00`), Firestore, Vercel Hobby, บอท LINE, สคริปต์ iPhone (Scriptable + Shortcuts) เว็บเดียวที่ `/` (ไฟล์จริง `/app/`)

## 2. เจ้าของ (สำคัญ)
- ไม่ใช่สายเทคนิค **ตอบไทยทั้งหมด** สั้น ระบุชื่อปุ่มจริง บอกตรงๆ ว่ายังไม่ได้ลองอะไร
- ทดสอบบน iPhone/LINE/Chrome จริงแล้วส่งภาพหน้าจอ อ่านภาพละเอียด · ไม่ชอบ: ข้อมูลแน่น, หลายขั้นตอน, **emoji**, ของบนเครื่องเยอะจนงง (ชอบติดตั้งด้วย installer ตัวเดียว)
- พิมพ์ "สอบถามก่อน/อย่าเพิ่งแก้" = เสนอทางเลือกก่อน ลงมือเมื่อเขาบอก "ทำเลย"
- **push:** ถามทุกครั้ง (หรือเขาบอก "push เลย/commit push ได้เลย" เป็นรายครั้ง) commit ลงท้าย `Co-Authored-By:` ตามที่ระบบสั่ง
- จบงานสรุปไทย: ทำอะไร, เทสต์ผ่านเท่าไร, ยังไม่ได้ลองอะไร, ให้เขาทำอะไรต่อ

## 3. ข้อจำกัดแข็ง
1. **Vercel Hobby 12 functions ครบแล้ว** ห้ามเพิ่มไฟล์ใน `api/` ใช้ `action` ใน `lib/shortcut-service.mjs` · cron มี 2 งาน (วันที่ 1 บิลรายเดือน+ล้างข้อมูลเก่า, `send-reminders` ทุกวัน 10:00: เตือนบัตรทุกวัน + เตือนหนี้เฉพาะวันที่ 1 ยอดเดือนที่เพิ่งปิด)
2. `lib/*.mjs` ห้าม import npm (ชั้นฐานข้อมูลอยู่ `api/auth-helpers.js`)
3. ไฟล์รากเปิดสาธารณะ ห้ามใส่ความลับ (`*.md` อยู่ใน `.vercelignore` แล้ว)
4. Firestore ฟรี 50,000 อ่าน/วัน อย่าอ่านทั้งคอลเลกชัน
5. ฟรีทั้งหมด ห้ามเสนอของเสียเงินโดยไม่บอก · ห้าม emoji · สีจาก `design/tokens.json` เท่านั้น

## 4. คำสั่ง
```bash
npm test                          # ราก ต้องผ่านก่อน commit (ตอนนี้ 473 เคส, เทสต์ที่อ่านไฟล์ต้องไม่สนใจ CRLF เพราะเครื่องเจ้าของเป็น Windows) ไฟล์เทสต์ใหม่ต้องเพิ่มชื่อใน package.json
cd web && npm run build && cd ..  # แก้ web/ แล้วต้อง build และ commit app/ ด้วย
```
พรีวิว: `preview_start` ชื่อ `dept-web-preview` → `http://localhost:5199/app/preview.html#wallet` (ข้อมูลจำลอง) `?form=bill|expense`, `?choose=1`, `?state=loader` (ตัวโหลด), `?as=CARE` (มุมมองคนอื่น) · มือถือ `resize_window mobile` แล้วคืน desktop · เจ้าของอาจล็อกอินเว็บจริงในแท็บไว้ให้ทดสอบ (ใช้รายการทดสอบแล้วลบทิ้ง ห้ามสร้างบิลหารจริง) · Vercel project `prj_Fpp9zYAIxBLFBfBgpr8N87W932xt` team `team_PafVGKnzY7uArq1JGveKUosB`

## 5. กับดัก
- แก้ไฟล์: bash heredoc ยาวๆ มักแยกคำสั่งพัง และ backslash คู่ถูกลดเหลือตัวเดียว → ใช้ Write/Edit หรือเขียนสคริปต์ Node ลงไฟล์ (regex ใช้ literal/`.source`/`String.raw`) แล้ว `node --check` + เทสต์ · ไฟล์ผสม LF/CRLF รักษาแบบเดิม
- `Lazy` ใน `web/src/ui.jsx` ต้องเช็กชื่อคอมโพเนนต์ · แกนคำนวณเงินอยู่ `lib/ledger.mjs` ที่เดียว
- `buildWalletModel` (model.js) เลือกฟิลด์ส่งต่อเอง เพิ่มฟิลด์ใหม่ในกระเป๋าต้องเพิ่มที่นี่ด้วย (เคยทำป้ายยังไม่ยืนยันหาย)
- สคริปต์ `scriptable/*.js` แก้แล้วขยับ `SCRIPT_VERSION` · DeptAuto ต้องตรงกับ `LATEST_AUTO_VERSION` ใน `lib/shortcut-service.mjs` (เครื่องรุ่นเก่าจะเด้งเตือนให้รัน DeptInstaller เอง)
- ลิงก์ที่ส่งใน LINE/แจ้งเตือนใช้ LIFF `https://liff.line.me/2008948704-db2goT00#...` (ล็อกอินเงียบ)
- ล็อกอินเว็บ: หลังล็อกอิน LINE เว็บขอ "รหัสเว็บ" (`device_tokens` `kind:"web"` 30 วัน, localStorage `dm:v2:webtoken`) `api()` ส่ง Bearer ทันที · รหัส iPhone กับรหัสเว็บไม่ยกเลิกกัน · functions อยู่ `sin1` (Firestore อยู่เอเชีย) ห้ามเอาออก
- ล้างข้อมูลเก่า (`lib/cleanup.mjs`) ลบถาวร เก็บ 12 เดือน เดือนที่ยังมีหนี้ค้างไม่ลบ (`CLEANUP_DRY_RUN=1` นับดูเฉยๆ)

## 6. สถานะตอนนี้ (รายละเอียดทุกฟีเจอร์: `HANDOVER_NOTES.md` หัวข้อ 14 อ่านเฉพาะส่วนที่ต้องแก้)
ทำแล้ว push แล้ว: ดีไซน์โคบอลต์/ทานตะวัน (สีจาก tokens เท่านั้น), ปฏิทินบิล, รอบบิลบัตรเครดิต (สวิตช์รายคน `members.cardAlerts`), รายการเป็นรอบ (`lib/recurrence.mjs`), หมวด 40 หมวด (`CATEGORY_LIST` ใน lib/categories.mjs ที่เดียว), ซ่อนข้อมูลจริง (`lib/privacy.mjs` เปิดอยู่: แต่ละคนเห็นเฉพาะบิลที่ตัวเองอยู่ใน `people`), ปิดเดือน (`lib/month-lock.mjs`), งบ+เป้า+เป้าแชร์ (`lib/budget.mjs`, `lib/shared-goals.mjs`), จ่ายจากบัญชี/บัตร (`lib/pay-from.mjs`), แก้คนหาร, หารตามรายการใบเสร็จ (Gemini เฉพาะคนที่เปิด `members.receiptScan`), การ์ดเตือนยอดค้างมีใบ "ยอดนี้มาจากอะไร" (`oweBreakdown` ledger.mjs, ลิงก์เว็บ `#list=YYYY-MM`, ไม่นับบิลจ่ายเองหารเอง), ส่งสลิป = ปุ่มใต้แชต `SLIP_CHIP` (cameraRoll) ไม่มีปุ่มในการ์ด, เว็บกัน iPhone เลื่อนซ้ายขวา (`html, body { overflow-x: clip }`)
- iPhone: DeptAuto 2.3.2 (ไม่เปิดกล่องซ้อน: ลบไม่ถามซ้ำ แจ้งผลเป็นแจ้งเตือน, แจ้งเตือนบัตร `lib/card-alert.mjs` ก่อนอ่านสลิป, บันทึกเป็น `unconfirmed`, แตะแจ้งเตือน = `scriptable:///run/DeptAuto?edit=<id>`), Widget 4.0.0, จำชื่อร้านที่แก้ `lib/learned-names.mjs`
- เว็บล็อกอิน: LINE -> บัตรผ่าน Firebase จากเซิร์ฟเวอร์ (`lib/member-login.mjs`) ทุกคำสั่ง Firestore รอ `fbGate` · คนใหม่ผู้ดูแลต้องเพิ่มก่อน · **แก้ปุ่มที่เขียน Firestore ต้องแก้ `firestore.rules` + เทสต์ emulator `tests/rules/` (ต้องมี Java) และเจ้าของต้อง Publish กฎเอง** (`FIRESTORE_RULES_ROLLOUT.md`)
- เครื่องที่ต่อ Firestore ไม่ได้: `data.js` สลับ long polling เอง + รายชื่อสำรองจาก action `member-list`
- บิลหาร "จ่ายจาก" (14 ธ.ค. push แล้ว 2d53c75): แถวเดียวกับรายจ่ายส่วนตัว โชว์เมื่อฉันเป็นคนจ่าย เลือกได้แค่ตอนบันทึก ป้ายเห็นเฉพาะคนจ่าย ยอดบัตรนับเต็มบิล (`card-service.mjs` loadItems อ่าน transactions `cardId in`)
- สรุปเชิงลึก (9 ธ.ค.): แถว "ดูสรุปเชิงลึก" ท้ายการ์ด "ใช้ไปกับอะไร" หน้าแรก (แบบ B ไม่ซ้ำหน้าแรก) -> `InsightSheet` (`web/src/insight.jsx`, ตรรกะ `buildInsightModel` model.js) · รหัส iPhone/iPad ใช้พร้อมกันได้ 3 เครื่อง (`DEVICE_TOKENS_KEEP` api/device-token.js)
- รายรับใหม่ (21 ธ.ค. push แล้ว ad66109): ชิปรายรับ -> หน้ารายรับ (`web/src/income.jsx`), ประเภท `lib/income-kinds.mjs`, เงินเดือนทุกเดือน (แม่แบบ type income), งบแนะนำไม่รวมโบนัส, การ์ดรายปีแบบ A
- เงินเดือน (22 ธ.ค. push แล้ว f981963): ลงย้อนหลังทั้งปี, ปรับเงินเดือนตั้งแต่เดือนที่เลือก, การ์ด + LINE ถามปรับเงินเดือน 1 มี.ค. (`raiseDue` income-kinds.mjs, `lib/raise-reminders.mjs`)
- แก้ไขบิลทุกช่อง (22 ธ.ค. **commit แล้ว ยังไม่ push, กฎยังไม่ Publish: ต้อง push ก่อนแล้วค่อย Publish**): กติกา `lib/bill-edit.mjs` (action `bill-lock`/`bill-edit`/`bill-delete`) คนบันทึก/คนจ่ายแก้ได้จนกว่าคนในบิลจะโอนของเดือนนั้น ผู้ดูแลหลักแก้ได้เสมอแต่ต้องยืนยัน ผู้ดูแลคนอื่นแก้บิลคนอื่นไม่ได้แล้ว

## 7. รอเจ้าของทดสอบ
- iPhone: DeptInstaller 2.3.0 กล่องแก้ไข (แตะแจ้งเตือน), หารกับเพื่อนเปิดเว็บ, ร้านเดิมได้ชื่อที่แก้, Widget 4.0.0, อีเมลอัตโนมัติ
- ใบเสร็จจริง (หารตามรายการ) · (1 ธ.ค. เช็กแล้ว 14 ธ.ค.: เตือนหนี้ส่ง 4 คน บิลรายเดือน 8 รายการ เตือนบัตรทำงานทุกวัน) · บิลหาร "จ่ายจาก" + ตัวกรองบัตรรวมบิลหาร

## 8. ยังไม่ได้ทำ
- ลิงก์ iCloud คำสั่งลัด "Dept บันทึก" (รอเจ้าของส่งมา ใส่ `ICLOUD_URL` ท้าย `shortcut-guide.html`) · การ์ดถาม "ได้ใช้ไหม" ในปฏิทินบิล (เจ้าของยังไม่ตอบ)
- ไอเดียที่ยังไม่วิเคราะห์ (ห้ามลงมือก่อนถาม + เช็กโควต้าฟรี): ตรวจ subscription ซ้ำ, สรุปเชิงลึก/รายสัปดาห์, แนบรูป/แท็ก, หารตามสัดส่วน/ทริป, นำเข้า CSV/PDF, ลดหย่อนภาษี/แต้มบัตร, หลายสกุลเงิน
- อ่านสลิปผิด: ขอข้อความจริงมาทำเทสต์ (`lib/slip-core.mjs`)

## 9. เจ้าของตัดสินใจแล้ว (อย่าเสนอซ้ำ)
- แผนโอนแบบหักลบทั้งกลุ่ม โอนน้อยครั้งที่สุด (`buildSettlementPlan`) ไม่เปลี่ยนเป็นโอนตรงตัวรายคู่ (30 พ.ย.)
- ไม่ทำ: สำรองข้อมูล, เปลี่ยนรหัส SlipOK, ลบ `dbMode`, ttb/UOB อีเมล, บอทตอบยอดในกลุ่ม LINE
- ฟีเจอร์ใหม่ทุกอันต้องมี mockup ให้เลือกก่อน (Artifact) · ห้ามสร้างบิลหารจริงตอนทดสอบ

## 10. แผนที่ไฟล์
`web/src/` (Preact): `main.jsx` แอป+ลิงก์ deep, `data.js` ฐานข้อมูล/API/ล็อกอิน, `model.js` ตรรกะ, `pages/*` (Home, List, Clear, Me) · `app/` ผล build · `lib/` ตรรกะเซิร์ฟเวอร์ (`ledger.mjs` แกนเงิน, `line-cards.mjs` การ์ด LINE, `line-report.mjs` บอท, `reminders.mjs` cron เตือน) · `api/` 12 ฟังก์ชัน · `scriptable/` · `tests/`

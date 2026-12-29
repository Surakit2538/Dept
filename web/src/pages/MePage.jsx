// ฉัน: โปรไฟล์ (ชื่อจริง พร้อมเพย์) แผนเดือนนี้ (งบ + เงินเก็บ) เป้าเก็บเงิน ตั้งค่า iPhone ผู้ดูแล ออกจากระบบ
import { useState, useEffect } from "preact/hooks";
import { Icon } from "../icons.jsx";
import { Avatar, SectionTitle, Sheet, Lazy } from "../ui.jsx";
import { validPromptpay, maskPromptpay } from "../model.js";
import { saveMyProfile, logout, loadAdminStatus, sendGroupSummary, remindAllDebtors, backfillPeople, checkPrivacyIndexes, setPrivacyHide, setPendingAlerts } from "../data.js";

const TH_M = ["ม.ค.", "ก.พ.", "มี.ค.", "เม.ย.", "พ.ค.", "มิ.ย.", "ก.ค.", "ส.ค.", "ก.ย.", "ต.ค.", "พ.ย.", "ธ.ค."];
const dShort = (iso) => { const d = String(iso || "").slice(0, 10); return /^\d{4}-\d{2}-\d{2}$/.test(d) ? `${Number(d.slice(8, 10))} ${TH_M[Number(d.slice(5, 7)) - 1]}` : ""; };
const mShort = (m) => (/^\d{4}-\d{2}$/.test(m || "") ? TH_M[Number(m.slice(5, 7)) - 1] : "");
// เดือนที่เพิ่งปิด (บอทเตือนยอดของเดือนนี้ทุกวันที่ 1)
const lastMonth = () => { const n = new Date(Date.now() + 7 * 3600 * 1000); const y = n.getUTCFullYear(); const m = n.getUTCMonth(); return m === 0 ? `${y - 1}-12` : `${y}-${String(m).padStart(2, "0")}`; };

/** ปุ่มแถวที่ต้องกดยืนยันก่อนทำ (ส่งข้อความเข้า LINE) */
function ConfirmRow({ icon, title, sub, confirmText, run, onToast }) {
    const [state, setState] = useState("idle"); // idle | confirm | busy
    useEffect(() => { if (state !== "confirm") return undefined; const t = setTimeout(() => setState("idle"), 6000); return () => clearTimeout(t); }, [state]);
    async function go() {
        setState("busy");
        try { onToast(await run()); } catch (ex) { onToast(ex.message); }
        setState("idle");
    }
    return (
        <div class="opt-row as-div">
            <span class="ico"><Icon name={icon} /></span>
            <span><b>{title}</b><small>{state === "confirm" ? confirmText : sub}</small></span>
            {state === "idle"
                ? <button type="button" class="btn sm ghost" onClick={() => setState("confirm")}>ส่ง</button>
                : <span class="confirm">
                    <button type="button" class="btn sm" disabled={state === "busy"} onClick={go}>{state === "busy" ? "กำลังส่ง" : "ส่งเลย"}</button>
                    {state !== "busy" && <button type="button" class="btn sm ghost" onClick={() => setState("idle")}>ยกเลิก</button>}
                </span>}
        </div>
    );
}

/** สถานะงานอัตโนมัติ (อ่าน 4 เอกสาร เฉพาะตอนเปิดแท็บ ฉัน ของผู้ดูแล) */
/** สวิตช์เตือนรายการบันทึกอัตโนมัติที่ยังไม่ยืนยันทาง LINE (ของตัวเอง) */
function PendingSwitch({ initial, save, onChanged, onToast }) {
    const [on, setOn] = useState(initial);
    const [busy, setBusy] = useState(false);
    useEffect(() => setOn(initial), [initial]);
    async function flip() {
        const v = !on;
        setBusy(true);
        try { await save(v); setOn(v); onToast(v ? "เปิดเตือนรายการรอยืนยันแล้ว" : "ปิดเตือนรายการรอยืนยันแล้ว"); onChanged(); } catch (ex) { onToast(ex.message); }
        setBusy(false);
    }
    return (
        <div class="opt-row as-div">
            <span class="ico"><Icon name="bell" /></span>
            <span><b>เตือนรายการรอยืนยันทาง LINE</b><small>ส่งตอนเช้าเมื่อมีรายการบันทึกอัตโนมัติที่ยังไม่ยืนยัน</small></span>
            <label class="cc-switch"><input type="checkbox" role="switch" aria-label="เตือนรายการรอยืนยันทาง LINE" checked={on} disabled={busy} onChange={flip} /><span class="sw" aria-hidden="true" /></label>
        </div>
    );
}

function JobStatus() {
    const [st, setSt] = useState(undefined);
    useEffect(() => { loadAdminStatus().then(setSt).catch(() => setSt(null)); }, []);
    if (st === undefined) return <div class="jobst"><b>งานอัตโนมัติ</b><p class="lbl">กำลังโหลด</p></div>;
    if (!st) return null;
    const row = (label, val, ok) => <div class="jobst-r"><span>{label}</span><b class={ok ? "ok" : ""}>{val}</b></div>;
    return (
        <div class="jobst" aria-label="สถานะงานอัตโนมัติ">
            <b>งานอัตโนมัติ</b>
            {row(st.debt ? (st.debt.manual ? `เตือนหนี้ (กดเอง) ${dShort(st.debt.at)}` : `เตือนหนี้ยอด ${mShort(st.debt.month)}`) : "เตือนหนี้วันที่ 1", st.debt ? (st.debt.status === "partial" ? `ส่งได้ ${st.debt.sentCount} คน (มีบางคนไม่สำเร็จ)` : `ส่งแล้ว ${st.debt.sentCount} คน`) : "ยังไม่มีบันทึก", Boolean(st.debt && st.debt.status !== "partial"))}
            {row(st.subs ? `สร้างบิลรายเดือน 1 ${mShort(st.subs.month)}` : "สร้างบิลรายเดือนวันที่ 1", st.subs ? `${st.subs.created} รายการ` : "ยังไม่มีบันทึก", Boolean(st.subs))}
            {row(st.cards ? `เตือนบัตรเครดิต ${dShort(st.cards.date)}` : "เตือนบัตรเครดิต (ทุกวัน 10 โมง)", st.cards ? (st.cards.sent ? `ส่งแล้ว ${st.cards.sent} ใบ` : "ไม่มีบัตรที่ต้องเตือน") : "ยังไม่มีบันทึก", Boolean(st.cards))}
        </div>
    );
}
/**
 * ผู้ดูแลหลัก: ซ่อนข้อมูลของคนอื่น (สมาชิกเห็นเฉพาะบิลที่ตัวเองจ่ายหรือหาร)
 * เริ่มซ่อน = เติมป้ายชื่อในข้อมูลเก่า -> ตรวจดัชนี (ยังไม่มีให้กดลิงก์สร้าง) -> เปิดสวิตช์ที่เซิร์ฟเวอร์
 */
export function PrivacyBox({ me, privacy, seeAll, onSeeAll, onPrivacy, onToast }) {
    const [step, setStep] = useState(""); // "" | ข้อความระหว่างทำ
    const [idx, setIdx] = useState(null); // ผลตรวจดัชนีที่ยังไม่ผ่าน
    const [askOff, setAskOff] = useState(false);
    async function start() {
        try {
            setStep("กำลังเติมป้ายชื่อในข้อมูลเก่า");
            const b = await backfillPeople();
            if (!b.done) { onToast("เติมป้ายยังไม่ครบ กด เริ่มซ่อน อีกครั้ง"); setStep(""); return; }
            setStep("กำลังตรวจดัชนี");
            const r = await checkPrivacyIndexes(me);
            const bad = r.filter((x) => !x.ok);
            if (bad.length) { setIdx(bad); setStep(""); return; }
            setIdx(null);
            setStep("กำลังเปิดซ่อน");
            onToast(await setPrivacyHide(true));
            onPrivacy(true);
        } catch (ex) { onToast(ex.message); }
        setStep("");
    }
    async function off() {
        setStep("กำลังปิดซ่อน");
        try { onToast(await setPrivacyHide(false)); onPrivacy(false); } catch (ex) { onToast(ex.message); }
        setAskOff(false);
        setStep("");
    }
    if (!privacy.hide) {
        return (
            <div class="privbox" aria-label="ซ่อนข้อมูลของคนอื่น">
                <div class="opt-row as-div">
                    <span class="ico"><Icon name="shield" /></span>
                    <span><b>ซ่อนข้อมูลของคนอื่น</b><small>{step || "ตอนนี้ทุกคนเห็นบิลของทั้งกลุ่ม เปิดแล้วแต่ละคนเห็นเฉพาะบิลที่ตัวเองจ่ายหรือหาร (คุณดูได้ทั้งหมด)"}</small></span>
                    <button type="button" class="btn sm" disabled={Boolean(step)} onClick={start}>{step ? "รอสักครู่" : idx ? "ตรวจอีกครั้ง" : "เริ่มซ่อน"}</button>
                </div>
                {idx && (
                    <div class="jobst">
                        <b>ต้องสร้างดัชนีก่อน ({idx.length} อัน)</b>
                        <p class="lbl">กดปุ่ม สร้าง ทีละอัน ในหน้า Firebase ที่เปิดขึ้นมากด Save รอจนขึ้น Enabled (2-5 นาที) แล้วกลับมากด ตรวจอีกครั้ง</p>
                        {idx.map((x) => (
                            <div class="jobst-r" key={x.key}><span>ดัชนีของ{x.label}</span>
                                {x.link ? <a class="btn sm ghost" href={x.link} target="_blank" rel="noopener">สร้าง</a> : <b>{x.error || "ตรวจไม่ได้"}</b>}
                            </div>
                        ))}
                    </div>
                )}
            </div>
        );
    }
    return (
        <div class="privbox" aria-label="ซ่อนข้อมูลของคนอื่น">
            <div class="jobst">
                <b>ซ่อนข้อมูลของคนอื่น: เปิดอยู่</b>
                <p class="lbl">สมาชิกเห็นเฉพาะบิลและการโอนที่ตัวเองเกี่ยวข้อง</p>
                <p class="lbl">ถ้ายังไม่ได้ Publish กฎใหม่ใน Firebase ให้ทำครั้งเดียว ถึงจะซ่อนจริงในฐานข้อมูล</p>
            </div>
            <label class="cc-switch">
                <input type="checkbox" role="switch" checked={seeAll} onChange={() => onSeeAll(!seeAll)} />
                <span class="sw" aria-hidden="true" />
                <span>ดูข้อมูลของทุกคน (เฉพาะคุณ)</span>
            </label>
            {askOff ? (
                <div class="opt-row as-div">
                    <span class="ico"><Icon name="alert" /></span>
                    <span><b>ปิดซ่อนใช่ไหม</b><small>ทุกคนจะกลับมาเห็นบิลของทั้งกลุ่มเหมือนเดิม</small></span>
                    <span class="confirm">
                        <button type="button" class="btn sm" disabled={Boolean(step)} onClick={off}>{step ? "รอสักครู่" : "ปิดซ่อน"}</button>
                        {!step && <button type="button" class="btn sm ghost" onClick={() => setAskOff(false)}>ยกเลิก</button>}
                    </span>
                </div>
            ) : <button type="button" class="btn sm ghost privoff" onClick={() => setAskOff(true)}>ปิดซ่อน</button>}
        </div>
    );
}

import { PlanCard, GoalStack } from "../plan.jsx";
import { CardWallet } from "../cards.jsx";

function EditProfileSheet({ realName, promptpay, onSave, onClose, busy, msg, setRealName, setPromptpay }) {
    return (
        <Sheet title="แก้ไขข้อมูลส่วนตัว" onClose={onClose}>
            <form onSubmit={onSave}>
                <div class="field">
                    <label for="me-real">ชื่อจริงภาษาไทย</label>
                    <input id="me-real" type="text" maxLength={80} autocomplete="name" aria-describedby="me-real-h" placeholder="เช่น สมชาย ใจดี" value={realName} onInput={(e) => setRealName(e.currentTarget.value)} />
                    <small id="me-real-h">ใช้เทียบกับชื่อบนสลิป เพื่อแยกรายรับออกจากเพื่อนโอนคืนหนี้</small>
                </div>
                <div class="field">
                    <label for="me-pp">พร้อมเพย์</label>
                    <input id="me-pp" class="num" type="text" inputmode="numeric" autocomplete="off" aria-describedby="me-pp-h" placeholder="เบอร์มือถือ 10 หลัก หรือบัตรประชาชน 13 หลัก" value={promptpay} onInput={(e) => setPromptpay(e.currentTarget.value)} />
                    <small id="me-pp-h">ใช้สร้าง QR ให้เพื่อนโอนเงินคืนคุณ</small>
                </div>
                {msg && <p class={`msg ${msg.ok ? "ok" : ""}`} role={msg.ok ? "status" : "alert"}>{msg.text}</p>}
                <button type="submit" class="btn block" disabled={busy}>{busy ? "กำลังบันทึก" : "บันทึกข้อมูล"}</button>
            </form>
        </Sheet>
    );
}

export function MePage({ auth, profiles, onSaved, onRefresh, onMembers, onToast, transactions = [], onDataChanged = () => {}, bm = null, onBudget = () => {}, onGoalAdd = () => {}, onGoalMove = () => {}, onGoalEdit = () => {}, onGoalShared = () => {}, cards = null, onCardSlip = () => {}, privacy = null, seeAll = false, onSeeAll = () => {}, onPrivacy = () => {}, onCardAdd = () => {}, onCardOpen = () => {}, savePending = setPendingAlerts }) {
    const mine = (profiles || []).find((p) => p.id === auth.user.memberId) || (profiles || []).find((p) => p.name === auth.user.name) || {};
    const [realName, setRealName] = useState("");
    const [promptpay, setPromptpay] = useState("");
    const [msg, setMsg] = useState(null);
    const [busy, setBusy] = useState(false);
    const [editOpen, setEditOpen] = useState(false);
    const [iphone, setIphone] = useState(false);
    const [members, setMembers] = useState(false);
    const [tools, setTools] = useState(false);
    useEffect(() => { setRealName(mine.realName || ""); setPromptpay(mine.promptpay || ""); }, [mine.id, mine.realName, mine.promptpay]);

    async function save(e) {
        e.preventDefault();
        setMsg(null);
        const rn = realName.trim();
        const pp = promptpay.trim() ? validPromptpay(promptpay) : "";
        if (rn && !/[ก-๙a-zA-Z]/.test(rn)) return setMsg({ ok: false, text: "ชื่อจริงไม่ถูกต้อง" });
        if (promptpay.trim() && !pp) return setMsg({ ok: false, text: "พร้อมเพย์ต้องเป็นเบอร์มือถือ 10 หลัก หรือเลขบัตรประชาชน 13 หลัก" });
        setBusy(true);
        try {
            await saveMyProfile(auth.user.memberId, { realName: rn, promptpay: pp });
            setMsg({ ok: true, text: "บันทึกแล้ว" });
            if (onToast) onToast("บันทึกข้อมูลส่วนตัวแล้ว");
            onSaved();
            setEditOpen(false);
        } catch (ex) {
            setMsg({ ok: false, text: ex.message });
        }
        setBusy(false);
    }

    return (
        <div class="home-grid">
            <div class="col">
                <section class="card profile">
                    <div class="who-big">
                        <Avatar name={auth.user.name} pictureUrl={auth.user.pictureUrl || mine.pictureUrl} size="xl" />
                        <div>
                            <h2>{auth.user.name}</h2>
                            <span class="tag-role">{auth.user.isAdmin ? "ผู้ดูแล" : "สมาชิก"}</span>
                        </div>
                    </div>

                    <div class="info-cards">
                        <button type="button" class="info-card" title="ใช้เทียบกับชื่อบนสลิปโอนเงิน" onClick={() => { setMsg(null); setEditOpen(true); }}>
                            <span class="info-card-label">ชื่อจริงภาษาไทย</span>
                            <span class={`info-card-val ${mine.realName ? "" : "placeholder"}`}>{mine.realName || "ยังไม่ได้กรอก"}</span>
                            <span class="info-card-act"><Icon name="pencil" size={14} /></span>
                        </button>
                        <button type="button" class="info-card" title="ใช้สร้าง QR ให้เพื่อนโอนเงินคืน" onClick={() => { setMsg(null); setEditOpen(true); }}>
                            <span class="info-card-label">พร้อมเพย์</span>
                            <span class={`info-card-val num ${validPromptpay(mine.promptpay) ? "" : "placeholder"}`}>{validPromptpay(mine.promptpay) ? maskPromptpay(mine.promptpay) : "ยังไม่ได้ตั้ง"}</span>
                            <span class="info-card-act"><Icon name="pencil" size={14} /></span>
                        </button>
                    </div>
                </section>
                {bm ? <PlanCard bm={bm} onBudget={onBudget} /> : <section class="card plan-card skel" aria-busy="true"><p class="lbl">กำลังโหลดแผนเดือนนี้</p></section>}
                {cards && cards.enabled && <CardWallet cards={cards.cards} slips={cards.slips} onSlip={onCardSlip} onAdd={onCardAdd} onOpen={onCardOpen} />}
            </div>
            <div class="col">
                {bm && <GoalStack goals={bm.goals} month={bm.month} onAdd={onGoalAdd} onMove={onGoalMove} onEdit={onGoalEdit} onShared={onGoalShared} pictures={Object.fromEntries((profiles || []).map((p) => [p.name, p.pictureUrl]))} />}
                <section class="card">
                    <SectionTitle icon="sliders" title="ตั้งค่า" />
                    <button type="button" class="opt-row" onClick={() => setIphone(true)}><span class="ico"><Icon name="qr" /></span><span><b>ตั้งค่า iPhone</b><small>คัดลอกสคริปต์ติดตั้ง Widget และสแกนสลิปอัตโนมัติ</small></span><Icon name="right" size={16} class="mute" /></button>
                    <PendingSwitch initial={mine.pendingAlerts !== false} save={savePending} onChanged={onMembers || (() => {})} onToast={onToast || (() => {})} />
                    <button type="button" class="opt-row" onClick={onRefresh}><span class="ico"><Icon name="swap" /></span><span><b>โหลดข้อมูลใหม่</b><small>ใช้เมื่อตัวเลขดูไม่อัปเดต</small></span></button>
                </section>
                {auth.user.isAdmin && (
                    <section class="card">
                        <SectionTitle icon="lock" title="สำหรับผู้ดูแล" />
                        <button type="button" class="opt-row" onClick={() => setMembers(true)}><span class="ico"><Icon name="people" /></span><span><b>จัดการสมาชิก</b><small>เพิ่มชื่อ แก้ชื่อจริง/พร้อมเพย์ ตั้งแอดมิน ลบ</small></span><Icon name="right" size={16} class="mute" /></button>
                        <button type="button" class="opt-row" onClick={() => setTools(true)}><span class="ico"><Icon name="chart" /></span><span><b>จัดการข้อมูล</b><small>ส่งออกไฟล์ CSV และลบข้อมูลทั้งเดือน</small></span><Icon name="right" size={16} class="mute" /></button>
                        <ConfirmRow icon="plane" title="ส่งสรุปยอดเข้ากลุ่ม LINE" sub={'การ์ด "ใครต้องโอนให้ใคร" ของเดือนนี้ ไปที่กลุ่ม'} confirmText="ส่งการ์ดเข้ากลุ่ม LINE ตอนนี้ใช่ไหม" run={sendGroupSummary} onToast={onToast} />
                        <ConfirmRow icon="bell" title="เตือนทุกคนที่ค้าง" sub={`ยอดเดือน ${mShort(lastMonth())} ที่ปิดแล้ว (เลือกเดือนอื่นได้ในหน้าเคลียร์เงิน)`} confirmText={`ส่ง LINE เตือนทุกคนที่ยังค้างยอดเดือน ${mShort(lastMonth())} ใช่ไหม`} run={() => remindAllDebtors(lastMonth())} onToast={onToast} />
                        <JobStatus />
                        {privacy && privacy.super && <PrivacyBox me={auth.user.name} privacy={privacy} seeAll={seeAll} onSeeAll={onSeeAll} onPrivacy={onPrivacy} onToast={onToast} />}
                    </section>
                )}
                <button type="button" class="btn ghost block logout" onClick={logout}><Icon name="close" size={16} />ออกจากระบบ</button>
            </div>
        {editOpen && (
            <EditProfileSheet
                realName={realName}
                promptpay={promptpay}
                onSave={save}
                onClose={() => setEditOpen(false)}
                busy={busy}
                msg={msg}
                setRealName={setRealName}
                setPromptpay={setPromptpay}
            />
        )}
        {tools && <Lazy load={() => import("../datatools.jsx")} name="DataToolsSheet" transactions={transactions} onClose={() => setTools(false)} onToast={onToast} onChanged={onDataChanged} />}
        {members && <Lazy load={() => import("../members.jsx")} name="MembersSheet" profiles={profiles} me={auth.user.name} onClose={() => setMembers(false)} onChanged={onMembers} onToast={onToast} />}
        {iphone && <Lazy load={() => import("../iphone.jsx")} name="IphoneSheet" onClose={() => setIphone(false)} />}
        </div>
    );
}

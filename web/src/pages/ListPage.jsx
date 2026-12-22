// รายการ: รวมบิลหารกับเพื่อน + รายรับรายจ่ายส่วนตัว ไว้แท็บเดียว (เดิมแยกเป็นหน้าบิลกับหน้ากระเป๋า)
// มีค้นหา ตัวกรอง (ทั้งหมด/บิลกลุ่ม/ส่วนตัว/รายรับ) บิลที่ฉันเกี่ยวข้อง เลือกหลายรายการ แก้ไข/ลบ ยืนยันรายการอัตโนมัติ จัดหมวดให้ และรายการที่ทำซ้ำทุกเดือน
import { useState, useEffect } from "preact/hooks";
import { Icon, iconFor, ItemIcon } from "../icons.jsx";
import { SectionTitle, DeleteButton, Lazy, Collapsible, DateTile, PayerAv as Payer, PayFlow as Flow } from "../ui.jsx";
import { baht, monthShort, guessBillIcon, freqLabel, canEditBill } from "../model.js";
import { YearBars, MonthStrip } from "../freq.jsx";
import { PayTag, PayBadge, payKeyFor, payInfo } from "../payfrom.jsx";
import {
    deleteBills, updateBillIcons, loadTemplates, stopTemplate,
    deleteWalletEntry, deleteWalletEntries, loadWalletTemplates, stopWalletTemplate, categorizeWalletEntries, confirmWalletEntries
} from "../data.js";
import { SelectRow, BulkBar } from "../bulk.jsx";
import { faOf, hasCategory } from "../cats.jsx";

const FILTERS = [["all", "ทั้งหมด"], ["group", "บิลกลุ่ม"], ["personal", "ส่วนตัว"], ["income", "รายรับ"]];
/** ป้ายบอกว่าเป็นบิลกลุ่ม รายจ่ายส่วนตัว หรือรายรับ (ทุกแถวมี จะได้แยกออกทันที) */
const KindTag = ({ kind }) => <span class={`kind k-${kind}`}>{kind === "group" ? "กลุ่ม" : kind === "income" ? "รายรับ" : "ส่วนตัว"}</span>;

/** แถบสีน้ำเงินซ้ายสุดของแถว มีคำว่า "รายเดือน" ตั้งแนวตั้ง (เฉพาะรายการรายเดือน) */
const MonthlyBar = ({ label = "รายเดือน", round = false }) => <span class={`mbar ${round ? "round" : ""}`} aria-label={label}><b aria-hidden="true">{label}</b></span>;

const dayLabel = (d) => `${Number(d.slice(8, 10))} ${monthShort(d.slice(0, 7))}`;

/** แถวสองบรรทัด: ชื่อ + ยอด / รายละเอียดสั้นๆ + ปุ่มแก้ไข ลบ */
function RowBody({ lead, title, value, tone = "", sub, badge = null, actions = null, monthly = false }) {
    return (
        <>
            {monthly && <MonthlyBar />}
            {lead}
            <div class="lr-b">
                <div class="lr-1"><span class="t">{title}</span>{badge}<span class={`num v ${tone}`}>{value}</span></div>
                <div class="lr-2"><span class="s">{sub}</span>{actions && <span class="lr-acts">{actions}</span>}</div>
            </div>
        </>
    );
}

function BillRow({ b, pictures = {}, cards = [], canEdit, canDelete = canEdit, onDeleted, onError, onEdit, onView, onHistory, onLocked, selecting, picked, onToggle }) {
    const monthly = b.type === "subscription";
    const name = b.desc || "ไม่ระบุ";
    const has = b.myShareSat > 0;
    const title = <>{name}<em class="t-note"> &middot; {has ? <>บิล <span class="num">{baht(b.amountSat / 100, { decimals: 2 })}</span></> : "ไม่มีส่วนของฉัน"}</em></>;
    // ป้ายจ่ายจาก: เห็นเฉพาะคนจ่าย (บัตรของเพื่อนไม่ต้องรู้)
    const sub = <><KindTag kind="group" /><Flow payer={b.payer} people={b.people} pictures={pictures} />{b.iPaid && payKeyFor(b, cards) && <PayTag it={b} cards={cards} />}</>;
    const lead = <ItemIcon desc={b.desc} name={iconFor(b.icon)} />;
    const badge = b.type === "installment" ? <span class="tag">ผ่อน</span> : null;
    const value = baht((has ? b.myShareSat : b.amountSat) / 100, { decimals: 2 });
    const tone = has ? "pay" : "mute";
    const cls = monthly ? "bill monthly" : "bill";
    if (selecting && canEdit) return <SelectRow cls={cls} picked={picked} label={name} onToggle={onToggle}><RowBody lead={lead} title={title} value={value} tone={tone} sub={sub} badge={badge} monthly={monthly} /></SelectRow>;
    if (selecting) return <li class={`row ${cls} dim`} aria-disabled="true"><RowBody lead={lead} title={title} value={value} tone={tone} sub={sub} badge={badge} monthly={monthly} /></li>;
    return (
        <li class={`row ${cls}`}>
            <RowBody lead={lead} title={title} value={value} tone={tone} sub={sub} badge={badge} monthly={monthly} actions={canEdit || b.receipt || b.edits.length ? (
                <>
                    {b.receipt && <button type="button" class="icon-btn" aria-label={`ดูรายการ ${name}`} onClick={() => onView(b)}><Icon name="list" size={16} /></button>}
                    {b.edits.length > 0 && <button type="button" class="icon-btn" aria-label={`ประวัติการแก้ไข ${name}`} onClick={() => onHistory(b)}><Icon name="history" size={16} /></button>}
                    {canEdit && <button type="button" class="icon-btn" aria-label={`แก้ไข ${name}`} onClick={() => onEdit(b)}><Icon name="pencil" size={16} /></button>}
                    {canEdit && canDelete && <DeleteButton label={name} onConfirm={async () => { try { const r = await deleteBills([b.id]); if (r.needConfirm) onLocked({ bill: b, reason: r.message }); else onDeleted(); } catch (e) { onError(e.message); } }} />}
                </>
            ) : null} />
        </li>
    );
}

function WalletRow({ it, me = "", pictures = {}, monthly = false, cards = [], onDeleted, onError, onEdit, selecting, picked, onToggle }) {
    const income = it.type === "income";
    const name = it.desc || (income ? "รายรับ" : "รายจ่าย");
    const lead = <ItemIcon desc={income ? "" : it.desc} name={income ? "down" : iconFor(it.icon)} />;
    const sub = <><KindTag kind={income ? "income" : "personal"} />{!income && me && <Payer name={me} pictures={pictures} />}{!income && payKeyFor(it, cards) ? <PayTag it={it} cards={cards} /> : <span class="s-t">{income ? "" : "เห็นเฉพาะคุณ"}</span>}</>;
    // รายเดือน (รายการที่ระบบสร้างจากรายจ่ายรายเดือนที่ตั้งไว้) = แถบซ้าย
    const recurring = it.recurring || monthly;
    const badge = it.unconfirmed ? <span class="tag warn">ยังไม่ยืนยัน</span> : null;
    const value = (income ? "+" : "") + baht(it.amount, { decimals: 2 });
    if (selecting) return <SelectRow cls={recurring ? "monthly" : ""} picked={picked} label={name} onToggle={onToggle}><RowBody lead={lead} title={name} value={value} tone={income ? "rcv" : ""} sub={sub} badge={badge} monthly={recurring} /></SelectRow>;
    return (
        <li class={`row${recurring ? " monthly" : ""}`}>
            <RowBody lead={lead} title={name} value={value} tone={income ? "rcv" : ""} sub={sub} badge={badge} monthly={recurring} actions={(
                <>
                    <button type="button" class="icon-btn" aria-label={`แก้ไข ${name}`} onClick={() => onEdit(it)}><Icon name="pencil" size={16} /></button>
                    <DeleteButton label={name} onConfirm={async () => { try { await deleteWalletEntry(it.id); onDeleted(); } catch (e) { onError(e.message); } }} />
                </>
            )} />
        </li>
    );
}

/** รายจ่ายที่ยังไม่มีหมวด: เดาหมวดจากชื่อรายการแล้วจัดให้ทีเดียว (ถามยืนยันก่อน) */
function AutoCategorize({ items, onDone, onError, onInfo }) {
    const [state, setState] = useState("idle");
    const todo = items
        .filter((it) => it.type === "expense" && !hasCategory(it.icon))
        .map((it) => ({ id: it.id, key: guessBillIcon(it.desc) }))
        .filter((x) => x.key !== "other")
        .map((x) => ({ id: x.id, icon: faOf(x.key) }));
    if (todo.length === 0) return null;
    if (state === "idle") return <button type="button" class="btn sm ghost" onClick={() => setState("ask")}><Icon name="sliders" size={14} />จัดหมวดให้ ({todo.length})</button>;
    return (
        <div class="acts remind">
            <span class="lbl">ระบบจะเดาหมวดจากชื่อรายการให้ {todo.length} รายการที่ยังไม่มีหมวด (แก้ทีหลังได้ทีละรายการ) ทำเลยไหม</span>
            <button type="button" class="btn sm" disabled={state === "busy"} onClick={async () => { setState("busy"); try { const n = await categorizeWalletEntries(todo); onInfo(`จัดหมวดให้ ${n} รายการแล้ว`); onDone(); } catch (e) { onError(e.message); } setState("idle"); }}>{state === "busy" ? "กำลังจัด" : "ทำเลย"}</button>
            <button type="button" class="btn sm ghost" disabled={state === "busy"} onClick={() => setState("idle")}>ยกเลิก</button>
        </div>
    );
}

/** รายการที่บันทึกอัตโนมัติ (สลิป, SMS, อีเมล) ยังไม่ยืนยัน: แจ้งไว้ และยืนยันทั้งหมดได้ทีเดียว (ถามก่อน) */
function UnconfirmedBar({ items, onDone, onError, onInfo }) {
    const [state, setState] = useState("idle");
    const ids = items.filter((it) => it.unconfirmed).map((it) => it.id);
    if (ids.length === 0) return null;
    return (
        <div class="note-bar" role="status">
            <Icon name="alert" size={16} />
            <span class="t">มี {ids.length} รายการที่บันทึกอัตโนมัติ <b>ยังไม่ยืนยัน</b> แตะรายการเพื่อตรวจหรือแก้ไข</span>
            {state === "idle" && <button type="button" class="btn sm ghost" onClick={() => setState("ask")}>ยืนยันทั้งหมด</button>}
            {state !== "idle" && <>
                <button type="button" class="btn sm" disabled={state === "busy"} onClick={async () => { setState("busy"); try { const n = await confirmWalletEntries(ids); onInfo(`ยืนยันแล้ว ${n} รายการ`); onDone(); } catch (e) { onError(e.message); } setState("idle"); }}>{state === "busy" ? "กำลังยืนยัน" : `ยืนยัน ${ids.length} รายการ`}</button>
                <button type="button" class="btn sm ghost" disabled={state === "busy"} onClick={() => setState("idle")}>ยกเลิก</button>
            </>}
        </div>
    );
}

/** รายการที่ตั้งให้ทำซ้ำทุกเดือน: บิลกลุ่ม (หยุดได้เฉพาะคนจ่ายหรือแอดมิน) + รายจ่ายส่วนตัว (แก้ไข/หยุดได้) */
function Recurring({ me, isAdmin, version, onError, onMine = () => {}, pictures = {} }) {
    const [bills, setBills] = useState(null);
    const [mine, setMine] = useState(null);
    // ส่งรายจ่ายรายเดือนส่วนตัวที่ตั้งไว้ให้หน้ารายการ ใช้ขึ้นป้าย "รายเดือน" กับรายการเดือนแรกที่ยังไม่ได้ผูกกับแม่แบบ (ไม่อ่านฐานข้อมูลเพิ่ม)
    useEffect(() => { onMine(mine || []); }, [mine]);
    const [editing, setEditing] = useState(null);
    const [tick, setTick] = useState(0);
    useEffect(() => {
        let on = true;
        loadTemplates().then((l) => on && setBills(l)).catch(() => on && setBills([]));
        loadWalletTemplates().then((l) => on && setMine(l)).catch(() => on && setMine([]));
        return () => { on = false; };
    }, [version, tick]);
    const b = bills || [], w = (mine || []).filter((t) => t.type !== "income"); // รายรับทุกเดือนอยู่หน้ารายรับ
    if (b.length + w.length === 0) return null;
    const ev = (t) => ([3, 6, 12].includes(Number(t.every)) ? Number(t.every) : 1);
    // ยอดของฉัน: บิลกลุ่ม = ส่วนของฉัน (จ่ายแทนเพื่อน = 0), ส่วนตัว = ทั้งหมด (ใช้กับกราฟทั้งปี)
    const myShare = (t) => { const k = Object.keys(t.splits || {}).find((n) => String(n).trim().toUpperCase() === me); return k ? Number(t.splits[k]) || 0 : 0; };
    const mineAmt = [...b.map((t) => ({ amount: myShare(t), every: ev(t), startMonth: t.startMonth })), ...w.map((t) => ({ amount: Number(t.amount) || 0, every: ev(t), startMonth: t.startMonth }))];
    const total = [...b, ...w].filter((t) => ev(t) === 1).reduce((a, t) => a + (Number(t.amount) || 0), 0);
    const roundYear = [...b, ...w].filter((t) => ev(t) > 1).reduce((a, t) => a + (Number(t.amount) || 0) * (12 / ev(t)), 0);
    const nowM = Number(new Date().toISOString().slice(5, 7));
    const note = (t) => (ev(t) > 1 ? <><em class="t-note"> &middot; {freqLabel(t)}</em><MonthStrip t={{ every: ev(t), startMonth: t.startMonth }} /></> : <em class="t-note"> &middot; ทุกวันที่ {t.billingDay}</em>);
    return (
        <Collapsible icon="swap" title="รายการที่ตั้งให้ทำซ้ำ" summary={`บิลกลุ่ม ${b.length} · ส่วนตัว ${w.length} · รวม ${baht(total)} ต่อเดือน${roundYear > 0 ? ` · เป็นรอบ ${baht(roundYear)} ต่อปี` : ""}`}>
            <YearBars items={mineAmt} nowMonth={nowM} />
            <ul class="plain">
                {b.map((t) => (
                    <li class="row monthly" key={"b" + t.id}>
                        <MonthlyBar label={ev(t) === 1 ? "รายเดือน" : ev(t) === 12 ? "รายปี" : `${ev(t)} เดือน`} round={ev(t) > 1} />
                        <ItemIcon desc={t.desc} name={iconFor(t.icon)} />
                        <div class="lr-b">
                            <div class="lr-1"><span class="t">{t.desc || "ไม่ระบุ"}{note(t)}</span><span class="num v">{baht(Number(t.amount) || 0, { decimals: 2 })}</span></div>
                            <div class="lr-2"><span class="s"><KindTag kind="group" /><Flow payer={String(t.payer || "").trim().toUpperCase()} people={Object.keys(t.splits || {}).map((n) => String(n).trim().toUpperCase())} pictures={pictures} /></span>
                                {(isAdmin || String(t.payer || "").trim().toUpperCase() === me) && (
                                    <span class="lr-acts">
                                        <button type="button" class="icon-btn" aria-label={`แก้ไข ${t.desc || "บิลรายเดือน"}`} onClick={() => setEditing({ ...t, kind: "group" })}><Icon name="pencil" size={16} /></button>
                                        <DeleteButton verb="หยุด" busyText="กำลังหยุด" keepText="ไม่หยุด" label={t.desc || "บิลรายเดือน"}
                                            onConfirm={async () => { try { await stopTemplate(t.id); setBills((cur) => cur.filter((x) => x.id !== t.id)); } catch (e) { onError(e.message); } }} />
                                    </span>
                                )}
                            </div>
                        </div>
                    </li>
                ))}
                {w.map((t) => (
                    <li class="row monthly" key={"w" + t.id}>
                        <MonthlyBar label={ev(t) === 1 ? "รายเดือน" : ev(t) === 12 ? "รายปี" : `${ev(t)} เดือน`} round={ev(t) > 1} />
                        <ItemIcon desc={t.desc} name={iconFor(t.icon)} />
                        <div class="lr-b">
                            <div class="lr-1"><span class="t">{t.desc || "รายจ่าย"}{note(t)}</span><span class="num v">{baht(Number(t.amount) || 0, { decimals: 2 })}</span></div>
                            <div class="lr-2"><span class="s"><KindTag kind="personal" /><Payer name={me} pictures={pictures} /><span class="s-t">เห็นเฉพาะคุณ</span></span>
                                <span class="lr-acts">
                                    <button type="button" class="icon-btn" aria-label={`แก้ไข ${t.desc || "รายจ่ายรายเดือน"}`} onClick={() => setEditing(t)}><Icon name="pencil" size={16} /></button>
                                    <DeleteButton verb="หยุด" busyText="กำลังหยุด" keepText="ไม่หยุด" label={t.desc || "รายจ่ายรายเดือน"}
                                        onConfirm={async () => { try { await stopWalletTemplate(t.id); setMine((cur) => cur.filter((x) => x.id !== t.id)); } catch (e) { onError(e.message); } }} />
                                </span>
                            </div>
                        </div>
                    </li>
                ))}
            </ul>
            <p class="lbl">หยุดแล้วเดือนถัดไปจะไม่สร้างซ้ำ รายการที่สร้างไปแล้วยังอยู่</p>
            {editing && <Lazy load={() => import("../editbill.jsx")} name="EditTemplateSheet" template={editing} onClose={() => setEditing(null)} onSaved={() => setTick((n) => n + 1)} />}
        </Collapsible>
    );
}

/** รวมรายการของเดือน (บิลกลุ่ม + กระเป๋า) ตามตัวกรองและคำค้น เรียงวันใหม่ก่อน */
export function mergeItems({ bills, wallet, filter = "all", mineOnly = false, search = "", pay = "", cards = [] }) {
    const q = String(search || "").trim().toUpperCase();
    const out = [];
    if (filter === "all" || filter === "group") {
        for (const b of mineOnly ? bills.mine : bills.all) out.push({ kind: "bill", key: "b:" + b.id, id: b.id, date: b.date, ts: b.ts || 0, b });
    }
    // กรองตามบัตร/บัญชี: รวมบิลหารที่ฉันจ่ายด้วยอันนั้นด้วย (ยอดเต็มบิล ตรงกับหน้าบัตร)
    if (pay) {
        for (const b of bills.all) {
            if (!b.iPaid || payKeyFor(b, cards) !== pay) continue;
            out.push({ kind: "bill", key: "b:" + b.id, id: b.id, date: b.date, ts: b.ts || 0, b });
        }
    }
    if (filter !== "group") {
        for (const it of wallet.items) {
            if (filter === "personal" && it.type === "income") continue;
            if (filter === "income" && it.type !== "income") continue;
            if (q && !String(it.desc || "").toUpperCase().includes(q)) continue;
            if (pay && (it.type === "income" || payKeyFor(it, cards) !== pay)) continue;
            out.push({ kind: "wallet", key: "w:" + it.id, id: it.id, date: it.date, ts: it.ts || 0, it });
        }
    }
    return out.sort((a, b) => b.date.localeCompare(a.date) || b.ts - a.ts);
}

function groupByDay(list) {
    const out = [];
    for (const x of list) {
        const last = out[out.length - 1];
        if (last && last[0] === x.date) last[1].push(x); else out.push([x.date, [x]]);
    }
    return out;
}

export function ListPage({ bills, wallet, month = "", today = "", search, onSearch, me, isAdmin, isSuper = false, openFrom = "", privateMode = false, cards = [], onChanged, onError, onInfo = () => {}, onSplit = null, version = 0, openEdit = null, pictures = {}, members = [], billApi = {} }) {
    const [filter, setFilter] = useState("all");
    const [mineOnly, setMineOnly] = useState(false);
    const [pay, setPay] = useState(""); // กรองตามบัญชี/บัตร (เฉพาะตัวกรอง ส่วนตัว)
    const [mineTpls, setMineTpls] = useState([]);
    const isMonthly = (it) => it.type === "expense" && mineTpls.some((t) => String(t.desc) === String(it.desc) && Math.abs(Number(t.amount) - Number(it.amount)) < 0.005);
    const [editingBill, setEditingBill] = useState(null);
    const [viewingBill, setViewingBill] = useState(null);
    const [historyBill, setHistoryBill] = useState(null);
    const [lockedDel, setLockedDel] = useState(null); // { bill, reason } ผู้ดูแลหลักลบบิลที่ล็อก
    const [editingWallet, setEditingWallet] = useState(null);
    const [selecting, setSelecting] = useState(false);
    const [picked, setPicked] = useState([]);
    // เปิดหน้าแก้ไขจากลิงก์ในแจ้งเตือน (#edit=รหัส)
    useEffect(() => { if (openEdit) setEditingWallet(openEdit); }, [openEdit]);

    // คนบันทึก คนจ่าย หรือผู้ดูแลหลัก (เซิร์ฟเวอร์ตรวจซ้ำ + เช็กว่ามีคนโอนแล้วหรือยัง)
    const canEdit = (b) => canEditBill(b, me, isSuper);
    // เดือนที่ปิดยอดแล้ว: แก้ชื่อ/หมวดได้ แต่ลบไม่ได้ (ยกเว้นผู้ดูแลหลัก)
    const locked = (b) => !isSuper && Boolean(openFrom) && String(b.date || "") < openFrom;
    const canDelete = (b) => canEdit(b) && !locked(b);
    // บัญชี/บัตรที่มีรายการเดือนนี้ (ไว้ทำชิปกรอง)
    const payKeys = [...new Set([...wallet.items.filter((x) => x.type !== "income"), ...bills.all.filter((b) => b.iPaid)].map((x) => payKeyFor(x, cards)).filter(Boolean))];
    const payOn = filter === "personal" && payKeys.includes(pay) ? pay : "";
    const items = mergeItems({ bills, wallet, filter, mineOnly, search, pay: payOn, cards });
    const paySum = payOn ? items.reduce((a, x) => a + (x.b ? x.b.amountSat / 100 : Number(x.it && x.it.amount) || 0), 0) : 0;
    const selectable = items.filter((x) => x.kind === "wallet" || canEdit(x.b)).map((x) => x.key);
    const live = picked.filter((k) => selectable.includes(k));
    const toggle = (k) => setPicked((cur) => (cur.includes(k) ? cur.filter((x) => x !== k) : [...cur, k]));
    const stopSelecting = () => { setSelecting(false); setPicked([]); };
    const billIds = live.filter((k) => k.startsWith("b:")).map((k) => k.slice(2));
    const walletIds = live.filter((k) => k.startsWith("w:")).map((k) => k.slice(2));
    const noBillFilter = filter === "personal" || filter === "income";

    async function bulkDelete() {
        try {
            const parts = [];
            if (billIds.length) {
                const r = await deleteBills(billIds);
                parts.push(`${r.deleted} บิล${r.locked ? ` (ข้าม ${r.locked} บิลที่ล็อกแล้ว)` : ""}`);
            }
            if (walletIds.length) {
                const r = await deleteWalletEntries(walletIds);
                parts.push(`${r.deleted} รายการ${r.failed ? ` (ลบไม่ได้ ${r.failed})` : ""}`);
            }
            onInfo(`ลบแล้ว ${parts.join(" และ ")}`);
            stopSelecting();
            onChanged();
        } catch (e) { onError(e.message); onChanged(); }
    }
    async function bulkCategory(fa) {
        const exp = wallet.items.filter((it) => walletIds.includes(it.id) && it.type === "expense").map((it) => ({ id: it.id, icon: fa }));
        if (billIds.length === 0 && exp.length === 0) { onError("รายรับไม่มีหมวด เลือกรายจ่ายหรือบิลอย่างน้อย 1 รายการ"); return; }
        try {
            let n = 0;
            if (billIds.length) n += await updateBillIcons(billIds, fa);
            if (exp.length) n += await categorizeWalletEntries(exp);
            onInfo(`เปลี่ยนหมวดแล้ว ${n} รายการ`);
            stopSelecting();
            onChanged();
        } catch (e) { onError(e.message); onChanged(); }
    }

    return (
        <div class="col narrow lp">
            <section class="card hero lp-hero" aria-label="สรุปบิลของเดือน">
                <div class="hero-top">
                    <DateTile month={month} today={today} />
                    <div><p class="lbl">{privateMode ? "บิลกลุ่มที่ฉันเกี่ยวข้อง" : "บิลกลุ่มทั้งหมด"}</p><p class="big num">{baht(bills.totalSat / 100)}</p></div>
                </div>
                <div class="chips">
                    <span class="chip">ส่วนของฉันในบิลกลุ่ม <b class="num">{baht(bills.myShareSat / 100)}</b></span>
                    <span class="chip"><b class="num">{bills.all.length}</b> บิล</span>
                </div>
            </section>
            <section class="card">
                <SectionTitle icon="list" title="รายการของเดือนนี้" note={`${items.length} รายการ`} />
                <div class="field search">
                    <label for="list-search">ค้นหารายการ</label>
                    <input id="list-search" type="search" placeholder="ค้นหาชื่อรายการหรือคนจ่าย" value={search} onInput={(e) => onSearch(e.currentTarget.value)} />
                </div>
                <div class="lp-tools">
                    {/* ใช้กับบิลกลุ่มเท่านั้น: ซ่อนบิลของเพื่อนที่ฉันไม่ได้หารด้วยและไม่ได้จ่าย (ตอนกรองส่วนตัว/รายรับไม่ต้องแสดง) */}
                    {!noBillFilter && !privateMode && <button type="button" class={`btn sm ${mineOnly ? "" : "ghost"}`} aria-pressed={mineOnly} title="แสดงเฉพาะบิลกลุ่มที่ฉันหารด้วย หรือเป็นคนจ่าย" onClick={() => setMineOnly(!mineOnly)}><Icon name="user" size={14} />บิลที่ฉันเกี่ยวข้อง</button>}
                    <button type="button" class={`btn sm ${selecting ? "" : "ghost"}`} aria-pressed={selecting} disabled={selectable.length < 2 && !selecting} onClick={() => (selecting ? stopSelecting() : setSelecting(true))}>
                        <Icon name={selecting ? "check" : "sliders"} size={14} />{selecting ? "เสร็จสิ้น" : "เลือกหลายรายการ"}
                    </button>
                </div>
                <div class="fchips" role="group" aria-label="ตัวกรอง">
                    {FILTERS.map(([k, l]) => <button type="button" key={k} class={filter === k ? "on" : ""} aria-pressed={filter === k} onClick={() => setFilter(k)}>{l}</button>)}
                </div>
                {filter === "personal" && payKeys.length > 0 && (
                    <div class="fchips paygrp" role="group" aria-label="กรองตามบัญชีหรือบัตร">
                        <button type="button" class={payOn ? "" : "on"} aria-pressed={!payOn} onClick={() => setPay("")}>ทุกบัญชี</button>
                        {payKeys.map((k) => { const inf = payInfo(k, cards); return <button type="button" key={k} class={payOn === k ? "on" : ""} aria-pressed={payOn === k} onClick={() => setPay(k)}><PayBadge info={inf} />{inf ? inf.label : k}</button>; })}
                    </div>
                )}
                {payOn && <p class="lbl num paysum">{payInfo(payOn, cards).label} เดือนนี้ {items.length} รายการ รวม {baht(paySum, { decimals: 2 })}</p>}
                {!selecting && (filter === "all" || filter === "personal") && <UnconfirmedBar items={wallet.items} onDone={onChanged} onError={onError} onInfo={onInfo} />}
                {!selecting && (filter === "all" || filter === "personal") && <AutoCategorize items={wallet.items} onDone={onChanged} onError={onError} onInfo={onInfo} />}
                {items.length === 0 ? <p class="empty">{search ? `ไม่พบรายการที่ตรงกับ "${search}"` : filter === "all" ? "ยังไม่มีรายการในเดือนนี้ กดปุ่ม “บันทึก” เพื่อเพิ่ม" : "ไม่มีรายการในหมวดนี้"}</p>
                    : groupByDay(items).map(([d, list]) => (
                        <div class="day" key={d}>
                            <h3 class="day-h">{dayLabel(d)}</h3>
                            <ul class="plain">
                                {list.map((x) => x.kind === "bill"
                                    ? <BillRow key={x.key} b={x.b} pictures={pictures} cards={cards} canEdit={canEdit(x.b)} canDelete={canDelete(x.b)} onDeleted={onChanged} onError={onError} onEdit={setEditingBill} onView={setViewingBill} onHistory={setHistoryBill} onLocked={setLockedDel} selecting={selecting} picked={live.includes(x.key)} onToggle={() => toggle(x.key)} />
                                    : <WalletRow key={x.key} it={x.it} me={me} pictures={pictures} cards={cards} monthly={isMonthly(x.it)} onDeleted={onChanged} onError={onError} onEdit={setEditingWallet} selecting={selecting} picked={live.includes(x.key)} onToggle={() => toggle(x.key)} />)}
                            </ul>
                        </div>
                    ))}
                {selecting && <BulkBar count={live.length} total={selectable.length} onAll={() => setPicked(selectable)} onNone={() => setPicked([])} onCategory={bulkCategory} onDelete={bulkDelete} note="เปลี่ยนเฉพาะหมวด ไม่แก้ยอดและคนหาร รายรับไม่มีหมวด บิลที่เลือกได้คือบิลที่คุณบันทึกหรือจ่าย (ผู้ดูแลหลักเลือกได้ทุกบิล)" />}
            </section>
            <Recurring me={me} isAdmin={isAdmin} version={version} onError={onError} onMine={setMineTpls} pictures={pictures} />
            {viewingBill && <Lazy load={() => import("../itemsplit.jsx")} name="ReceiptBillSheet" bill={viewingBill} me={me} onClose={() => setViewingBill(null)} />}
            {editingBill && <Lazy load={() => import("../editbill.jsx")} name="EditBillSheet" bill={editingBill} members={members} me={me} {...billApi} onClose={() => setEditingBill(null)} onSaved={(msg, months) => { onChanged(months); if (msg) onInfo(msg); }} />}
            {historyBill && <Lazy load={() => import("../editbill.jsx")} name="BillHistorySheet" bill={historyBill} me={me} onClose={() => setHistoryBill(null)} />}
            {lockedDel && <Lazy load={() => import("../editbill.jsx")} name="LockedDeleteSheet" {...lockedDel} onClose={() => setLockedDel(null)} onDone={() => { onChanged(); onInfo("ลบบิลแล้ว"); }} />}
            {editingWallet && <Lazy load={() => import("../editbill.jsx")} name="EditWalletSheet" item={editingWallet} cards={cards} onClose={() => setEditingWallet(null)} onSaved={() => onChanged()} onSplit={onSplit ? (it) => { setEditingWallet(null); onSplit(it); } : null} />}
        </div>
    );
}

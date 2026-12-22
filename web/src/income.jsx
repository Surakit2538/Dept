// หน้ารายรับของเดือน (แตะชิป "รายรับ" ในกล่องน้ำเงินหน้าแรก): สรุป, งบแนะนำ, รายการรายรับ
import { useState, useEffect } from "preact/hooks";
import { Icon } from "./icons.jsx";
import { Sheet } from "./ui.jsx";
import { baht, monthLabel, monthShort, shiftMonth } from "./model.js";
import { loadWalletTemplates, raiseIncome } from "./data.js";
import { INCOME_KINDS } from "../../lib/income-kinds.mjs";

export const INCOME_ICON = { salary: "building", bonus: "gift", side: "bag", other: "wallet" };
const dm = (d) => `${Number(String(d).slice(8, 10))} ${monthLabel(String(d).slice(0, 7)).split(" ")[0]}`;

/**
 * inc = buildIncomeModel · suggestSat = งบแนะนำ (เฉพาะเดือนปัจจุบัน ไม่มี = ไม่แสดงกล่องงบ)
 * onUseBudget(totalBaht) · onSaveGoal() = เปิดหน้าเก็บเข้าเป้า (ไม่มี = ไม่มีเป้า ซ่อนปุ่ม)
 */
export function IncomeSheet({ inc, suggestSat = null, savingSat = 0, budgetSat = 0, onUseBudget = null, onSaveGoal = null, onEdit, onAdd, onClose }) {
    // แม่แบบที่ยังทำงานอยู่: หยุดแล้วไม่ขึ้นป้าย "ทุกเดือน" (โหลดไม่ได้ = ใช้ป้ายตามรายการ)
    const [active, setActive] = useState(null);
    useEffect(() => {
        let on = true;
        if (inc.items.some((x) => x.tplId)) loadWalletTemplates().then((l) => on && setActive(new Set(l.map((t) => t.id)))).catch(() => {});
        return () => { on = false; };
    }, [inc]);
    const items = inc.items.map((x) => (active && !active.has(x.tplId) ? { ...x, tplId: "" } : x));
    const showBudget = suggestSat !== null && inc.budgetSat > 0 && onUseBudget;
    return (
        <Sheet title={`รายรับ ${monthLabel(inc.month)}`} onClose={onClose} class="inc-sheet">
            <div class="sc-sum">
                <div><span class="lbl">รายรับเดือนนี้</span><b class="num rcv">{baht(inc.totalSat / 100)}</b></div>
                <div><span class="lbl">ใช้คิดงบ{inc.bonusSat > 0 ? " (ไม่รวมโบนัส)" : ""}</span><b class="num">{baht(inc.budgetSat / 100)}</b></div>
            </div>
            {showBudget && (
                <div class="inc-box">
                    <div class="inc-line"><span>รายรับ{inc.bonusSat > 0 ? " (ไม่รวมโบนัส)" : ""}</span><b class="num rcv">+{baht(inc.budgetSat / 100)}</b></div>
                    {savingSat > 0 && <div class="inc-line"><span>ตั้งใจเก็บเข้าเป้า</span><b class="num mute">−{baht(savingSat / 100)}</b></div>}
                    <div class="inc-line inc-total">
                        <span><small class="mute">งบแนะนำ (ปัดลงหลักร้อย)</small><b class="num">{baht(suggestSat / 100)}</b></span>
                        {suggestSat > 0 && suggestSat !== budgetSat
                            ? <button type="button" class="btn sm" onClick={() => onUseBudget(suggestSat / 100)}>ใช้เป็นงบเดือนนี้</button>
                            : suggestSat > 0 && <span class="lbl">ตั้งเป็นงบอยู่แล้ว</span>}
                    </div>
                </div>
            )}
            {inc.items.length === 0 ? (
                <p class="empty">ยังไม่มีรายรับเดือนนี้ ใส่เงินเดือนไว้ จะรู้ว่าเหลือใช้เท่าไรและได้งบแนะนำ</p>
            ) : (
                <ul class="plain inc-list">
                    {items.map((x) => (
                        <li class="row" key={x.id}>
                            <button type="button" class="inc-row" onClick={() => onEdit(x)} aria-label={`แก้ไข ${x.desc}`}>
                                <span class="ico"><Icon name={INCOME_ICON[x.kind] || "wallet"} /></span>
                                <div class="lr-b">
                                    <div class="lr-1"><span class="t">{x.desc || "รายรับ"}</span><span class="num v rcv">+{baht(x.amount, { decimals: 2 })}</span></div>
                                    <div class="lr-2"><span class="s inc-tags">
                                        <span class={`kind ${x.inBudget ? "k-income" : "k-personal"}`}>{x.kindLabel}</span>
                                        {x.tplId ? <span class="kind k-soft">ทุกเดือน วันที่ {Number(x.date.slice(8, 10))}</span> : <span class="s-t">{dm(x.date)}</span>}
                                        {x.pending && <span class="kind k-personal">รอเข้า</span>}
                                        {!x.inBudget && <span class="s-t">ไม่นับในงบ</span>}
                                    </span></div>
                                </div>
                            </button>
                            {!x.inBudget && onSaveGoal && <span class="lr-acts"><button type="button" class="btn sm ghost" onClick={onSaveGoal}><Icon name="target" size={14} />เก็บเข้าเป้า</button></span>}
                        </li>
                    ))}
                </ul>
            )}
            <button type="button" class="btn block" onClick={onAdd}><Icon name="plus" size={16} />เพิ่มรายรับ</button>
        </Sheet>
    );
}

/** ฟอร์มเงินเดือน: เลือกเดือนที่จะลงย้อนหลังของปีนี้ · main = เดือนของรายการที่กำลังกรอก (ลงเสมอ) · has = เดือนที่มีเงินเดือนแล้ว */
export function BackfillPicker({ on, onToggle, months, main, has, off, count, amount, onPick }) {
    return (
        <div class="inc-back">
            <label class="cc-switch"><b>ใส่ย้อนหลังของปีนี้ด้วย</b>
                <input type="checkbox" role="switch" checked={on} onChange={onToggle} /><span class="sw" aria-hidden="true" />
            </label>
            {on && !has && <p class="lbl" role="status">กำลังดูว่าเดือนไหนมีเงินเดือนแล้ว</p>}
            {on && has && (
                <>
                    <p class="lbl">แตะเดือนที่ไม่ต้องการเพื่อเอาออก</p>
                    <div class="inc-months" role="group" aria-label="เดือนที่จะลงเงินเดือน">
                        {months.map((m) => {
                            const done = m !== main && has.has(m);
                            const sel = m === main || (!done && !off.has(m));
                            return <button type="button" key={m} class={sel ? "on" : ""} aria-pressed={sel} disabled={done || m === main} onClick={() => onPick(m)}>{monthShort(m)}{done && <small>มีแล้ว</small>}</button>;
                        })}
                    </div>
                    {has.has(main) && <p class="msg">เดือน {monthLabel(main)} มีเงินเดือนอยู่แล้ว ถ้าบันทึกจะเพิ่มอีก 1 รายการ</p>}
                    {amount > 0 && <div class="result" role="status"><span>ลงให้ {count} เดือน เดือนละ {baht(amount)}</span><b class="num rcv">{baht(amount * count)}</b></div>}
                </>
            )}
        </div>
    );
}

/** การ์ดหน้าแรก (ตั้งแต่ 1 มี.ค. จนกว่าจะตอบ): ปีนี้ปรับเงินเดือนไหม */
export function RaiseAskCard({ tpl, onRaise, onAnswer }) {
    const [busy, setBusy] = useState(false);
    const answer = async (a) => { setBusy(true); await onAnswer(a); setBusy(false); };
    return (
        <section class="card raise-ask" aria-label="ถามเรื่องปรับเงินเดือน">
            <div class="raise-hd"><span class="ico"><Icon name="building" /></span><div><h2>ปีนี้ปรับเงินเดือนไหม</h2><p class="lbl num">{tpl.desc} ตอนนี้ลงให้เดือนละ {baht(tpl.amount)}</p></div></div>
            <div class="raise-btns">
                <button type="button" class="btn" disabled={busy} onClick={onRaise}>ปรับแล้ว</button>
                <button type="button" class="btn ghost" disabled={busy} onClick={() => answer("no")}>ไม่ได้ปรับ</button>
            </div>
            <button type="button" class="link" disabled={busy} onClick={() => answer("later")}>เดือนหน้าถามใหม่</button>
        </section>
    );
}

/** ปรับเงินเดือน: ยอดใหม่ + เดือนที่เริ่มใช้ (ย้อนหลัง 2 เดือน ถึงเดือนหน้า) tpl = แม่แบบจาก wallet-template-list */
export function RaiseSheet({ tpl, nowMonth, onClose, onSaved, save = raiseIncome }) {
    const [amount, setAmount] = useState(String(tpl.nextAmount || ""));
    const [from, setFrom] = useState(tpl.nextFrom || nowMonth);
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    const n = Number(amount);
    const old = Number(tpl.amount) || 0;
    const ok = Number.isFinite(n) && n > 0;
    const diff = ok ? n - old : 0;
    const months = [-2, -1, 0, 1].map((d) => shiftMonth(nowMonth, d));
    async function submit(e) {
        e.preventDefault();
        setErr("");
        if (!ok) { setErr("ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0"); return; }
        setBusy(true);
        try {
            await save(tpl.id, { amount: n, from });
            onSaved(from > nowMonth ? `ตั้งเงินเดือนใหม่แล้ว เริ่มใช้ ${monthLabel(from)}` : "ปรับเงินเดือนแล้ว", months.filter((m) => m >= from && m <= nowMonth));
            onClose();
        } catch (ex) { setErr(ex.message || "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง"); setBusy(false); }
    }
    return (
        <Sheet as="form" title="ปรับเงินเดือน" onClose={onClose} onSubmit={submit}>
            <div class="sc-sum">
                <div><span class="lbl">ยอดเดิม</span><b class="num">{baht(old)}</b></div>
                <div><span class="lbl">{diff < 0 ? "ลดลง" : "เพิ่มขึ้น"}</span><b class={`num ${diff > 0 ? "rcv" : diff < 0 ? "pay" : "mute"}`}>{diff ? `${baht(Math.abs(diff))} (${Math.round(Math.abs(diff) / old * 1000) / 10}%)` : "-"}</b></div>
            </div>
            <div class="field amount">
                <label for="rs-a">เงินเดือนใหม่ (บาท)</label>
                <input id="rs-a" class="num" type="number" inputmode="decimal" step="0.01" min="0" placeholder="0.00" required value={amount} onInput={(e) => setAmount(e.currentTarget.value)} />
            </div>
            <div class="field">
                <span class="fl" id="rs-m">เริ่มใช้ตั้งแต่เดือน</span>
                <div class="inc-months" role="group" aria-labelledby="rs-m">
                    {months.map((m) => <button type="button" key={m} class={from === m ? "on" : ""} aria-pressed={from === m} onClick={() => setFrom(m)}>{monthShort(m)}</button>)}
                </div>
            </div>
            <div class="inc-box raise-sum">
                <div class="inc-line"><span class="mute">ก่อน {monthLabel(from)}</span><span class="num">เหมือนเดิม</span></div>
                <div class="inc-line"><b>{monthLabel(from)} เป็นต้นไป</b><b class="num rcv">{ok ? baht(n) : "-"}</b></div>
            </div>
            {err && <p class="msg" role="alert">{err}</p>}
            <button type="submit" class="btn block" disabled={busy}>{busy ? "กำลังบันทึก" : "บันทึกเงินเดือนใหม่"}</button>
        </Sheet>
    );
}

/** เลือกประเภทรายรับ (เงินเดือน / โบนัส / รายได้เสริม / อื่นๆ) ใช้ทั้งตอนเพิ่มและแก้ไข */
export function IncomeKindPicker({ value, onPick, labelId = "inc-kind-l" }) {
    return (
        <div class="field">
            <span class="fl" id={labelId}>ประเภท</span>
            <div class="cats-grid" role="group" aria-labelledby={labelId}>
                {INCOME_KINDS.map((k) => (
                    <button type="button" key={k.key} class={value === k.key ? "on" : ""} aria-pressed={value === k.key} onClick={() => onPick(k.key)}>
                        <span class="ct"><Icon name={INCOME_ICON[k.key]} /></span>{k.label}
                    </button>
                ))}
            </div>
            {value === "bonus" && <small>โบนัสไม่นับในงบแนะนำ เก็บเข้าเป้าได้จากหน้ารายรับ</small>}
        </div>
    );
}

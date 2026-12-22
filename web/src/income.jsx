// หน้ารายรับของเดือน (แตะชิป "รายรับ" ในกล่องน้ำเงินหน้าแรก): สรุป, งบแนะนำ, รายการรายรับ
import { useState, useEffect } from "preact/hooks";
import { Icon } from "./icons.jsx";
import { Sheet } from "./ui.jsx";
import { baht, monthLabel } from "./model.js";
import { loadWalletTemplates } from "./data.js";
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

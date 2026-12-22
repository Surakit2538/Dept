// แก้ไขบิลที่บันทึกแล้วได้ทุกช่อง ถ้ายังไม่มีคนในบิลโอนและเดือนยังไม่ปิด (กติกา lib/bill-edit.mjs เซิร์ฟเวอร์เป็นคนตัดสิน)
import { useState, useEffect } from "preact/hooks";
import { Sheet, Avatar, DatePickerField } from "./ui.jsx";
import { Icon } from "./icons.jsx";
import { BILL_ICONS, guessBillIcon, buildBill, equalSplit, buildSplitEdit, isEqualSplit, editEffects, baht, monthShort } from "./model.js";
import { loadBillLock, editBill, deleteBills, bangkokToday, updateWalletEntry, updateWalletTemplate, updateTemplate, confirmWalletEntries, stopWalletTemplate } from "./data.js";
import { IncomeKindPicker } from "./income.jsx";
import { incomeKindOf } from "../../lib/income-kinds.mjs";
import { YearRing, FreqPicker } from "./freq.jsx";
import { PayFromPicker, payKeyFor, payFields, rememberPay } from "./payfrom.jsx";
const TH_MONTH_FULL = ["มกราคม", "กุมภาพันธ์", "มีนาคม", "เมษายน", "พฤษภาคม", "มิถุนายน", "กรกฎาคม", "สิงหาคม", "กันยายน", "ตุลาคม", "พฤศจิกายน", "ธันวาคม"];
import { CategoryPicker, faOf, keyOfFa, hasCategory } from "./cats.jsx";

const upName = (n) => String(n || "").trim().replace(/\s+/g, " ").toUpperCase();
const SPLIT_MODES = [{ key: "equal", label: "หารเท่ากัน" }, { key: "custom", label: "กำหนดยอดเอง" }];

const dayTh = (d) => `${Number(d.slice(8, 10))} ${monthShort(d.slice(0, 7))} ${Number(d.slice(0, 4)) + 543}`;
const stampTh = (ms) => { const d = new Date(Number(ms) + 7 * 3600 * 1000).toISOString(); return `${Number(d.slice(8, 10))} ${monthShort(d.slice(0, 7))} ${d.slice(11, 16)}`; };
const money2 = (v) => baht(v, { decimals: Math.round(v * 100) % 100 ? 2 : 0 });

/** ทำไมล็อก: บรรทัดเดียว (ชื่อคนโอนมีเฉพาะเมื่อผู้ใช้มีสิทธิ์เห็น) */
function lockReason(lock) {
    if (lock.closed) return "เดือนนี้ปิดยอดแล้ว ยอดที่เตือนไปแล้วจะได้ไม่เปลี่ยน";
    const p = lock.paid.find((x) => x.name);
    return p ? `${p.name} โอนเงินเดือนนี้มาแล้ว${p.at ? ` เมื่อ ${stampTh(p.at).slice(0, -6)}` : ""}` : "มีคนในบิลนี้โอนเงินเดือนนี้มาแล้ว";
}
const LockNote = ({ title, text, icon = "lock" }) => <div class="note-bar" role="status"><Icon name={icon} size={18} /><span class="t"><b>{title}</b><br />{text}</span></div>;

/** loadLock/save เปลี่ยนได้เพื่อพรีวิว · lock0 = ค่าล็อกเริ่มต้น (เทสต์) */
export function EditBillSheet({ bill, onClose, onSaved, members = [], me = "", loadLock = loadBillLock, save: send = editBill, lock0 = null }) {
    const grouped = bill.type === "installment";
    const cur = (BILL_ICONS.find((i) => i.fa === bill.icon) || BILL_ICONS[BILL_ICONS.length - 1]).key;
    const amount0 = (Number(bill.amountSat) || 0) / 100;
    const origSplits = bill.splits || {};
    const origNames = Object.keys(origSplits).map(upName);
    const payer0 = upName(bill.payer);
    const meN = upName(me);
    const [lock, setLock] = useState(lock0);
    const [tries, setTries] = useState(0);
    const [lockErr, setLockErr] = useState("");
    const [desc, setDesc] = useState(bill.desc || "");
    const [iconKey, setIconKey] = useState(cur);
    const [amountText, setAmountText] = useState(String(amount0 || ""));
    const [date, setDate] = useState(bill.date || "");
    const [payer, setPayer] = useState(payer0);
    const [allPayers, setAllPayers] = useState(false);
    const [people, setPeople] = useState(() => new Set(origNames));
    const [mode, setMode] = useState(() => (isEqualSplit(origSplits, amount0, payer0) ? "equal" : "custom"));
    const [custom, setCustom] = useState(() => Object.fromEntries(Object.entries(origSplits).map(([k, v]) => [upName(k), String(v)])));
    const [more, setMore] = useState(false);
    const [find, setFind] = useState("");
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    const [review, setReview] = useState(null); // ผู้ดูแลหลักแก้บิลที่ล็อก: ค่าที่รอยืนยัน

    useEffect(() => {
        if (lock) return undefined;
        let on = true;
        setLockErr("");
        loadLock(bill.id).then((l) => { if (on) setLock(l); }).catch((ex) => { if (on) setLockErr(ex.message || "เช็กบิลไม่สำเร็จ"); });
        return () => { on = false; };
    }, [tries]);

    const today = bangkokToday();
    const amount = Math.round(Number(amountText) * 100) / 100 || 0;
    const canMoney = Boolean(lock) && (!lock.locked || lock.isSuper);
    // รายชื่อ: สมาชิกตอนนี้ + คนในบิลเดิม (เผื่อคนที่ออกจากกลุ่มไปแล้ว)
    const all = [...new Set([...members.map(upName), payer0, ...origNames])].filter(Boolean);
    const chosen = all.filter((m) => people.has(m));
    const base = [...new Set([meN, payer0, ...origNames])].filter((m) => all.includes(m));
    const strip = [...base, ...chosen.filter((m) => !base.includes(m))];
    const others = all.filter((m) => !strip.includes(m) && (!find.trim() || m.toLowerCase().includes(find.trim().toLowerCase())));
    const payers = allPayers ? all : [...new Set([payer, ...base])];
    const label = (m) => (m === meN ? "ฉัน" : m);
    const toggle = (m) => setPeople((c) => { const s = new Set(c); if (s.has(m)) s.delete(m); else s.add(m); return s; });
    const preview = mode === "equal" && chosen.length && amount > 0 ? buildSplitEdit({ amount, payer, participants: chosen, mode }) : null;
    const customSum = chosen.reduce((a, p) => a + (Math.round(Number(custom[p]) * 100) || 0), 0);

    async function submit(e) {
        e.preventDefault();
        setErr("");
        const fields = { icon: BILL_ICONS.find((i) => i.key === iconKey).fa };
        if (!grouped) fields.desc = desc.trim().slice(0, 100) || "ไม่ระบุ";
        if (canMoney) {
            const r = buildSplitEdit({ amount, payer, participants: chosen, mode, custom });
            if (!r.ok) { setErr(amount > 0 ? r.error : "ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0"); return; }
            const same = Object.keys(r.splits).length === origNames.length && Object.entries(origSplits).every(([k, v]) => Math.round(Number(r.splits[upName(k)]) * 100) === Math.round(Number(v) * 100));
            if (!same || amount !== amount0 || date !== bill.date || payer !== payer0) {
                Object.assign(fields, { amount, date, payer, splits: r.splits, mode });
                if (lock.locked && !review) { setReview(fields); return; }
                if (lock.locked) fields.confirm = true;
            }
        }
        setBusy(true);
        try {
            const r = await send(bill.id, fields);
            onSaved(r.message, r.months || []);
            onClose();
        } catch (ex) { setErr(ex.message || "บันทึกไม่สำเร็จ"); setBusy(false); }
    }

    if (review) {
        const paid = new Set(lock.paid.map((p) => p.name));
        const rows = editEffects({ payer: bill.payer, amount: amount0, splits: origSplits }, review);
        return (
            <Sheet as="form" title="ตรวจก่อนบันทึก" onClose={onClose} onSubmit={submit}>
                <div class="sc-sum">
                    <div><span class="lbl">ยอดเดิม</span><b class="num">{review.amount !== amount0 ? <s>{money2(amount0)}</s> : money2(amount0)}</b></div>
                    <div><span class="lbl">ยอดใหม่</span><b class="num">{money2(review.amount)}</b></div>
                </div>
                <div class="eb-gap">{paid.size
                    ? <LockNote icon="alert" title={`มีคนโอนเงินเดือนนี้แล้ว ${paid.size} คน`} text="เงินที่โอนแล้วไม่หาย ระบบคิดส่วนต่างให้ในหน้าเคลียร์เงิน" />
                    : <LockNote icon="alert" title="เดือนนี้ปิดยอดแล้ว" text="ยอดที่เตือนเพื่อนไปแล้วจะเปลี่ยนตาม" />}</div>
                {(date !== bill.date || payer !== payer0) && <p class="lbl">{date !== bill.date && <>วันที่ {dayTh(bill.date)} เป็น {dayTh(date)}<br /></>}{payer !== payer0 && <>คนจ่าย {label(payer0)} เป็น {label(payer)}</>}</p>}
                {rows.length > 0 && <span class="fl">ใครเปลี่ยนเท่าไร</span>}
                <ul class="plain">
                    {rows.map((x) => {
                        const a = Math.abs(x.from) / 100;
                        const b = Math.abs(x.to) / 100;
                        const gets = x.to > 0;
                        const did = paid.has(x.name) && !gets && x.from <= 0;
                        const diff = (x.to - x.from) / 100;
                        return (
                            <li class="row" key={x.name}><Avatar name={x.name} size="sm" /><div class="lr-b">
                                <div class="lr-1"><span class="t">{x.name === meN ? `${x.name} (ฉัน)` : x.name}</span><span class={`num v ${gets || (did && diff > 0) ? "rcv" : ""}`}>{gets ? `รับคืน ${money2(b)}` : did ? `${diff > 0 ? "ได้คืน" : "จ่ายเพิ่ม"} ${money2(Math.abs(diff))}` : `จ่าย ${money2(b)}`}</span></div>
                                <div class="lr-2"><span class="s num">{did ? `โอนแล้ว ส่วนเดิม ${money2(a)} ส่วนใหม่ ${money2(b)}` : `${gets || x.from > 0 ? "" : paid.has(x.name) ? "โอนแล้ว " : "ยังไม่โอน "}เดิม${x.from > 0 ? "รับคืน" : "จ่าย"} ${money2(a)}`}</span></div>
                            </div></li>
                        );
                    })}
                </ul>
                {err && <p class="msg" role="alert">{err}</p>}
                <div class="eb-two"><button type="button" class="btn ghost" disabled={busy} onClick={() => { setReview(null); setErr(""); }}>กลับไปแก้</button><button type="submit" class="btn" disabled={busy}>{busy ? "กำลังบันทึก" : "ยืนยันแก้บิล"}</button></div>
            </Sheet>
        );
    }
    const ro = (k, v) => <div><span class="mute">{k}</span><span class="num">{v}</span></div>;
    return (
        <Sheet as="form" title="แก้ไขบิล" onClose={onClose} onSubmit={submit}>
            {lock && lock.locked && <LockNote title={lock.isSuper ? "บิลนี้ล็อกอยู่ แต่คุณแก้ได้" : "บิลนี้ล็อกยอดแล้ว"} text={`${lockReason(lock)} ${lock.isSuper ? "ก่อนบันทึกจะให้ดูว่าใครเปลี่ยนเท่าไร" : "แก้ได้แค่ชื่อและหมวด"}`} />}
            {lock && !lock.locked && <p class="lbl">ยังไม่มีใครโอน แก้ได้ทุกอย่าง</p>}
            {grouped
                ? <p class="lbl">บิลผ่อนชำระ ชื่อรายการมีลำดับงวดกำกับอยู่ จึงแก้ชื่อไม่ได้</p>
                : <div class="field"><label for="eb-desc">ชื่อรายการ</label><input id="eb-desc" type="text" maxLength={100} value={desc} onInput={(e) => setDesc(e.currentTarget.value)} /></div>}
            <CategoryPicker value={iconKey} onPick={setIconKey} labelId="eb-cat" />
            {!lock && (lockErr
                ? <p class="msg" role="alert">{lockErr} <button type="button" class="link" onClick={() => setTries(tries + 1)}>ลองใหม่</button></p>
                : <p class="lbl" role="status">กำลังดูว่ามีใครโอนแล้วหรือยัง</p>)}
            {lock && !canMoney && (
                <>
                    <div class="eb-ro">{ro("ยอดเงิน", baht(amount0, { decimals: 2 }))}{bill.date && ro("วันที่", dayTh(bill.date))}{ro("คนจ่าย", label(payer0))}{ro("หารกับ", `${origNames.length} คน`)}</div>
                    <p class="lbl">ถ้ายอดผิดจริง แจ้งผู้ดูแลหลักให้แก้ให้ได้</p>
                </>
            )}
            {canMoney && (
                <>
                    <div class="field amount">
                        <label for="eb-amt">{grouped ? "ยอดงวดนี้ (บาท)" : "ยอดเงิน (บาท)"}</label>
                        <input id="eb-amt" class="num" type="number" inputmode="decimal" step="0.01" min="0" required value={amountText} onInput={(e) => setAmountText(e.currentTarget.value)} />
                        {amount !== amount0 && <small class="mute num">เดิม {baht(amount0, { decimals: 2 })}</small>}
                    </div>
                    <DatePickerField id="eb-date" label={grouped ? "วันที่ของงวดนี้" : "วันที่"} value={date} onChange={setDate} max={grouped && bill.date > today ? bill.date : today} min={lock.isSuper ? "" : today.slice(0, 7) + "-01"} today={today} />
                    <div class="field">
                        <span class="fl" id="eb-payer-l">ใครจ่ายเงินก่อน</span>
                        <div class="payer-pick-grid" role="radiogroup" aria-labelledby="eb-payer-l">
                            {payers.map((m) => (
                                <button type="button" key={m} class={`payer-card ${payer === m ? "on" : ""}`} role="radio" aria-checked={payer === m} onClick={() => setPayer(m)}>
                                    <Avatar name={m} size="sm" /><span class="payer-card-name">{m === meN ? `${m} (ฉัน)` : m}</span>{payer === m && <Icon name="check" size={16} class="payer-card-chk" />}
                                </button>
                            ))}
                        </div>
                        {!allPayers && all.length > payers.length && <button type="button" class="link" onClick={() => setAllPayers(true)}>เลือกคนอื่น</button>}
                    </div>
                    <div class="field">
                        <div class="hd-row">
                            <span class="fl" id="eb-people-l">หารกับใคร <span class="mute">({chosen.length} คน)</span></span>
                            {(others.length > 0 || more) && <button type="button" class="link" aria-expanded={more} aria-controls="eb-pick" onClick={() => { setMore(!more); setFind(""); }}>{more ? "ปิดค้นหา" : "ค้นหาคนอื่น"}</button>}
                        </div>
                        <div class="pstrip" role="group" aria-labelledby="eb-people-l">
                            {strip.map((m) => (
                                <button type="button" key={m} class={`pchip ${people.has(m) ? "on" : ""}`} aria-pressed={people.has(m)} onClick={() => toggle(m)}>
                                    <span class="pav-s">{people.has(m) ? <Icon name="check" size={14} /> : [...m][0]}</span>{label(m)}
                                </button>
                            ))}
                        </div>
                        {more && (
                            <div id="eb-pick" class="picker">
                                <input type="search" aria-label="ค้นหาชื่อ" placeholder="พิมพ์ชื่อเพื่อค้นหา" value={find} onInput={(e) => setFind(e.currentTarget.value)} />
                                <div class="plist">
                                    {others.map((m) => <button type="button" key={m} onClick={() => toggle(m)}><span class="pav-s">{[...m][0]}</span>{m}<Icon name="plus" size={14} class="mute" /></button>)}
                                    {others.length === 0 && <p class="mute">{find.trim() ? "ไม่พบชื่อนี้" : "เลือกครบทุกคนแล้ว"}</p>}
                                </div>
                            </div>
                        )}
                        {!people.has(payer) && chosen.length > 0 && <small class="payer-note">{payer === meN ? "คุณ" : payer} (คนจ่าย) ไม่ได้อยู่ในคนหาร: เป็นการจ่ายแทนเพื่อน</small>}
                    </div>
                    <div class="field">
                        <div class="seg" role="group" aria-label="วิธีแบ่ง">
                            {SPLIT_MODES.map((o) => <button type="button" key={o.key} class={mode === o.key ? "on" : ""} aria-pressed={mode === o.key} onClick={() => setMode(o.key)}>{o.label}</button>)}
                        </div>
                        {mode === "custom" ? (
                            <div class="split-custom">
                                {chosen.map((m) => (
                                    <div class="cust" key={m}>
                                        <label for={`ec-${m}`}>{label(m)}</label>
                                        <input id={`ec-${m}`} class="num" type="number" inputmode="decimal" step="0.01" min="0" placeholder="0.00" value={custom[m] ?? ""} onInput={(e) => setCustom({ ...custom, [m]: e.currentTarget.value })} />
                                    </div>
                                ))}
                                <p class={`lbl num ${customSum !== Math.round(amount * 100) ? "pay" : ""}`}>รวม {baht(customSum / 100, { decimals: 2 })} จากยอด{grouped ? "งวดนี้" : "บิล"} {baht(amount, { decimals: 2 })}</p>
                            </div>
                        ) : (
                            preview && preview.ok && <p class="lbl num">{grouped ? "งวดนี้ " : ""}คนละ {baht(Math.min(...Object.values(preview.splits)), { decimals: 2 })}</p>
                        )}
                    </div>
                    {grouped && <p class="lbl">บิลผ่อน: ยอดและวันที่เปลี่ยนเฉพาะงวดนี้ คนจ่ายและคนหารเปลี่ยนให้ทุกงวดที่ยังไม่ล็อก</p>}
                    {bill.type === "subscription" && <p class="lbl">บิลรายเดือน: เปลี่ยนเฉพาะบิลเดือนนี้ เดือนถัดไปยังเหมือนเดิม</p>}
                    {bill.receipt && <p class="lbl">บิลนี้หารตามรายการ ถ้าเปลี่ยนยอด คนจ่าย หรือคนหาร รายการสินค้าจะไม่ถูกเก็บไว้ เหลือแค่ยอดต่อคน</p>}
                    {payer !== payer0 && (bill.cardId || bill.account) && <p class="lbl">เปลี่ยนคนจ่ายแล้ว ป้ายบัตรหรือบัญชีที่ใช้จ่ายจะถูกเอาออก</p>}
                </>
            )}
            {err && <p class="msg" role="alert">{err}</p>}
            <button type="submit" class="btn block" disabled={busy}>{busy ? "กำลังบันทึก" : "บันทึก"}</button>
        </Sheet>
    );
}

/** ประวัติการแก้ไขของบิล (คนในบิลทุกคนเปิดดูได้) */
export function BillHistorySheet({ bill, me = "", onClose }) {
    const rows = [...(bill.edits || [])].reverse();
    const by = upName(bill.createdBy || bill.payer);
    return (
        <Sheet title={bill.desc || "บิล"} onClose={onClose}>
            <p class="lbl">{upName(bill.payer) === upName(me) ? "คุณ" : bill.payer} จ่าย · {dayTh(bill.date)}</p>
            <div class="sc-sum eb-gap"><div><span class="lbl">ยอดบิล</span><b class="num">{money2(bill.amountSat / 100)}</b></div><div><span class="lbl">ส่วนของคุณ</span><b class="num">{money2(bill.myShareSat / 100)}</b></div></div>
            <h3 class="hist-h">ประวัติการแก้ไข</h3>
            <ul class="plain hist">
                {rows.map((x, i) => <li key={i}><b>{x.by}{x.admin ? " (ผู้ดูแล)" : ""}</b> {x.text}<small class="num">{stampTh(x.at)}</small></li>)}
                <li key="new"><b>{by}</b> บันทึกบิลนี้{bill.ts > 0 && <small class="num">{stampTh(bill.ts)}</small>}</li>
            </ul>
        </Sheet>
    );
}

/** ผู้ดูแลหลักลบบิลที่ล็อกแล้ว: ถามอีกครั้งก่อนลบ */
export function LockedDeleteSheet({ bill, reason, onClose, onDone, remove = deleteBills }) {
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    const go = async () => {
        setBusy(true);
        try { await remove([bill.id], true); onDone(); onClose(); } catch (ex) { setErr(ex.message || "ลบไม่สำเร็จ"); setBusy(false); }
    };
    return (
        <Sheet title="ลบบิลที่ล็อกแล้ว" onClose={onClose}>
            <LockNote icon="alert" title={`${bill.desc || "บิล"} ${money2(bill.amountSat / 100)}`} text={`${reason} ลบแล้วยอดเคลียร์เงินของทุกคนในบิลจะเปลี่ยน และกู้คืนไม่ได้`} />
            {err && <p class="msg" role="alert">{err}</p>}
            <div class="eb-two"><button type="button" class="btn ghost" disabled={busy} onClick={onClose}>ไม่ลบ</button><button type="button" class="btn danger" disabled={busy} onClick={go}>{busy ? "กำลังลบ" : "ลบบิลนี้"}</button></div>
        </Sheet>
    );
}

/** แก้รายการส่วนตัว (กระเป๋า): เปลี่ยนชื่อและหมวดได้ ยอดและวันที่ไม่แก้ ถ้าผิดให้ลบแล้วเพิ่มใหม่ */
export function EditWalletSheet({ item, onClose, onSaved, onSplit = null, cards = [], onRaise = null }) {
    const isIncome = item.type === "income";
    const [desc, setDesc] = useState(item.desc || "");
    const kind0 = isIncome ? incomeKindOf(item) : "";
    const [kind, setKind] = useState(kind0);
    const [stopped, setStopped] = useState(false);
    // จ่ายจาก: ป้ายเดิม (รายการจาก SMS/อีเมลบัตรที่ยังจับคู่บัตรไม่ได้ ไม่ได้เลือกไว้ แต่แสดงบรรทัดยอดเหมือนเดิม)
    const payStart = (() => { const k = payKeyFor(item, cards); return k.startsWith("s:") ? "" : k; })();
    const [pay, setPay] = useState(payStart);
    // รายการที่ยังไม่มีหมวด: เดาจากชื่อให้เลย (เปลี่ยนเองได้)
    const [iconKey, setIconKey] = useState(() => (hasCategory(item.icon) ? keyOfFa(item.icon) : guessBillIcon(item.desc)));
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    async function save(e) {
        e.preventDefault();
        setErr("");
        setBusy(true);
        try {
            await updateWalletEntry(item.id, { desc: desc.trim() || (isIncome ? "รายรับ" : "รายจ่าย"), ...(isIncome ? (kind !== item.category ? { category: kind } : {}) : { icon: faOf(iconKey) }), ...(!isIncome && pay !== payStart ? payFields(pay) : {}), confirm: true });
            if (!isIncome && pay && pay !== payStart) rememberPay(pay);
            onSaved();
            onClose();
        } catch (ex) { setErr(ex.message || "บันทึกไม่สำเร็จ"); setBusy(false); }
    }
    return (
        <Sheet as="form" title={isIncome ? "แก้ไขรายรับ" : "แก้ไขรายจ่ายส่วนตัว"} onClose={onClose} onSubmit={save}>
            {item.unconfirmed && (
                <p class="unconfirmed-note" role="status"><Icon name="alert" size={16} /><span>บันทึกอัตโนมัติจากสลิปหรือข้อความแจ้งเตือน <b>ยังไม่ได้ยืนยัน</b> ตรวจยอดและชื่อ แล้วกดยืนยัน</span></p>
            )}
            <p class="lbl">ยอด <b class="num">{Number(item.amount || 0).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} บาท</b> &middot; วันที่ {String(item.date || "").slice(8, 10)}/{String(item.date || "").slice(5, 7)}{item.card ? ` · บัตร ${item.card}` : ""}</p>
            <div class="field"><label for="ew-desc">ชื่อรายการ</label><input id="ew-desc" type="text" maxLength={100} value={desc} onInput={(e) => setDesc(e.currentTarget.value)} /></div>
            {isIncome && <IncomeKindPicker value={kind} onPick={setKind} labelId="ew-kind-l" />}
            {!isIncome && <CategoryPicker value={iconKey} onPick={setIconKey} labelId="ew-cat-l" />}
            {!isIncome && <PayFromPicker value={pay} onChange={setPay} cards={cards} labelId="ew-pay-l" />}
            <p class="lbl">ยอดเงินและวันที่แก้ไม่ได้ ถ้าผิดให้ลบแล้วเพิ่มใหม่</p>
            {err && <p class="msg" role="alert">{err}</p>}
            <button type="submit" class="btn block" disabled={busy}>{busy ? "กำลังบันทึก" : item.unconfirmed ? "ยืนยันและบันทึก" : "บันทึก"}</button>
            {onRaise && kind0 === "salary" && item.tplId && !stopped && <button type="button" class="btn ghost block" disabled={busy} onClick={() => onRaise(item)}>ปรับเงินเดือน</button>}
            {isIncome && item.tplId && (stopped
                ? <p class="lbl" role="status">หยุดแล้ว เดือนหน้าจะไม่ลงให้อีก รายการนี้ยังอยู่</p>
                : <button type="button" class="btn ghost block" disabled={busy} onClick={async () => { try { await stopWalletTemplate(item.tplId); setStopped(true); onSaved(); } catch (ex) { setErr(ex.message || "หยุดไม่สำเร็จ"); } }}>หยุดลงให้ทุกเดือน</button>)}
            {onSplit && !isIncome && (
                <button type="button" class="btn ghost block" disabled={busy} onClick={() => onSplit(item)}><Icon name="people" size={16} />เปลี่ยนเป็นบิลหารกับเพื่อน</button>
            )}
        </Sheet>
    );
}

/**
 * แก้รายการรายเดือนที่ตั้งไว้ มีผลกับรายการที่ระบบสร้างตั้งแต่เดือนถัดไป
 * ส่วนตัว: ชื่อ ยอด หมวด วันที่ (รายการเดือนนี้ที่ระบบสร้างไว้ย้ายวันตามด้วย) · บิลกลุ่ม (kind "group"): ชื่อ หมวด วันที่ ยอดแก้ไม่ได้
 */
export function EditTemplateSheet({ template, onClose, onSaved }) {
    const group = template.kind === "group";
    const [day, setDay] = useState(Number(template.billingDay) || 1);
    const [every, setEvery] = useState([1, 3, 6, 12].includes(Number(template.every)) ? Number(template.every) : 1);
    // แม่แบบเก่าที่ยังไม่เคยตั้งรอบ: เดือนแรกเริ่มที่เดือนนี้ (ไม่ใช่ ม.ค.)
    const [startMonth, setStartMonth] = useState(Number(template.startMonth) || Number(new Date().toISOString().slice(5, 7)) || 1);
    const [desc, setDesc] = useState(template.desc || "");
    const [amount, setAmount] = useState(String(template.amount ?? ""));
    const [iconKey, setIconKey] = useState(() => (hasCategory(template.icon) ? keyOfFa(template.icon) : guessBillIcon(template.desc)));
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    async function save(e) {
        e.preventDefault();
        setErr("");
        const n = Number(amount);
        if (!group && (!Number.isFinite(n) || n <= 0)) return setErr("ใส่จำนวนเงินเป็นตัวเลขมากกว่า 0");
        setBusy(true);
        try {
            const rec = { every, startMonth };
            if (group) await updateTemplate(template.id, { desc: desc.trim() || "บิลรายเดือน", icon: faOf(iconKey), billingDay: day, ...rec });
            else await updateWalletTemplate(template.id, { desc: desc.trim() || "รายจ่าย", amount: n, icon: faOf(iconKey), billingDay: day, ...rec });
            onSaved();
            onClose();
        } catch (ex) { setErr(ex.message || "บันทึกไม่สำเร็จ"); setBusy(false); }
    }
    return (
        <Sheet as="form" title={group ? "แก้บิลกลุ่มที่ทำซ้ำ" : "แก้รายจ่ายที่ทำซ้ำ"} onClose={onClose} onSubmit={save}>
            <div class="field"><label for="et-desc">ชื่อรายการ</label><input id="et-desc" type="text" maxLength={100} value={desc} onInput={(e) => setDesc(e.currentTarget.value)} /></div>
            {group
                ? <p class="lbl">ยอด {Number(template.amount || 0).toLocaleString("en-US", { maximumFractionDigits: 2 })} บาท แก้ไม่ได้ เพราะแบ่งส่วนคนหารไว้แล้ว (ถ้ายอดเปลี่ยน ให้หยุดบิลนี้แล้วสร้างใหม่)</p>
                : <div class="field amount"><label for="et-amount">ยอดต่อครั้ง (บาท)</label><input id="et-amount" class="num" type="number" inputmode="decimal" step="0.01" min="0" value={amount} onInput={(e) => setAmount(e.currentTarget.value)} /></div>}
            <div class="field">
                <span class="fl" id="fq-l">จ่ายทุกๆ</span>
                <div class="fqrow">
                    <YearRing every={every} startMonth={startMonth} day={day} amount={Number(template.amount) || 0} size={112} />
                    <FreqPicker every={every} onChange={setEvery} idLabel="fq-l" />
                </div>
            </div>
            {every > 1 && (
                <div class="field"><label for="et-sm">เดือนแรกที่จ่าย</label>
                    <select id="et-sm" value={startMonth} onChange={(e) => setStartMonth(Number(e.currentTarget.value))}>{TH_MONTH_FULL.map((m, i) => <option key={i} value={i + 1}>{m}</option>)}</select>
                </div>
            )}
            <div class="field"><label for="et-day">วันที่จ่าย</label>
                <select id="et-day" class="num" value={day} onChange={(e) => setDay(Number(e.currentTarget.value))}>{Array.from({ length: 31 }, (_, i) => i + 1).map((d) => <option key={d} value={d}>{d}{d >= 29 ? " (เดือนที่ไม่มีวันนี้ = วันสุดท้าย)" : ""}</option>)}</select>
            </div>
            <CategoryPicker value={iconKey} onPick={setIconKey} labelId="et-cat-l" />
            <p class="lbl">{group ? "มีผลกับบิลที่ระบบสร้างให้ตั้งแต่เดือนถัดไป บิลที่สร้างไปแล้วไม่เปลี่ยน" : "มีผลกับรายการที่ระบบสร้างให้ตั้งแต่เดือนถัดไป ถ้าเปลี่ยนวันที่ รายการของเดือนนี้ที่ระบบสร้างไว้จะย้ายไปวันใหม่ด้วย"}</p>
            {err && <p class="msg" role="alert">{err}</p>}
            <button type="submit" class="btn block" disabled={busy}>{busy ? "กำลังบันทึก" : "บันทึก"}</button>
        </Sheet>
    );
}

/**
 * เปิดจากแจ้งเตือนบน iPhone (แตะเฉยๆ): รายการที่บันทึกอัตโนมัติ "บันทึกแบบไหน" จบในหน้าเดียว
 * - แก้ชื่อรายการและหมวดได้ (เดาหมวดให้ก่อน)
 * - ส่วนตัว: บันทึกชื่อ/หมวด และยืนยันรายการ
 * - หารกับเพื่อน: เลือกเพื่อน (รวมฉันไว้ก่อน) หารเท่ากัน เห็นยอดคนละเท่าไร บันทึกบิลแล้วลบรายการส่วนตัวเดิม (บันทึกบิลสำเร็จก่อนเสมอ กันหายทั้งคู่)
 *   กรณียาก (หารไม่เท่ากัน, ผ่อน) กด "ตั้งค่าเพิ่มเติม" เปิดฟอร์มบิลเต็มพร้อมข้อมูลที่กรอกไว้
 */
export function ChooseSheet({ item, members = [], me = "", suggested = [], today = "", saveBill, removeWallet, onClose, onConfirmed = () => {}, onDone = () => {}, onMoreSplit = () => {} }) {
    const [desc, setDesc] = useState(item.desc || "");
    const [iconKey, setIconKey] = useState(() => (hasCategory(item.icon) ? keyOfFa(item.icon) : guessBillIcon(item.desc)));
    const [iconTouched, setIconTouched] = useState(hasCategory(item.icon));
    const [step, setStep] = useState("ask"); // ask | split | done
    const [busy, setBusy] = useState(false);
    const [err, setErr] = useState("");
    const [people, setPeople] = useState(() => new Set(me ? [me] : [])); // หารกับเพื่อน: รวมฉันไว้ก่อน
    const amount = Number(item.amount || 0);
    const amountText = amount.toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 });
    const when = `${String(item.date || "").slice(8, 10)}/${String(item.date || "").slice(5, 7)}`;
    const fa = faOf(iconKey);
    const name = desc.trim() || "รายจ่าย";

    // แถบรายชื่อ: ฉัน, คนที่หารด้วยบ่อย, แล้วคนที่เหลือ (กลุ่มไม่เกิน 20 คน เลื่อนข้างดูได้หมด)
    const strip = [...new Set([me, ...suggested, ...members])].filter((m) => m && members.includes(m));
    const chosen = strip.filter((m) => people.has(m));
    const preview = chosen.length > 0 ? equalSplit(amount, chosen) : null;
    // หารไม่ลงตัว เศษสตางค์ไปที่คนแรกๆ: แสดงยอดน้อยสุดพร้อมคำว่าประมาณ
    const shares = preview ? Object.values(preview) : [];
    const each = shares.length ? Math.min(...shares) : 0;
    const exact = shares.every((v) => v === each);
    const toggle = (m) => setPeople((cur) => { const s = new Set(cur); if (s.has(m)) s.delete(m); else s.add(m); return s; });
    const onDesc = (v) => { setDesc(v); if (!iconTouched) setIconKey(guessBillIcon(v)); };

    async function personal() {
        setErr("");
        setBusy(true);
        try {
            await updateWalletEntry(item.id, { desc: name, icon: fa, confirm: true });
            onConfirmed();
            setStep("done");
        } catch (e) { setErr(e.message || "บันทึกไม่สำเร็จ"); }
        setBusy(false);
    }

    async function split() {
        setErr("");
        const date = item.date && (!today || item.date <= today) ? item.date : today;
        const r = buildBill({ amount, desc: name, payer: me, date, today, participants: chosen, mode: "equal", custom: {}, type: "normal", installments: "3", recurring: false, icon: fa, me });
        if (!r.ok) { setErr(r.error); return; }
        setBusy(true);
        try {
            await saveBill(r);
            let note = "";
            try { await removeWallet(item.id); } catch (e) { note = " (ลบรายการส่วนตัวเดิมไม่สำเร็จ ลบเองได้ที่หน้ากระเป๋า)"; }
            onDone(`บันทึกบิลหารแล้ว ${r.summary}${note}`, [...new Set([...r.docs.map((d) => d.date.slice(0, 7)), String(item.date).slice(0, 7)])]);
            onClose();
        } catch (e) { setErr(e.message || "บันทึกไม่สำเร็จ ลองใหม่อีกครั้ง"); setBusy(false); }
    }

    if (step === "done") {
        return (
            <Sheet title="บันทึกเป็นรายจ่ายส่วนตัวแล้ว" onClose={onClose}>
                <div class="choose-item">
                    <span class="ico"><Icon name={(BILL_ICONS.find((i) => i.key === iconKey) || BILL_ICONS[BILL_ICONS.length - 1]).icon} /></span>
                    <div class="grow"><div class="t">{name}</div><div class="s">วันที่ {when}{item.card ? ` · บัตร ${item.card}` : ""}</div></div>
                    <b class="num pay">{amountText} บาท</b>
                </div>
                <button type="button" class="btn block" onClick={onClose}>เสร็จ</button>
            </Sheet>
        );
    }

    return (
        <Sheet title="บันทึกแบบไหน" onClose={onClose}>
            <p class="lbl">ยอด <b class="num">{amountText} บาท</b> &middot; วันที่ {when}{item.card ? ` · บัตร ${item.card}` : ""}</p>
            <div class="field"><label for="ch-desc">ชื่อรายการ</label><input id="ch-desc" type="text" maxLength={100} value={desc} onInput={(e) => onDesc(e.currentTarget.value)} /></div>
            <CategoryPicker value={iconKey} onPick={(k) => { setIconKey(k); setIconTouched(true); }} labelId="ch-cat-l" hint={!iconTouched && desc.trim() ? "เลือกให้อัตโนมัติ" : ""} />

            {step === "ask" && (
                <div class="choose-btns">
                    <button type="button" class="btn" disabled={busy} onClick={personal}><Icon name="wallet" size={18} />{busy ? "กำลังบันทึก" : "ส่วนตัว"}</button>
                    <button type="button" class="btn ghost" disabled={busy} onClick={() => setStep("split")}><Icon name="people" size={18} />หารกับเพื่อน</button>
                </div>
            )}

            {step === "split" && (
                <div class="choose-split">
                    <div class="field">
                        <div class="hd-row"><span class="fl" id="ch-people-l">หารกับใคร <span class="mute">({chosen.length} คน)</span></span></div>
                        <div class="pstrip" role="group" aria-labelledby="ch-people-l">
                            {strip.map((m) => (
                                <button type="button" key={m} class={`pchip ${people.has(m) ? "on" : ""}`} aria-pressed={people.has(m)} onClick={() => toggle(m)}>
                                    <span class="pav-s">{people.has(m) ? <Icon name="check" size={14} /> : [...m][0]}</span>{m === me ? "ฉัน" : m}
                                </button>
                            ))}
                        </div>
                    </div>
                    <p class={`choose-each ${chosen.length > 1 ? "" : "mute"}`} role="status">
                        {chosen.length > 1 || (chosen.length === 1 && chosen[0] !== me)
                            ? <>คนละ{exact ? "" : "ประมาณ"} <b class="num">{Number(each || 0).toLocaleString("th-TH", { minimumFractionDigits: 2, maximumFractionDigits: 2 })} บาท</b> ({chosen.length} คน){people.has(me) ? "" : " ฉันจ่ายแทน"}</>
                            : "แตะชื่อเพื่อนที่หารด้วย (ฉันถูกเลือกไว้แล้ว)"}
                    </p>
                    <div class="choose-btns">
                        <button type="button" class="btn ghost" disabled={busy} onClick={() => { setErr(""); setStep("ask"); }}>ย้อนกลับ</button>
                        <button type="button" class="btn" disabled={busy} onClick={split}><Icon name="people" size={18} />{busy ? "กำลังบันทึก" : "บันทึกบิลหาร"}</button>
                    </div>
                    <button type="button" class="link choose-more" disabled={busy} onClick={() => onMoreSplit({ ...item, desc: name, icon: fa })}>ตั้งค่าเพิ่มเติม (หารไม่เท่ากัน, ผ่อน, คนอื่นจ่าย)</button>
                </div>
            )}
            {err && <p class="msg" role="alert">{err}</p>}
        </Sheet>
    );
}

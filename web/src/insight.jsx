// สรุปเชิงลึก (เปิดจากการ์ด "ใช้ไปเดือนนี้" บนหน้าแรก): กราฟรายวัน, เทียบเดือนก่อน, คาดการณ์สิ้นเดือนเทียบงบ, หมวด, ร้านที่จ่ายบ่อย, ข้อสังเกต
// ตัวเลขทั้งหมดมาจาก buildInsightModel (model.js) คำนวณจากข้อมูลที่โหลดไว้แล้ว ไม่อ่านฐานข้อมูลเพิ่ม
import { Sheet, MonthPicker } from "./ui.jsx";
import { Icon, ItemIcon, iconFor } from "./icons.jsx";
import { baht, monthShort, monthLabel } from "./model.js";

const CAT_ICON = { food: "food", bills: "bolt", goods: "bag", travel: "car", fun: "film", other: "dots" };
const CAT_TONE = ["c1", "c2", "c3", "c4", "c5", "c6"];
const b2 = (sat) => baht(sat / 100, { decimals: 2 });
const b0 = (sat) => baht(Math.round(sat / 100));

/** แท่งรายวันทั้งเดือน: วันที่ผ่านมา = แท่งขาว, วันนี้ = ทานตะวัน, วันที่ยังไม่ถึง = กรอบเส้นประสูงเท่าค่าเฉลี่ย, เส้นประแนวนอน = ค่าเฉลี่ยต่อวัน */
function DayBars({ ins }) {
    const W = ins.dim * 10.5;
    const H = 92;
    const top = Math.max(ins.maxDaySat, ins.avgSat, 1);
    const hOf = (sat) => Math.max(3, Math.round((sat / top) * H));
    const avgY = 94 - hOf(ins.avgSat);
    return (
        <svg class="ins-chart" viewBox={`0 0 ${W} 96`} preserveAspectRatio="none" role="img" aria-label={`ยอดใช้รายวัน เฉลี่ยวันละ ${b0(ins.avgSat)}${ins.isNow ? " แท่งเส้นประคือวันที่ยังไม่ถึง" : ""}`}>
            {ins.daily.map((d, i) => {
                const h = d.future ? hOf(ins.avgSat) : hOf(d.sat);
                return <rect key={d.day} x={i * 10.5} y={94 - h} width="7" height={h} rx="3.5" class={d.future ? "fu" : d.today ? "td" : ""} />;
            })}
            {ins.avgSat > 0 && <line x1="0" x2={W} y1={avgY} y2={avgY} class="avg" />}
        </svg>
    );
}

/** วงกลมสัดส่วนหมวด */
function Donut({ cats }) {
    const r = 46;
    const C = 2 * Math.PI * r;
    let acc = 0;
    return (
        <svg class="ins-donut" viewBox="0 0 120 120" aria-hidden="true">
            <circle cx="60" cy="60" r={r} class="bg" />
            {cats.map((c, i) => {
                const len = (c.percent / 100) * C;
                const el = <circle key={c.key} cx="60" cy="60" r={r} class={CAT_TONE[i] || "c6"} stroke-dasharray={`${Math.max(0, len - 2)} ${C}`} stroke-dashoffset={-acc} />;
                acc += len;
                return el;
            })}
        </svg>
    );
}

export function InsightSheet({ ins, month, onMonth, since, nowMonth, onClose }) {
    const c = ins && ins.compare;
    const f = ins && ins.forecast;
    const empty = !ins || ins.count === 0;
    const cats = ins ? ins.cats.slice(0, 6) : [];
    const shopMax = ins && ins.shops.length ? Math.max(...ins.shops.map((s) => s.sat)) : 1;
    // แถบคาดการณ์: ใช้ไปแล้ว (ทึบ) + ส่วนที่คาดว่าจะใช้ต่อ (ลาย) เทียบงบ (เส้นตั้ง)
    const scale = f && f.budgetSat > 0 ? Math.max(f.budgetSat, f.sat) : 1;
    const spentW = f && f.budgetSat > 0 ? Math.min(100, (ins.totalSat / scale) * 100) : 0;
    const foreW = f && f.budgetSat > 0 ? Math.min(100 - spentW, ((f.sat - ins.totalSat) / scale) * 100) : 0;
    const budgetX = f && f.budgetSat > 0 ? (f.budgetSat / scale) * 100 : 0;
    return (
        <Sheet title="สรุปเชิงลึก" onClose={onClose} class="sheet-wide ins-sheet">
            <MonthPicker month={month} onChange={onMonth} min={since} max={nowMonth} />
            {empty ? (
                <p class="lbl ins-empty">{monthLabel(month)} ยังไม่มีรายจ่าย</p>
            ) : (
                <>
                    <section class="card hero ins-hero" aria-label="ยอดใช้ไป">
                        <p class="lbl">{ins.isNow ? `ใช้ไปแล้ว 1 ถึง ${ins.elapsed} ${monthShort(month)}` : `ใช้ไปทั้ง ${monthLabel(month)}`} · ส่วนของฉัน</p>
                        <p class="big num">{b2(ins.totalSat)}</p>
                        {c && <span class="chip"><Icon name={c.pct > 0 ? "up" : "down"} size={14} />{c.pct === 0 ? "เท่ากับ" : c.pct > 0 ? `มากกว่า${c.label} ${c.pct}%` : `น้อยกว่า${c.label} ${-c.pct}%`}{c.pct === 0 ? c.label : ""}</span>}
                        <DayBars ins={ins} />
                        <div class="ins-axis"><span>1 {monthShort(month)}</span>{ins.isNow && <span>วันนี้</span>}<span>{ins.dim} {monthShort(month)}</span></div>
                    </section>

                    <div class="ins-stats">
                        <div class="card"><span class="lbl">เฉลี่ยต่อวัน</span><b class="num">{b0(ins.avgSat)}</b></div>
                        <div class="card"><span class="lbl">จ่ายไป</span><b class="num">{ins.count}</b><small>รายการ</small></div>
                        <div class="card"><span class="lbl">วันที่ไม่ได้ใช้</span><b class="num rcv">{ins.zeroDays}</b><small>วัน</small></div>
                    </div>

                    {f && (
                        <section class="card ins-sec" aria-label="คาดการณ์สิ้นเดือน">
                            <div class="ins-row"><h3>คาดการณ์สิ้นเดือน</h3>{f.budgetSat > 0 && <span class={`ins-tag ${f.over ? "up" : "dn"}`}>{f.over ? "เกินงบ" : "อยู่ในงบ"}</span>}</div>
                            <p><b class="mid num">ประมาณ {b0(f.sat)}</b>{f.budgetSat > 0 && <span class="lbl"> จากงบ {b0(f.budgetSat)}</span>}</p>
                            {f.budgetSat > 0 && (
                                <div class="ins-fbar" role="img" aria-label={`ใช้ไปแล้ว ${b0(ins.totalSat)} คาดว่าทั้งเดือน ${b0(f.sat)} งบ ${b0(f.budgetSat)}`}>
                                    <i class="sp" style={{ width: `${spentW}%` }} />
                                    <i class="fc" style={{ left: `${spentW}%`, width: `${Math.max(0, foreW)}%` }} />
                                    <i class="mk" style={{ left: `calc(${budgetX}% - 1px)` }} />
                                </div>
                            )}
                            <p class="lbl">
                                {f.budgetSat <= 0 ? `คิดจากค่าเฉลี่ยวันละ ${b0(ins.avgSat)} ตั้งงบได้ที่การ์ดบนหน้าแรก`
                                    : f.perDaySat > 0 ? <>ถ้าใช้ไม่เกิน <b class="num">{baht(f.perDaySat / 100)} ต่อวัน</b> จะอยู่ในงบ</>
                                    : "ใช้เกินงบแล้ว"}
                            </p>
                        </section>
                    )}

                    <section class="card ins-sec" aria-label="ใช้ไปกับอะไร">
                        <h3>ใช้ไปกับอะไร</h3>
                        <div class="ins-cats">
                            <Donut cats={cats} />
                            <ul class="plain ins-legend">
                                {cats.map((x, i) => <li key={x.key}><i class={CAT_TONE[i] || "c6"} /><span>{x.label}</span><b class="num">{x.percent}%</b></li>)}
                            </ul>
                        </div>
                        {ins.catDeltas.length > 0 && (
                            <>
                                <p class="lbl ins-sub">เทียบ{c.label}</p>
                                <ul class="plain ins-list">
                                    {ins.catDeltas.map((x) => (
                                        <li key={x.key}>
                                            <span class="ico"><Icon name={CAT_ICON[x.key] || "dots"} /></span>
                                            <span class="grow"><b>{x.label}</b><small class="num">{b2(x.sat)}</small></span>
                                            <span class={`ins-tag num ${x.diffSat > 0 ? "up" : "dn"}`}>{baht(Math.round(x.diffSat / 100), { sign: true })}</span>
                                        </li>
                                    ))}
                                </ul>
                            </>
                        )}
                    </section>

                    {ins.shops.length > 0 && (
                        <section class="card ins-sec" aria-label="ร้านที่จ่ายบ่อย">
                            <h3>ร้านที่จ่ายบ่อย</h3>
                            <ul class="plain ins-shops">
                                {ins.shops.map((s, i) => (
                                    <li key={s.name}>
                                        <div class="ins-shop">
                                            <ItemIcon desc={s.name} name={iconFor(s.icon)} size={36} iconSize={18} />
                                            <span class="grow"><b>{s.name}</b><small>{s.count} ครั้ง</small></span>
                                            <b class="num">{b2(s.sat)}</b>
                                        </div>
                                        <div class="bar ins-sbar"><i style={{ width: `${Math.max(4, Math.round((s.sat / shopMax) * 100))}%` }} class={i === 0 ? "first" : ""} /></div>
                                    </li>
                                ))}
                            </ul>
                        </section>
                    )}

                    {ins.notes.length > 0 && (
                        <section class="card ins-note" aria-label="ข้อสังเกต">
                            <span class="ico"><Icon name="sparkle" /></span>
                            <div><b>ข้อสังเกต</b>{ins.notes.map((n) => <p class="lbl" key={n}>{n}</p>)}</div>
                        </section>
                    )}
                </>
            )}
        </Sheet>
    );
}

// สรุปเชิงลึก (เปิดจากแถว "ดูสรุปเชิงลึก" ท้ายการ์ด "ใช้ไปกับอะไร" หน้าแรก): เฉพาะข้อมูลที่หน้าแรกไม่มี
// กราฟเส้นยอดสะสมเทียบเดือนก่อน, คาดการณ์สิ้นเดือนเทียบงบ, หมวดที่เปลี่ยนไป, ร้านที่จ่ายบ่อย, ข้อสังเกต
// ตัวเลขทั้งหมดมาจาก buildInsightModel (model.js) คำนวณจากข้อมูลที่โหลดไว้แล้ว ไม่อ่านฐานข้อมูลเพิ่ม
import { Sheet, MonthPicker } from "./ui.jsx";
import { Icon, ItemIcon, iconFor } from "./icons.jsx";
import { baht, monthShort, monthLabel } from "./model.js";

const CAT_ICON = { food: "food", bills: "bolt", goods: "bag", travel: "car", fun: "film", other: "dots" };
const b2 = (sat) => baht(sat / 100, { decimals: 2 });
const b0 = (sat) => baht(Math.round(sat / 100));

/** จุดของกราฟยอดสะสม (หน้าสรุป) arr = ยอดสะสมรายวัน, n = จำนวนวันของเดือนนั้น */
export function cumPoints(arr, n, w, h, pad, maxY) {
    const x = (i) => pad + (n > 1 ? (i / (n - 1)) * (w - pad * 2) : 0);
    const y = (v) => h - pad - (maxY > 0 ? (v / maxY) * (h - pad * 2) : 0);
    return { pts: arr.map((v, i) => [x(i), y(v)]), x, y };
}
const line = (pts) => pts.map(([a, b], i) => `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`).join(" ");

/**
 * กราฟเส้นยอดสะสมทั้งเดือน: เส้นขาว = เดือนนี้ (พื้นไล่สีใต้เส้น), เส้นจาง = เดือนก่อน, เส้นประ = คาดการณ์ถึงสิ้นเดือน, เส้นประทานตะวัน = งบ
 * ยอดก้อนใหญ่วันเดียวไม่ทำให้กราฟดูแปลกเหมือนกราฟแท่ง
 */
function CumChart({ ins, prevLabel }) {
    const W = 320, H = 150, P = 8;
    const f = ins.forecast;
    const budget = f && f.budgetSat > 0 ? f.budgetSat : 0;
    const last = ins.cum.length ? ins.cum[ins.cum.length - 1] : 0;
    const prevEnd = ins.prevCum ? ins.prevCum[ins.prevCum.length - 1] : 0;
    const maxY = Math.max(last, f ? f.sat : 0, prevEnd, budget, 1) * 1.12;
    const cur = cumPoints(ins.cum, ins.dim, W, H, P, maxY);
    const prev = ins.prevCum ? cumPoints(ins.prevCum, ins.prevCum.length, W, H, P, maxY) : null;
    const end = cur.pts[cur.pts.length - 1];
    const base = H - P;
    const area = cur.pts.length > 1 ? `${line(cur.pts)} L${end[0].toFixed(1)} ${base} L${cur.pts[0][0].toFixed(1)} ${base} Z` : "";
    const fx = f ? [cur.x(ins.dim - 1), cur.y(f.sat)] : null;
    const by = budget ? cur.y(budget) : 0;
    return (
        <figure class="ins-fig">
            <svg class="ins-chart" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`ยอดสะสม ${b0(last)}${f ? ` คาดว่าสิ้นเดือน ${b0(f.sat)}` : ""}${prevEnd ? ` เดือนก่อนทั้งเดือน ${b0(prevEnd)}` : ""}${budget ? ` งบ ${b0(budget)}` : ""}`}>
                <defs>
                    <linearGradient id="insFill" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0" stop-color="#ffffff" stop-opacity=".34" />
                        <stop offset="1" stop-color="#ffffff" stop-opacity="0" />
                    </linearGradient>
                </defs>
                {[0.25, 0.5, 0.75].map((g) => <line key={g} class="grid" x1={P} x2={W - P} y1={P + (H - P * 2) * g} y2={P + (H - P * 2) * g} />)}
                {budget > 0 && <line class="bud" x1={P} x2={W - P} y1={by} y2={by} />}
                {budget > 0 && <text class="bud-t" x={W - P} y={by - 5} text-anchor="end">งบ {b0(budget)}</text>}
                {prev && <path class="prev" d={line(prev.pts)} />}
                {area && <path d={area} fill="url(#insFill)" />}
                {fx && <path class="fc" d={`M${end[0].toFixed(1)} ${end[1].toFixed(1)} L${fx[0].toFixed(1)} ${fx[1].toFixed(1)}`} />}
                {cur.pts.length > 1 && <path class="cur" d={line(cur.pts)} />}
                {fx && <circle class="fc-dot" cx={fx[0]} cy={fx[1]} r="3.5" />}
                {end && <circle class="now" cx={end[0]} cy={end[1]} r="5" />}
            </svg>
            <div class="ins-axis"><span>1 {monthShort(ins.month)}</span><span>{ins.dim} {monthShort(ins.month)}</span></div>
            <figcaption class="ins-legend-h">
                <span><i class="k-cur" />{ins.isNow ? "เดือนนี้" : monthShort(ins.month)}</span>
                {prev && <span><i class="k-prev" />{prevLabel}</span>}
                {f && <span><i class="k-fc" />คาดการณ์</span>}
                {budget > 0 && <span><i class="k-bud" />งบ</span>}
            </figcaption>
        </figure>
    );
}

export function InsightSheet({ ins, month, onMonth, since, nowMonth, onClose }) {
    const c = ins && ins.compare;
    const f = ins && ins.forecast;
    const empty = !ins || ins.count === 0;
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
                        <p class="lbl">{ins.isNow ? `ถึงวันที่ ${ins.elapsed} ${monthShort(month)}` : `ทั้ง ${monthLabel(month)}`} · ส่วนของฉัน</p>
                        {c && c.pct !== 0 ? (
                            <>
                                <p class="ins-head"><Icon name={c.pct > 0 ? "up" : "down"} size={22} />{ins.isNow ? (c.pct > 0 ? "ใช้เร็วกว่า" : "ใช้ช้ากว่า") : (c.pct > 0 ? "ใช้มากกว่า" : "ใช้น้อยกว่า")} {monthShort(c.prevMonth)} <span class="num">{Math.abs(c.pct)}%</span></p>
                                <p class="ins-vs">ใช้ไป <b class="num">{b2(ins.totalSat)}</b> · {monthShort(c.prevMonth)} {ins.isNow ? "ช่วงเดียวกัน" : "ทั้งเดือน"} <b class="num">{b2(c.prevSat)}</b></p>
                            </>
                        ) : (
                            <>
                                <p class="big num">{b2(ins.totalSat)}</p>
                                {c && <span class="chip">เท่ากับ{c.label}</span>}
                            </>
                        )}
                        <CumChart ins={ins} prevLabel={c ? monthShort(c.prevMonth) : "เดือนก่อน"} />
                    </section>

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
                                {f.budgetSat <= 0 ? `คิดจากใช้ปกติวันละ ${b0(f.rateSat)} ตั้งงบได้ที่การ์ดบนหน้าแรก`
                                    : f.perDaySat > 0 ? <>ถ้าใช้ไม่เกิน <b class="num">{baht(f.perDaySat / 100)} ต่อวัน</b> จะอยู่ในงบ</>
                                    : "ใช้เกินงบแล้ว"}
                            </p>
                            {f.oneOffs && f.oneOffs.length > 0 && <p class="lbl">ไม่นับ{f.oneOffs.map((x) => `${x.desc} ${b0(x.sat)}`).join(", ")} ที่จ่ายครั้งเดียว</p>}
                        </section>
                    )}

                    {ins.catDeltas.length > 0 && (
                        <section class="card ins-sec" aria-label="หมวดที่เปลี่ยนไป">
                            <h3>อะไรเปลี่ยนไปจาก {monthShort(c.prevMonth)}</h3>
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
                        </section>
                    )}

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

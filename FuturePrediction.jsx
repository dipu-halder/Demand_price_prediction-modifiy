// import React, { useState } from 'react'
// import {
//   LineChart, Line, XAxis, YAxis, CartesianGrid,
//   Tooltip, Legend, ResponsiveContainer
// } from 'recharts'
// import styles from './FuturePrediction.module.css'

// const INFLATION = 0.055  // 5.5% per year
// const DEMAND_GROWTH = 0.04  // 4% per year

// export default function FuturePrediction({ currentPrice, predictedDemand }) {
//   const [years, setYears] = useState('')
//   const [result, setResult] = useState(null)

//   const handleForecast = () => {
//     const y = parseInt(years)
//     if (!y || y < 1 || y > 50) return

//     const futurePrice = currentPrice * Math.pow(1 + INFLATION, y)
//     const futureDemand = predictedDemand * Math.pow(1 + DEMAND_GROWTH, y)
//     const increase = futurePrice - currentPrice
//     const percent = (increase / currentPrice) * 100

//     // Build chart data
//     const chartData = []
//     for (let i = 0; i <= y; i++) {
//       chartData.push({
//         year: `Y${i}`,
//         price: parseFloat((currentPrice * Math.pow(1 + INFLATION, i)).toFixed(2)),
//         demand: parseFloat((predictedDemand * Math.pow(1 + DEMAND_GROWTH, i)).toFixed(1)),
//       })
//     }

//     setResult({
//       futurePrice: parseFloat(futurePrice.toFixed(2)),
//       futureDemand: parseFloat(futureDemand.toFixed(2)),
//       increase: parseFloat(increase.toFixed(2)),
//       percent: parseFloat(percent.toFixed(1)),
//       chartData,
//       years: y,
//     })
//   }

//   return (
//     <div className={styles.wrapper}>
//       {/* Header + Input */}
//       <div className={styles.headerCard}>
//         <div className={styles.headerRow}>
//           <span className={`${styles.tag} ${styles.tagOrange}`}>FORECAST</span>
//           <span className={styles.title}>Future Prediction</span>
//           <span className={styles.hint}>Inflation ~5.5%/yr · Demand growth ~4%/yr</span>
//         </div>

//         <div className={styles.inputRow}>
//           <div className={styles.inputGroup}>
//             <label className={styles.label}>YEARS IN FUTURE</label>
//             <input
//               className={styles.input}
//               type="number"
//               placeholder="e.g. 7"
//               value={years}
//               onChange={(e) => setYears(e.target.value)}
//               min="1"
//               max="50"
//             />
//           </div>
//           <button className={styles.forecastBtn} onClick={handleForecast}>
//             🔮 Forecast
//           </button>
//         </div>
//       </div>

//       {/* Results */}
//       {result && (
//         <div className={styles.resultsWrapper}>
//           {/* KPI row */}
//           <div className={styles.kpiRow}>
//             <div className={styles.kpiCard}>
//               <div className={styles.kpiLabel}>Price in {result.years} Years</div>
//               <div className={styles.kpiValue} style={{ color: '#f97316' }}>
//                 ₹ {result.futurePrice.toLocaleString()}
//               </div>
//               <div className={styles.kpiSub}>Inflation 5.5%/yr</div>
//             </div>
//             <div className={styles.kpiCard}>
//               <div className={styles.kpiLabel}>Future Demand</div>
//               <div className={styles.kpiValue} style={{ color: '#6366f1' }}>
//                 {result.futureDemand.toLocaleString()}
//               </div>
//               <div className={styles.kpiSub}>Units predicted</div>
//             </div>
//             <div className={styles.kpiCard}>
//               <div className={styles.kpiLabel}>Price Increase</div>
//               <div className={styles.kpiValue} style={{ color: '#10b981' }}>
//                 ₹ {result.increase.toLocaleString()}
//               </div>
//               <div className={styles.kpiSub}>From current price</div>
//             </div>
//           </div>

//           {/* Probability indicator */}
//           <div className={styles.probCard}>
//             <div className={styles.probHeader}>
//               <span className={styles.probIcon}>📊</span>
//               <span className={styles.probLabel}>PRICE INCREASE PROBABILITY INDICATOR</span>
//             </div>
//             <div className={styles.probValue}>{result.percent}%</div>
//             <div className={styles.probBar}>
//               <div
//                 className={styles.probBarFill}
//                 style={{ width: `${Math.min(result.percent, 100)}%` }}
//               />
//             </div>
//           </div>

//           {/* Chart */}
//           <div className={styles.chartCard}>
//             <div className={styles.chartHeader}>
//               <span className={`${styles.tag} ${styles.tagBlue}`}>PROJECTION</span>
//               <span className={styles.chartTitle}>Price & Demand Over Time</span>
//             </div>
//             <ResponsiveContainer width="100%" height={280}>
//               <LineChart data={result.chartData} margin={{ top: 10, right: 40, left: 10, bottom: 5 }}>
//                 <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
//                 <XAxis
//                   dataKey="year"
//                   tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
//                 />
//                 <YAxis
//                   yAxisId="left"
//                   tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
//                   tickFormatter={(v) => `₹${v}`}
//                 />
//                 <YAxis
//                   yAxisId="right"
//                   orientation="right"
//                   tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
//                   tickFormatter={(v) => `${v}u`}
//                 />
//                 <Tooltip
//                   contentStyle={{
//                     background: '#0d0d22',
//                     border: '1px solid rgba(99,102,241,0.3)',
//                     borderRadius: '8px',
//                     fontFamily: 'JetBrains Mono',
//                     fontSize: 12,
//                     color: '#f1f5f9',
//                   }}
//                   formatter={(value, name) =>
//                     name === 'Price (₹)' ? `₹${value}` : `${value} units`
//                   }
//                 />
//                 <Legend
//                   wrapperStyle={{
//                     fontFamily: 'JetBrains Mono',
//                     fontSize: 11,
//                     color: '#94a3b8',
//                   }}
//                 />
//                 <Line
//                   yAxisId="left"
//                   type="monotone"
//                   dataKey="price"
//                   stroke="#f97316"
//                   strokeWidth={2.5}
//                   dot={{ r: 4, fill: '#f97316' }}
//                   name="Price (₹)"
//                 />
//                 <Line
//                   yAxisId="right"
//                   type="monotone"
//                   dataKey="demand"
//                   stroke="#6366f1"
//                   strokeWidth={2.5}
//                   dot={{ r: 4, fill: '#6366f1' }}
//                   name="Demand (units)"
//                 />
//               </LineChart>
//             </ResponsiveContainer>
//           </div>
//         </div>
//       )}
//     </div>
//   )
// }




// new 

/**
 * FuturePrediction.jsx
 * ─────────────────────────────────────────────────────────────
 * Shows 5-year future price prediction using data from app.py:
 *   result.current_price
 *   result.future_price
 *   result.price_increase
 *   result.increase_probability  (this is actually % increase)
 *
 * Renders:
 *   • 3 stat cards  (current price / future price / % change)
 *   • Line chart    (year-by-year interpolated price trend)
 *   • Demand vs Price bar chart (current vs future demand estimate)
 * ─────────────────────────────────────────────────────────────
 */

// // FuturePrediction.jsx
// import { useState, useEffect, useRef } from 'react';
// import { TrendingUp, TrendingDown, DollarSign, Calendar, ArrowUpRight, ArrowDownRight } from 'lucide-react';

// /* ── inject styles once ─────────────────────────────── */
// const _injectStyle = (() => {
//   let done = false;
//   return () => {
//     if (done) return;
//     done = true;
//     const s = document.createElement('style');
//     s.textContent = `
//       .fp-root {
//         background: var(--color-surface);
//         border-radius: 16px;
//         border: 1.5px solid var(--color-border);
//         padding: 22px 26px 28px;
//         box-shadow: 0 1px 4px rgba(0,0,0,.05);
//       }
//       .fp-heading {
//         display: flex;
//         align-items: center;
//         gap: 10px;
//         margin-bottom: 20px;
//       }
//       .fp-heading-bar {
//         display: inline-block;
//         width: 4px;
//         height: 20px;
//         border-radius: 4px;
//         background: linear-gradient(180deg, #f59e0b, #f97316);
//       }
//       .fp-stat-grid {
//         display: grid;
//         grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//         gap: 14px;
//         margin-bottom: 22px;
//       }
//       .fp-stat-card {
//         background: var(--color-bg);
//         border-radius: 12px;
//         border: 1.5px solid var(--color-border);
//         padding: 16px 18px;
//         display: flex;
//         flex-direction: column;
//         gap: 8px;
//         transition: box-shadow .15s;
//       }
//       .fp-stat-card:hover { box-shadow: 0 4px 16px rgba(0,0,0,.09); }
//       .fp-stat-label {
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.08em;
//       }
//       .fp-stat-value {
//         font-size: 22px;
//         font-weight: 800;
//         color: var(--color-text);
//         letter-spacing: -0.5px;
//       }
//       .fp-stat-badge {
//         display: inline-flex;
//         align-items: center;
//         gap: 4px;
//         font-size: 11px;
//         font-weight: 700;
//         padding: 3px 8px;
//         border-radius: 20px;
//         width: fit-content;
//       }
//       .fp-charts-row {
//         display: grid;
//         grid-template-columns: 1fr 1fr;
//         gap: 18px;
//       }
//       @media (max-width: 700px) {
//         .fp-charts-row { grid-template-columns: 1fr; }
//       }
//       .fp-chart-box {
//         background: var(--color-bg);
//         border-radius: 12px;
//         border: 1.5px solid var(--color-border);
//         padding: 14px 16px 10px;
//       }
//       .fp-chart-title {
//         font-size: 12px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.07em;
//         margin-bottom: 12px;
//       }
//       .fp-canvas { width: 100% !important; height: 200px !important; }
//     `;
//     document.head.appendChild(s);
//   };
// })();

// /* ── helpers ────────────────────────────────────────── */
// function lerp(a, b, t) { return a + (b - a) * t; }

// function buildYearPoints(currentPrice, futurePrice, years = 5) {
//   const now = new Date().getFullYear();
//   return Array.from({ length: years + 1 }, (_, i) => ({
//     year: now + i,
//     price: parseFloat(lerp(currentPrice, futurePrice, i / years).toFixed(2)),
//   }));
// }

// /* ── mini SVG line chart ────────────────────────────── */
// function LineChart({ points, color = '#f59e0b' }) {
//   const W = 400, H = 160, PAD = { top: 12, right: 12, bottom: 28, left: 44 };
//   const innerW = W - PAD.left - PAD.right;
//   const innerH = H - PAD.top - PAD.bottom;

//   const prices = points.map(p => p.price);
//   const minP = Math.min(...prices) * 0.97;
//   const maxP = Math.max(...prices) * 1.02;

//   const xScale = (i) => PAD.left + (i / (points.length - 1)) * innerW;
//   const yScale = (v) => PAD.top + innerH - ((v - minP) / (maxP - minP)) * innerH;

//   const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i)} ${yScale(p.price)}`).join(' ');
//   const areaD = pathD + ` L ${xScale(points.length - 1)} ${PAD.top + innerH} L ${xScale(0)} ${PAD.top + innerH} Z`;

//   return (
//     <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200, overflow: 'visible' }}>
//       <defs>
//         <linearGradient id="fpGrad" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%" stopColor={color} stopOpacity="0.25" />
//           <stop offset="100%" stopColor={color} stopOpacity="0.02" />
//         </linearGradient>
//       </defs>

//       {/* grid lines */}
//       {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
//         const y = PAD.top + innerH * t;
//         const val = lerp(maxP, minP, t).toFixed(0);
//         return (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--color-border)" strokeWidth="1" />
//             <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="9" fill="var(--color-muted)">₹{val}</text>
//           </g>
//         );
//       })}

//       {/* area fill */}
//       <path d={areaD} fill="url(#fpGrad)" />

//       {/* line */}
//       <path d={pathD} fill="none" stroke={color} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

//       {/* dots + year labels */}
//       {points.map((p, i) => (
//         <g key={i}>
//           <circle cx={xScale(i)} cy={yScale(p.price)} r={3.5} fill={color} stroke="var(--color-surface)" strokeWidth="2" />
//           <text x={xScale(i)} y={H - 6} textAnchor="middle" fontSize="9" fill="var(--color-muted)">{p.year}</text>
//         </g>
//       ))}
//     </svg>
//   );
// }

// /* ── mini SVG bar chart ─────────────────────────────── */
// function BarChart({ currentPrice, futurePrice, currentDemand }) {
//   const futureDemand = Math.round(currentDemand * (futurePrice > currentPrice ? 0.88 : 1.07)); // demand drops as price rises
//   const bars = [
//     { label: 'Now',    price: currentPrice, demand: currentDemand, color: '#3b82f6' },
//     { label: '+5 Yrs', price: futurePrice,  demand: futureDemand,  color: '#f59e0b' },
//   ];

//   const W = 300, H = 160, PAD = { top: 14, right: 16, bottom: 28, left: 44 };
//   const innerW = W - PAD.left - PAD.right;
//   const innerH = H - PAD.top - PAD.bottom;
//   const maxD = Math.max(...bars.map(b => b.demand)) * 1.15;

//   const barW = 52, gap = innerW / bars.length;

//   return (
//     <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200, overflow: 'visible' }}>
//       {[0, 0.5, 1].map((t, i) => {
//         const y = PAD.top + innerH * t;
//         const val = Math.round(maxD * (1 - t));
//         return (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y} stroke="var(--color-border)" strokeWidth="1" />
//             <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="9" fill="var(--color-muted)">{val}</text>
//           </g>
//         );
//       })}

//       {bars.map((b, i) => {
//         const h = (b.demand / maxD) * innerH;
//         const x = PAD.left + i * gap + (gap - barW) / 2;
//         const y = PAD.top + innerH - h;
//         return (
//           <g key={i}>
//             <rect x={x} y={y} width={barW} height={h} rx={6} fill={b.color} fillOpacity={0.85} />
//             <text x={x + barW / 2} y={y - 4} textAnchor="middle" fontSize="9.5" fontWeight="700" fill={b.color}>{b.demand}</text>
//             <text x={x + barW / 2} y={H - 6} textAnchor="middle" fontSize="9" fill="var(--color-muted)">{b.label}</text>
//           </g>
//         );
//       })}
//     </svg>
//   );
// }

// /* ── main component ─────────────────────────────────── */
// export default function FuturePrediction({ result }) {
//   _injectStyle();

//   if (!result) return null;

//   const {
//     current_price        = 0,
//     future_price         = 0,
//     price_increase       = 0,
//     increase_probability = 0,   // % change from backend
//     predicted_demand     = 0,
//   } = result;

//   const isUp       = price_increase >= 0;
//   const pct        = Math.abs(increase_probability).toFixed(1);
//   const yearPoints = buildYearPoints(current_price, future_price);

//   return (
//     <div className="fp-root">
//       {/* heading */}
//       <div className="fp-heading">
//         <span className="fp-heading-bar" />
//         <div>
//           <div style={{ fontSize: 15, fontWeight: 700, color: 'var(--color-text)' }}>
//             5-Year Price Prediction
//           </div>
//           <div style={{ fontSize: 12, color: 'var(--color-muted)', marginTop: 1 }}>
//             Powered by app.py Linear Regression · Demand impact estimated
//           </div>
//         </div>
//       </div>

//       {/* stat cards */}
//       <div className="fp-stat-grid">
//         {/* Current Price */}
//         <div className="fp-stat-card">
//           <div className="fp-stat-label">Current Price</div>
//           <div className="fp-stat-value">₹{current_price.toFixed(2)}</div>
//           <span className="fp-stat-badge" style={{ background: '#eff6ff', color: '#2563eb' }}>
//             <Calendar size={10} /> Today
//           </span>
//         </div>

//         {/* Future Price */}
//         <div className="fp-stat-card">
//           <div className="fp-stat-label">Predicted Price (5 Yrs)</div>
//           <div className="fp-stat-value" style={{ color: isUp ? '#f59e0b' : '#10b981' }}>
//             ₹{future_price.toFixed(2)}
//           </div>
//           <span className="fp-stat-badge" style={{ background: isUp ? '#fffbeb' : '#f0fdf4', color: isUp ? '#d97706' : '#059669' }}>
//             {isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
//             {isUp ? '+' : '-'}₹{Math.abs(price_increase).toFixed(2)}
//           </span>
//         </div>

//         {/* % Change */}
//         <div className="fp-stat-card">
//           <div className="fp-stat-label">Price Change %</div>
//           <div className="fp-stat-value" style={{ color: isUp ? '#ef4444' : '#10b981' }}>
//             {isUp ? '+' : '-'}{pct}%
//           </div>
//           <span className="fp-stat-badge" style={{ background: isUp ? '#fef2f2' : '#f0fdf4', color: isUp ? '#dc2626' : '#059669' }}>
//             {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
//             {isUp ? 'Price Rising' : 'Price Falling'}
//           </span>
//         </div>
//       </div>

//       {/* charts row */}
//       <div className="fp-charts-row">
//         <div className="fp-chart-box">
//           <div className="fp-chart-title">📈 Price Trend (Year by Year)</div>
//           <LineChart points={yearPoints} color={isUp ? '#f59e0b' : '#10b981'} />
//         </div>
//         <div className="fp-chart-box">
//           <div className="fp-chart-title">📊 Demand Impact (Now vs +5 Yrs)</div>
//           <BarChart
//             currentPrice={current_price}
//             futurePrice={future_price}
//             currentDemand={predicted_demand}
//           />
//         </div>
//       </div>

//       {/* footer note */}
//       <div style={{ marginTop: 14, fontSize: 11.5, color: 'var(--color-muted)', borderTop: '1px solid var(--color-border)', paddingTop: 12 }}>
//         ℹ️ Price forecast uses Linear Regression trained on <code>Demand_data.csv</code> (year → current_price).
//         Demand impact is estimated: demand typically drops ~12% when price rises over 5 years.
//         Actual results may vary with market conditions.
//       </div>
//     </div>
//   );
// }

// import { useState, useEffect } from 'react';
// import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Calendar, Zap } from 'lucide-react';

// const API_BASE = 'http://localhost:5000';

// /* ── CSS Injection ─────────────────────────────────────────── */
// const _injectStyle = (() => {
//   let done = false;
//   return () => {
//     if (done) return;
//     done = true;
//     const s = document.createElement('style');
//     s.textContent = `
//       @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

//       /* ── Root card ── */
//       .fp-root {
//         background: var(--color-surface);
//         border-radius: 20px;
//         border: 1.5px solid var(--color-border);
//         padding: 28px 30px 32px;
//         box-shadow: 0 2px 12px rgba(0,0,0,.07);
//         position: relative;
//         overflow: hidden;
//       }
//       .fp-root::before {
//         content: '';
//         position: absolute;
//         top: 0; right: 0;
//         width: 260px; height: 260px;
//         background: radial-gradient(circle at top right, rgba(245,158,11,.07) 0%, transparent 70%);
//         pointer-events: none;
//       }

//       /* ── Section heading ── */
//       .fp-heading {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         margin-bottom: 22px;
//       }
//       .fp-heading-bar {
//         display: inline-block;
//         width: 4px; height: 24px;
//         border-radius: 4px;
//         background: linear-gradient(180deg, #f59e0b, #f97316);
//         flex-shrink: 0;
//       }
//       .fp-heading-title {
//         font-family: 'Syne', sans-serif;
//         font-size: 16px;
//         font-weight: 800;
//         color: var(--color-text);
//         letter-spacing: -0.3px;
//       }
//       .fp-heading-sub {
//         font-size: 12px;
//         color: var(--color-muted);
//         margin-top: 2px;
//         font-family: 'DM Mono', monospace;
//       }

//       /* ── Year input row ── */
//       .fp-input-row {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         margin-bottom: 24px;
//         flex-wrap: wrap;
//         background: var(--color-bg);
//         border: 1.5px solid var(--color-border);
//         border-radius: 14px;
//         padding: 14px 18px;
//       }
//       .fp-input-label {
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.09em;
//         white-space: nowrap;
//       }
//       .fp-year-input {
//         width: 90px;
//         padding: 9px 12px;
//         border-radius: 10px;
//         border: 1.5px solid var(--color-border);
//         background: var(--color-surface);
//         color: var(--color-text);
//         font-size: 15px;
//         font-weight: 800;
//         font-family: 'DM Mono', monospace;
//         outline: none;
//         transition: border-color .15s, box-shadow .15s;
//         text-align: center;
//       }
//       .fp-year-input:focus {
//         border-color: #f59e0b;
//         box-shadow: 0 0 0 3px rgba(245,158,11,.15);
//       }
//       .fp-year-hint {
//         font-size: 11.5px;
//         color: var(--color-muted);
//         font-family: 'DM Mono', monospace;
//       }

//       /* ── Slider ── */
//       .fp-slider-wrap {
//         flex: 1;
//         min-width: 140px;
//         display: flex;
//         flex-direction: column;
//         gap: 4px;
//       }
//       .fp-slider {
//         -webkit-appearance: none;
//         width: 100%;
//         height: 5px;
//         border-radius: 4px;
//         background: linear-gradient(to right, #f59e0b var(--pct, 0%), var(--color-border) var(--pct, 0%));
//         outline: none;
//         cursor: pointer;
//       }
//       .fp-slider::-webkit-slider-thumb {
//         -webkit-appearance: none;
//         width: 18px; height: 18px;
//         border-radius: 50%;
//         background: #f59e0b;
//         border: 3px solid var(--color-surface);
//         box-shadow: 0 2px 6px rgba(245,158,11,.4);
//         transition: transform .1s;
//       }
//       .fp-slider::-webkit-slider-thumb:hover { transform: scale(1.2); }
//       .fp-slider-ticks {
//         display: flex;
//         justify-content: space-between;
//         font-size: 9.5px;
//         color: var(--color-muted);
//         font-family: 'DM Mono', monospace;
//         padding: 0 2px;
//       }

//       /* ── Predict button ── */
//       .fp-btn {
//         display: flex;
//         align-items: center;
//         gap: 7px;
//         padding: 10px 24px;
//         border-radius: 10px;
//         background: linear-gradient(135deg, #f59e0b, #f97316);
//         color: #fff;
//         font-weight: 800;
//         font-size: 13px;
//         font-family: 'Syne', sans-serif;
//         border: none;
//         cursor: pointer;
//         box-shadow: 0 4px 14px rgba(245,158,11,.35);
//         transition: all .15s;
//         white-space: nowrap;
//       }
//       .fp-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(245,158,11,.45); }
//       .fp-btn:active { transform: translateY(0); }
//       .fp-btn:disabled { background: #93c5fd; box-shadow: none; cursor: not-allowed; transform: none; }

//       /* ── Error box ── */
//       .fp-error {
//         padding: 11px 15px;
//         border-radius: 10px;
//         background: #fef2f2;
//         border: 1px solid #fecaca;
//         color: #dc2626;
//         font-size: 13px;
//         margin-bottom: 18px;
//       }

//       /* ── Stat cards grid ── */
//       .fp-stat-grid {
//         display: grid;
//         grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//         gap: 14px;
//         margin-bottom: 22px;
//       }
//       .fp-stat-card {
//         background: var(--color-bg);
//         border-radius: 14px;
//         border: 1.5px solid var(--color-border);
//         padding: 18px 20px;
//         display: flex;
//         flex-direction: column;
//         gap: 8px;
//         position: relative;
//         overflow: hidden;
//         transition: transform .15s, box-shadow .15s;
//       }
//       .fp-stat-card:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,.08); }
//       .fp-stat-card::after {
//         content: '';
//         position: absolute;
//         bottom: 0; left: 0; right: 0;
//         height: 3px;
//         border-radius: 0 0 14px 14px;
//         background: var(--fp-card-accent, #e2e8f0);
//       }
//       .fp-stat-label {
//         font-size: 10.5px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.09em;
//         font-family: 'DM Mono', monospace;
//       }
//       .fp-stat-value {
//         font-size: 26px;
//         font-weight: 800;
//         color: var(--color-text);
//         letter-spacing: -1px;
//         font-family: 'Syne', sans-serif;
//         line-height: 1;
//       }
//       .fp-stat-badge {
//         display: inline-flex;
//         align-items: center;
//         gap: 4px;
//         font-size: 11px;
//         font-weight: 700;
//         padding: 4px 10px;
//         border-radius: 20px;
//         width: fit-content;
//         font-family: 'DM Mono', monospace;
//       }

//       /* ── Charts grid ── */
//       .fp-charts-row {
//         display: grid;
//         grid-template-columns: 3fr 2fr;
//         gap: 16px;
//         margin-bottom: 16px;
//       }
//       @media(max-width: 720px) { .fp-charts-row { grid-template-columns: 1fr; } }
//       .fp-chart-box {
//         background: var(--color-bg);
//         border-radius: 14px;
//         border: 1.5px solid var(--color-border);
//         padding: 16px 18px 12px;
//         overflow: hidden;
//       }
//       .fp-chart-title {
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.08em;
//         margin-bottom: 14px;
//         font-family: 'DM Mono', monospace;
//         display: flex;
//         align-items: center;
//         gap: 6px;
//       }

//       /* ── Loading shimmer ── */
//       @keyframes fp-shimmer {
//         0%   { background-position: -600px 0; }
//         100% { background-position: 600px 0; }
//       }
//       .fp-loading {
//         height: 200px;
//         border-radius: 10px;
//         background: linear-gradient(90deg, var(--color-border) 25%, var(--color-bg) 50%, var(--color-border) 75%);
//         background-size: 600px 100%;
//         animation: fp-shimmer 1.4s infinite linear;
//       }

//       /* ── Milestone badges row ── */
//       .fp-milestones {
//         display: flex;
//         flex-wrap: wrap;
//         gap: 8px;
//         margin-top: 14px;
//         padding-top: 14px;
//         border-top: 1px solid var(--color-border);
//       }
//       .fp-milestone {
//         display: flex;
//         align-items: center;
//         gap: 6px;
//         padding: 5px 12px;
//         border-radius: 20px;
//         font-size: 11px;
//         font-weight: 700;
//         font-family: 'DM Mono', monospace;
//         background: var(--color-bg);
//         border: 1.5px solid var(--color-border);
//         color: var(--color-text);
//       }
//       .fp-milestone-dot {
//         width: 7px; height: 7px;
//         border-radius: 50%;
//         background: #f59e0b;
//         flex-shrink: 0;
//       }

//       /* ── Footer note ── */
//       .fp-footer {
//         font-size: 11px;
//         color: var(--color-muted);
//         border-top: 1px solid var(--color-border);
//         padding-top: 14px;
//         margin-top: 4px;
//         font-family: 'DM Mono', monospace;
//         line-height: 1.6;
//       }

//       /* ── Animations ── */
//       @keyframes fp-fadein {
//         from { opacity: 0; transform: translateY(10px); }
//         to   { opacity: 1; transform: translateY(0); }
//       }
//       .fp-animate { animation: fp-fadein .35s ease both; }
//       .fp-animate-d1 { animation-delay: .05s; }
//       .fp-animate-d2 { animation-delay: .10s; }
//       .fp-animate-d3 { animation-delay: .15s; }
//       .fp-animate-d4 { animation-delay: .20s; }
//     `;
//     document.head.appendChild(s);
//   };
// })();

// /* ── Helpers ────────────────────────────────────────────────── */
// function lerp(a, b, t) { return a + (b - a) * t; }

// function buildYearPoints(currentPrice, futurePrice, years) {
//   const now = new Date().getFullYear();
//   // For long spans, sample key years instead of every year
//   const step = years > 20 ? Math.ceil(years / 20) : 1;
//   const pts = [];
//   for (let i = 0; i <= years; i += step) {
//     pts.push({
//       year: now + i,
//       price: parseFloat(lerp(currentPrice, futurePrice, i / years).toFixed(2)),
//     });
//   }
//   // Always include the last year
//   if (pts[pts.length - 1].year !== now + years) {
//     pts.push({ year: now + years, price: parseFloat(futurePrice.toFixed(2)) });
//   }
//   return pts;
// }

// /* ── Line Chart SVG ─────────────────────────────────────────── */
// function LineChart({ points, color = '#f59e0b', years }) {
//   const W = 500, H = 180;
//   const PAD = { top: 14, right: 16, bottom: 32, left: 48 };
//   const innerW = W - PAD.left - PAD.right;
//   const innerH = H - PAD.top - PAD.bottom;

//   const prices = points.map(p => p.price);
//   const minP = Math.min(...prices) * 0.97;
//   const maxP = Math.max(...prices) * 1.02;

//   const xScale = i => PAD.left + (i / (points.length - 1)) * innerW;
//   const yScale = v => PAD.top + innerH - ((v - minP) / (maxP - minP)) * innerH;

//   const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i).toFixed(1)} ${yScale(p.price).toFixed(1)}`).join(' ');
//   const areaD = pathD + ` L ${xScale(points.length - 1).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} L ${xScale(0).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} Z`;

//   const gridLines = 5;
//   // Show only a subset of year labels to avoid crowding
//   const labelEvery = Math.ceil(points.length / 6);

//   return (
//     <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200, overflow: 'visible' }}>
//       <defs>
//         <linearGradient id="fpLineGrad" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%"   stopColor={color} stopOpacity="0.3" />
//           <stop offset="100%" stopColor={color} stopOpacity="0.02" />
//         </linearGradient>
//       </defs>

//       {/* Grid lines */}
//       {Array.from({ length: gridLines }, (_, i) => {
//         const t = i / (gridLines - 1);
//         const y = PAD.top + innerH * t;
//         const val = lerp(maxP, minP, t);
//         return (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y}
//               stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4 3" />
//             <text x={PAD.left - 5} y={y + 4} textAnchor="end" fontSize="9" fill="var(--color-muted)">
//               ₹{val.toFixed(0)}
//             </text>
//           </g>
//         );
//       })}

//       {/* Area fill */}
//       <path d={areaD} fill="url(#fpLineGrad)" />

//       {/* Line */}
//       <path d={pathD} fill="none" stroke={color} strokeWidth="2.5"
//         strokeLinecap="round" strokeLinejoin="round" />

//       {/* Points + year labels */}
//       {points.map((p, i) => {
//         const showLabel = i === 0 || i === points.length - 1 || i % labelEvery === 0;
//         return (
//           <g key={i}>
//             <circle cx={xScale(i)} cy={yScale(p.price)} r={i === 0 || i === points.length - 1 ? 5 : 3}
//               fill={color} stroke="var(--color-surface)" strokeWidth="2" />
//             {showLabel && (
//               <text x={xScale(i)} y={H - 8} textAnchor="middle" fontSize="8.5" fill="var(--color-muted)">
//                 {p.year}
//               </text>
//             )}
//           </g>
//         );
//       })}
//     </svg>
//   );
// }

// /* ── Bar Chart SVG ──────────────────────────────────────────── */
// function BarChart({ currentPrice, futurePrice, currentDemand }) {
//   const futureDemand = Math.round(currentDemand * (futurePrice > currentPrice ? 0.88 : 1.07));
//   const bars = [
//     { label: 'Now',    demand: currentDemand, color: '#3b82f6' },
//     { label: 'Future', demand: futureDemand,  color: '#f59e0b' },
//   ];
//   const W = 280, H = 180;
//   const PAD = { top: 18, right: 16, bottom: 32, left: 46 };
//   const innerW = W - PAD.left - PAD.right;
//   const innerH = H - PAD.top - PAD.bottom;
//   const maxD = Math.max(...bars.map(b => b.demand)) * 1.2;
//   const barW = 50;
//   const gap = innerW / bars.length;

//   return (
//     <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200, overflow: 'visible' }}>
//       {[0, 0.5, 1].map((t, i) => {
//         const y = PAD.top + innerH * t;
//         const val = Math.round(maxD * (1 - t));
//         return (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y}
//               stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4 3" />
//             <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="9" fill="var(--color-muted)">{val}</text>
//           </g>
//         );
//       })}
//       {bars.map((b, i) => {
//         const h = (b.demand / maxD) * innerH;
//         const x = PAD.left + i * gap + (gap - barW) / 2;
//         const y = PAD.top + innerH - h;
//         return (
//           <g key={i}>
//             <rect x={x} y={y} width={barW} height={h} rx={8}
//               fill={b.color} fillOpacity={0.85} />
//             <text x={x + barW / 2} y={y - 5} textAnchor="middle"
//               fontSize="10" fontWeight="700" fill={b.color}>{b.demand}</text>
//             <text x={x + barW / 2} y={H - 8} textAnchor="middle"
//               fontSize="9" fill="var(--color-muted)">{b.label}</text>
//           </g>
//         );
//       })}
//     </svg>
//   );
// }

// /* ── Milestone generator ─────────────────────────────────────── */
// function getMilestones(currentPrice, futurePrice, years) {
//   const now = new Date().getFullYear();
//   const checkpoints = [5, 10, 15, 20, 30, 40, 50].filter(y => y < years);
//   return checkpoints.map(y => ({
//     year: now + y,
//     price: lerp(currentPrice, futurePrice, y / years),
//   }));
// }

// /* ── Main Component ──────────────────────────────────────────── */
// export default function FuturePrediction({ result }) {
//   _injectStyle();

//   const [years,   setYears]   = useState(5);
//   const [fpData,  setFpData]  = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error,   setError]   = useState(null);

//   // Auto-fetch when result arrives
//   useEffect(() => {
//     if (result?.current_price) fetchFuture(5);
//   }, [result]);

//   // Update slider gradient CSS var
//   const sliderPct = ((years - 1) / 49 * 100).toFixed(1);

//   async function fetchFuture(y) {
//     if (!result?.current_price) return;
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await fetch(`${API_BASE}/api/predict_future`, {
//         method:  'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           price: result.current_price,
//           years: y,
//         }),
//       });
//       if (!res.ok) {
//         const err = await res.json();
//         throw new Error(err.error || 'Backend error');
//       }
//       const data = await res.json();
//       setFpData(data);
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   if (!result) return null;

//   const isUp       = fpData ? fpData.price_increase >= 0 : true;
//   const yearPoints = fpData
//     ? buildYearPoints(fpData.current_price, fpData.future_price, fpData.years)
//     : [];
//   const milestones = fpData
//     ? getMilestones(fpData.current_price, fpData.future_price, fpData.years)
//     : [];

//   return (
//     <div className="fp-root">

//       {/* Heading */}
//       <div className="fp-heading">
//         <span className="fp-heading-bar" />
//         <div>
//           <div className="fp-heading-title">Future Price Prediction</div>
//           <div className="fp-heading-sub">
//             Linear Regression · upto 50 years · Demand_data.csv
//           </div>
//         </div>
//       </div>

//       {/* ── Year Input Row ── */}
//       <div className="fp-input-row">
//         <span className="fp-input-label">Years to predict</span>

//         {/* Number input */}
//         <input
//           type="number"
//           className="fp-year-input"
//           min="1"
//           max="50"
//           value={years}
//           onChange={e => {
//             const v = Math.max(1, Math.min(50, Number(e.target.value) || 1));
//             setYears(v);
//           }}
//         />
//         <span className="fp-year-hint">yr (1–50)</span>

//         {/* Slider */}
//         <div className="fp-slider-wrap">
//           <input
//             type="range"
//             className="fp-slider"
//             min="1"
//             max="50"
//             value={years}
//             style={{ '--pct': `${sliderPct}%` }}
//             onChange={e => setYears(Number(e.target.value))}
//           />
//           <div className="fp-slider-ticks">
//             {[1, 10, 20, 30, 40, 50].map(t => <span key={t}>{t}y</span>)}
//           </div>
//         </div>

//         {/* Button */}
//         <button
//           className="fp-btn"
//           onClick={() => fetchFuture(years)}
//           disabled={loading}
//         >
//           <Zap size={14} />
//           {loading ? 'Predicting…' : `Predict ${years}yr →`}
//         </button>
//       </div>

//       {/* Error */}
//       {error && (
//         <div className="fp-error">⚠️ {error}</div>
//       )}

//       {/* ── Results ── */}
//       {loading && !fpData && (
//         <div className="fp-loading" />
//       )}

//       {fpData && (
//         <>
//           {/* Stat Cards */}
//           <div className="fp-stat-grid">
//             {/* Current price */}
//             <div className="fp-stat-card fp-animate" style={{ '--fp-card-accent': '#3b82f6' }}>
//               <div className="fp-stat-label">Current Price</div>
//               <div className="fp-stat-value">₹{fpData.current_price.toFixed(2)}</div>
//               <span className="fp-stat-badge" style={{ background:'#eff6ff', color:'#2563eb' }}>
//                 <Calendar size={10} /> Today · {new Date().getFullYear()}
//               </span>
//             </div>

//             {/* Future price */}
//             <div className="fp-stat-card fp-animate fp-animate-d1" style={{ '--fp-card-accent': isUp ? '#f59e0b' : '#10b981' }}>
//               <div className="fp-stat-label">Price in {fpData.years} Yrs ({new Date().getFullYear() + fpData.years})</div>
//               <div className="fp-stat-value" style={{ color: isUp ? '#f59e0b' : '#10b981' }}>
//                 ₹{fpData.future_price.toFixed(2)}
//               </div>
//               <span className="fp-stat-badge" style={{ background: isUp ? '#fffbeb' : '#f0fdf4', color: isUp ? '#d97706' : '#059669' }}>
//                 {isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
//                 {isUp ? '+' : '-'}₹{Math.abs(fpData.price_increase).toFixed(2)} change
//               </span>
//             </div>

//             {/* % change */}
//             <div className="fp-stat-card fp-animate fp-animate-d2" style={{ '--fp-card-accent': isUp ? '#ef4444' : '#10b981' }}>
//               <div className="fp-stat-label">Total Change %</div>
//               <div className="fp-stat-value" style={{ color: isUp ? '#ef4444' : '#10b981' }}>
//                 {isUp ? '+' : '-'}{Math.abs(fpData.increase_probability).toFixed(1)}%
//               </div>
//               <span className="fp-stat-badge" style={{ background: isUp ? '#fef2f2' : '#f0fdf4', color: isUp ? '#dc2626' : '#059669' }}>
//                 {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
//                 {isUp ? 'Rising' : 'Falling'} trend
//               </span>
//             </div>

//             {/* Yearly avg */}
//             <div className="fp-stat-card fp-animate fp-animate-d3" style={{ '--fp-card-accent': '#8b5cf6' }}>
//               <div className="fp-stat-label">Avg / Year Change</div>
//               <div className="fp-stat-value" style={{ color: '#8b5cf6' }}>
//                 {(fpData.increase_probability / fpData.years).toFixed(2)}%
//               </div>
//               <span className="fp-stat-badge" style={{ background:'#f5f3ff', color:'#7c3aed' }}>
//                 Per year avg · {fpData.years}yr span
//               </span>
//             </div>
//           </div>

//           {/* Charts */}
//           <div className="fp-charts-row fp-animate fp-animate-d4">
//             <div className="fp-chart-box">
//               <div className="fp-chart-title">
//                 📈 Price Trend — {new Date().getFullYear()} to {new Date().getFullYear() + fpData.years}
//               </div>
//               {loading
//                 ? <div className="fp-loading" />
//                 : <LineChart points={yearPoints} color={isUp ? '#f59e0b' : '#10b981'} years={fpData.years} />
//               }
//             </div>
//             <div className="fp-chart-box">
//               <div className="fp-chart-title">📊 Demand Impact (Now vs Future)</div>
//               {loading
//                 ? <div className="fp-loading" />
//                 : <BarChart
//                     currentPrice={fpData.current_price}
//                     futurePrice={fpData.future_price}
//                     currentDemand={result.predicted_demand}
//                   />
//               }
//             </div>
//           </div>

//           {/* Milestones */}
//           {milestones.length > 0 && (
//             <div className="fp-milestones">
//               <span style={{ fontSize:11, fontWeight:700, color:'var(--color-muted)', textTransform:'uppercase', letterSpacing:'0.08em', fontFamily:"'DM Mono', monospace" }}>
//                 Milestones →
//               </span>
//               {milestones.map(m => (
//                 <div key={m.year} className="fp-milestone">
//                   <span className="fp-milestone-dot" />
//                   {m.year}: ₹{m.price.toFixed(2)}
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Footer */}
//           <div className="fp-footer">
//             ℹ️ Price forecast via Linear Regression on <code>Demand_data.csv</code>.
//             Demand impact: ~12% drop on price rise. Milestone prices are linearly interpolated.
//             Actual results may vary. Max span supported: <strong>50 years</strong>.
//           </div>
//         </>
//       )}
//     </div>
//   );
// }


// import { useState, useEffect } from 'react';
// import { TrendingUp, TrendingDown, ArrowUpRight, ArrowDownRight, Calendar, Zap } from 'lucide-react';

// const API_BASE = 'http://localhost:5000';

// /* ── CSS Injection ─────────────────────────────────────────── */
// const _injectStyle = (() => {
//   let done = false;
//   return () => {
//     if (done) return;
//     done = true;
//     const s = document.createElement('style');
//     s.textContent = `
//       @import url('https://fonts.googleapis.com/css2?family=Syne:wght@400;600;700;800&family=DM+Mono:wght@400;500&display=swap');

//       /* ── Root card ── */
//       .fp-root {
//         background: var(--color-surface);
//         border-radius: 20px;
//         border: 1.5px solid var(--color-border);
//         padding: 28px 30px 32px;
//         box-shadow: 0 2px 12px rgba(0,0,0,.07);
//         position: relative;
//         overflow: hidden;
//       }
//       .fp-root::before {
//         content: '';
//         position: absolute;
//         top: 0; right: 0;
//         width: 260px; height: 260px;
//         background: radial-gradient(circle at top right, rgba(245,158,11,.07) 0%, transparent 70%);
//         pointer-events: none;
//       }

//       /* ── Section heading ── */
//       .fp-heading {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         margin-bottom: 22px;
//       }
//       .fp-heading-bar {
//         display: inline-block;
//         width: 4px; height: 24px;
//         border-radius: 4px;
//         background: linear-gradient(180deg, #f59e0b, #f97316);
//         flex-shrink: 0;
//       }
//       .fp-heading-title {
//         font-family: 'Syne', sans-serif;
//         font-size: 16px;
//         font-weight: 800;
//         color: var(--color-text);
//         letter-spacing: -0.3px;
//       }
//       .fp-heading-sub {
//         font-size: 12px;
//         color: var(--color-muted);
//         margin-top: 2px;
//         font-family: 'DM Mono', monospace;
//       }

//       /* ── Year input row ── */
//       .fp-input-row {
//         display: flex;
//         align-items: center;
//         gap: 12px;
//         margin-bottom: 24px;
//         flex-wrap: wrap;
//         background: var(--color-bg);
//         border: 1.5px solid var(--color-border);
//         border-radius: 14px;
//         padding: 14px 18px;
//       }
//       .fp-input-label {
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.09em;
//         white-space: nowrap;
//       }
//       .fp-year-input {
//         width: 90px;
//         padding: 9px 12px;
//         border-radius: 10px;
//         border: 1.5px solid var(--color-border);
//         background: var(--color-surface);
//         color: var(--color-text);
//         font-size: 15px;
//         font-weight: 800;
//         font-family: 'DM Mono', monospace;
//         outline: none;
//         transition: border-color .15s, box-shadow .15s;
//         text-align: center;
//       }
//       .fp-year-input:focus {
//         border-color: #f59e0b;
//         box-shadow: 0 0 0 3px rgba(245,158,11,.15);
//       }
//       .fp-year-hint {
//         font-size: 11.5px;
//         color: var(--color-muted);
//         font-family: 'DM Mono', monospace;
//       }

//       /* ── Slider ── */
//       .fp-slider-wrap {
//         flex: 1;
//         min-width: 140px;
//         display: flex;
//         flex-direction: column;
//         gap: 4px;
//       }
//       .fp-slider {
//         -webkit-appearance: none;
//         width: 100%;
//         height: 5px;
//         border-radius: 4px;
//         background: linear-gradient(to right, #f59e0b var(--pct, 0%), var(--color-border) var(--pct, 0%));
//         outline: none;
//         cursor: pointer;
//       }
//       .fp-slider::-webkit-slider-thumb {
//         -webkit-appearance: none;
//         width: 18px; height: 18px;
//         border-radius: 50%;
//         background: #f59e0b;
//         border: 3px solid var(--color-surface);
//         box-shadow: 0 2px 6px rgba(245,158,11,.4);
//         transition: transform .1s;
//       }
//       .fp-slider::-webkit-slider-thumb:hover { transform: scale(1.2); }
//       .fp-slider-ticks {
//         display: flex;
//         justify-content: space-between;
//         font-size: 9.5px;
//         color: var(--color-muted);
//         font-family: 'DM Mono', monospace;
//         padding: 0 2px;
//       }

//       /* ── Predict button ── */
//       .fp-btn {
//         display: flex;
//         align-items: center;
//         gap: 7px;
//         padding: 10px 24px;
//         border-radius: 10px;
//         background: linear-gradient(135deg, #f59e0b, #f97316);
//         color: #fff;
//         font-weight: 800;
//         font-size: 13px;
//         font-family: 'Syne', sans-serif;
//         border: none;
//         cursor: pointer;
//         box-shadow: 0 4px 14px rgba(245,158,11,.35);
//         transition: all .15s;
//         white-space: nowrap;
//       }
//       .fp-btn:hover { transform: translateY(-1px); box-shadow: 0 6px 18px rgba(245,158,11,.45); }
//       .fp-btn:active { transform: translateY(0); }
//       .fp-btn:disabled { background: #93c5fd; box-shadow: none; cursor: not-allowed; transform: none; }

//       /* ── Error box ── */
//       .fp-error {
//         padding: 11px 15px;
//         border-radius: 10px;
//         background: #fef2f2;
//         border: 1px solid #fecaca;
//         color: #dc2626;
//         font-size: 13px;
//         margin-bottom: 18px;
//       }

//       /* ── Stat cards grid ── */
//       .fp-stat-grid {
//         display: grid;
//         grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
//         gap: 14px;
//         margin-bottom: 22px;
//       }
//       .fp-stat-card {
//         background: var(--color-bg);
//         border-radius: 14px;
//         border: 1.5px solid var(--color-border);
//         padding: 18px 20px;
//         display: flex;
//         flex-direction: column;
//         gap: 8px;
//         position: relative;
//         overflow: hidden;
//         transition: transform .15s, box-shadow .15s;
//       }
//       .fp-stat-card:hover { transform: translateY(-2px); box-shadow: 0 6px 18px rgba(0,0,0,.08); }
//       .fp-stat-card::after {
//         content: '';
//         position: absolute;
//         bottom: 0; left: 0; right: 0;
//         height: 3px;
//         border-radius: 0 0 14px 14px;
//         background: var(--fp-card-accent, #e2e8f0);
//       }
//       .fp-stat-label {
//         font-size: 10.5px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.09em;
//         font-family: 'DM Mono', monospace;
//       }
//       .fp-stat-value {
//         font-size: 26px;
//         font-weight: 800;
//         color: var(--color-text);
//         letter-spacing: -1px;
//         font-family: 'Syne', sans-serif;
//         line-height: 1;
//       }
//       .fp-stat-badge {
//         display: inline-flex;
//         align-items: center;
//         gap: 4px;
//         font-size: 11px;
//         font-weight: 700;
//         padding: 4px 10px;
//         border-radius: 20px;
//         width: fit-content;
//         font-family: 'DM Mono', monospace;
//       }

//       /* ── Charts grid ── */
//       .fp-charts-row {
//         display: grid;
//         grid-template-columns: 3fr 2fr;
//         gap: 16px;
//         margin-bottom: 16px;
//       }
//       @media(max-width: 720px) { .fp-charts-row { grid-template-columns: 1fr; } }
//       .fp-chart-box {
//         background: var(--color-bg);
//         border-radius: 14px;
//         border: 1.5px solid var(--color-border);
//         padding: 16px 18px 12px;
//         overflow: hidden;
//       }
//       .fp-chart-title {
//         font-size: 11px;
//         font-weight: 700;
//         color: var(--color-muted);
//         text-transform: uppercase;
//         letter-spacing: 0.08em;
//         margin-bottom: 14px;
//         font-family: 'DM Mono', monospace;
//         display: flex;
//         align-items: center;
//         gap: 6px;
//       }

//       /* ── Loading shimmer ── */
//       @keyframes fp-shimmer {
//         0%   { background-position: -600px 0; }
//         100% { background-position: 600px 0; }
//       }
//       .fp-loading {
//         height: 200px;
//         border-radius: 10px;
//         background: linear-gradient(90deg, var(--color-border) 25%, var(--color-bg) 50%, var(--color-border) 75%);
//         background-size: 600px 100%;
//         animation: fp-shimmer 1.4s infinite linear;
//       }

//       /* ── Milestone badges row ── */
//       .fp-milestones {
//         display: flex;
//         flex-wrap: wrap;
//         gap: 8px;
//         margin-top: 14px;
//         padding-top: 14px;
//         border-top: 1px solid var(--color-border);
//       }
//       .fp-milestone {
//         display: flex;
//         align-items: center;
//         gap: 6px;
//         padding: 5px 12px;
//         border-radius: 20px;
//         font-size: 11px;
//         font-weight: 700;
//         font-family: 'DM Mono', monospace;
//         background: var(--color-bg);
//         border: 1.5px solid var(--color-border);
//         color: var(--color-text);
//       }
//       .fp-milestone-dot {
//         width: 7px; height: 7px;
//         border-radius: 50%;
//         background: #f59e0b;
//         flex-shrink: 0;
//       }

//       /* ── Footer note ── */
//       .fp-footer {
//         font-size: 11px;
//         color: var(--color-muted);
//         border-top: 1px solid var(--color-border);
//         padding-top: 14px;
//         margin-top: 4px;
//         font-family: 'DM Mono', monospace;
//         line-height: 1.6;
//       }

//       /* ── Animations ── */
//       @keyframes fp-fadein {
//         from { opacity: 0; transform: translateY(10px); }
//         to   { opacity: 1; transform: translateY(0); }
//       }
//       .fp-animate { animation: fp-fadein .35s ease both; }
//       .fp-animate-d1 { animation-delay: .05s; }
//       .fp-animate-d2 { animation-delay: .10s; }
//       .fp-animate-d3 { animation-delay: .15s; }
//       .fp-animate-d4 { animation-delay: .20s; }
//     `;
//     document.head.appendChild(s);
//   };
// })();

// /* ── Helpers ────────────────────────────────────────────────── */
// function lerp(a, b, t) { return a + (b - a) * t; }

// function buildYearPoints(currentPrice, futurePrice, years) {
//   const now = new Date().getFullYear();
//   // For long spans, sample key years instead of every year
//   const step = years > 20 ? Math.ceil(years / 20) : 1;
//   const pts = [];
//   for (let i = 0; i <= years; i += step) {
//     pts.push({
//       year: now + i,
//       price: parseFloat(lerp(currentPrice, futurePrice, i / years).toFixed(2)),
//     });
//   }
//   // Always include the last year
//   if (pts[pts.length - 1].year !== now + years) {
//     pts.push({ year: now + years, price: parseFloat(futurePrice.toFixed(2)) });
//   }
//   return pts;
// }

// /* ── Line Chart SVG ─────────────────────────────────────────── */
// function LineChart({ points, color = '#f59e0b', years }) {
//   const W = 500, H = 180;
//   const PAD = { top: 14, right: 16, bottom: 32, left: 48 };
//   const innerW = W - PAD.left - PAD.right;
//   const innerH = H - PAD.top - PAD.bottom;

//   const prices = points.map(p => p.price);
//   const minP = Math.min(...prices) * 0.97;
//   const maxP = Math.max(...prices) * 1.02;

//   const xScale = i => PAD.left + (i / (points.length - 1)) * innerW;
//   const yScale = v => PAD.top + innerH - ((v - minP) / (maxP - minP)) * innerH;

//   const pathD = points.map((p, i) => `${i === 0 ? 'M' : 'L'} ${xScale(i).toFixed(1)} ${yScale(p.price).toFixed(1)}`).join(' ');
//   const areaD = pathD + ` L ${xScale(points.length - 1).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} L ${xScale(0).toFixed(1)} ${(PAD.top + innerH).toFixed(1)} Z`;

//   const gridLines = 5;
//   // Show only a subset of year labels to avoid crowding
//   const labelEvery = Math.ceil(points.length / 6);

//   return (
//     <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200, overflow: 'visible' }}>
//       <defs>
//         <linearGradient id="fpLineGrad" x1="0" y1="0" x2="0" y2="1">
//           <stop offset="0%"   stopColor={color} stopOpacity="0.3" />
//           <stop offset="100%" stopColor={color} stopOpacity="0.02" />
//         </linearGradient>
//       </defs>

//       {/* Grid lines */}
//       {Array.from({ length: gridLines }, (_, i) => {
//         const t = i / (gridLines - 1);
//         const y = PAD.top + innerH * t;
//         const val = lerp(maxP, minP, t);
//         return (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y}
//               stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4 3" />
//             <text x={PAD.left - 5} y={y + 4} textAnchor="end" fontSize="9" fill="var(--color-muted)">
//               ₹{val.toFixed(0)}
//             </text>
//           </g>
//         );
//       })}

//       {/* Area fill */}
//       <path d={areaD} fill="url(#fpLineGrad)" />

//       {/* Line */}
//       <path d={pathD} fill="none" stroke={color} strokeWidth="2.5"
//         strokeLinecap="round" strokeLinejoin="round" />

//       {/* Points + year labels */}
//       {points.map((p, i) => {
//         const showLabel = i === 0 || i === points.length - 1 || i % labelEvery === 0;
//         return (
//           <g key={i}>
//             <circle cx={xScale(i)} cy={yScale(p.price)} r={i === 0 || i === points.length - 1 ? 5 : 3}
//               fill={color} stroke="var(--color-surface)" strokeWidth="2" />
//             {showLabel && (
//               <text x={xScale(i)} y={H - 8} textAnchor="middle" fontSize="8.5" fill="var(--color-muted)">
//                 {p.year}
//               </text>
//             )}
//           </g>
//         );
//       })}
//     </svg>
//   );
// }

// /* ── Bar Chart SVG ──────────────────────────────────────────── */
// function BarChart({ currentPrice, futurePrice, currentDemand }) {
//   const futureDemand = Math.round(currentDemand * (futurePrice > currentPrice ? 0.88 : 1.07));
//   const bars = [
//     { label: 'Now',    demand: currentDemand, color: '#3b82f6' },
//     { label: 'Future', demand: futureDemand,  color: '#f59e0b' },
//   ];
//   const W = 280, H = 180;
//   const PAD = { top: 18, right: 16, bottom: 32, left: 46 };
//   const innerW = W - PAD.left - PAD.right;
//   const innerH = H - PAD.top - PAD.bottom;
//   const maxD = Math.max(...bars.map(b => b.demand)) * 1.2;
//   const barW = 50;
//   const gap = innerW / bars.length;

//   return (
//     <svg viewBox={`0 0 ${W} ${H}`} style={{ width: '100%', height: 200, overflow: 'visible' }}>
//       {[0, 0.5, 1].map((t, i) => {
//         const y = PAD.top + innerH * t;
//         const val = Math.round(maxD * (1 - t));
//         return (
//           <g key={i}>
//             <line x1={PAD.left} y1={y} x2={W - PAD.right} y2={y}
//               stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4 3" />
//             <text x={PAD.left - 4} y={y + 4} textAnchor="end" fontSize="9" fill="var(--color-muted)">{val}</text>
//           </g>
//         );
//       })}
//       {bars.map((b, i) => {
//         const h = (b.demand / maxD) * innerH;
//         const x = PAD.left + i * gap + (gap - barW) / 2;
//         const y = PAD.top + innerH - h;
//         return (
//           <g key={i}>
//             <rect x={x} y={y} width={barW} height={h} rx={8}
//               fill={b.color} fillOpacity={0.85} />
//             <text x={x + barW / 2} y={y - 5} textAnchor="middle"
//               fontSize="10" fontWeight="700" fill={b.color}>{b.demand}</text>
//             <text x={x + barW / 2} y={H - 8} textAnchor="middle"
//               fontSize="9" fill="var(--color-muted)">{b.label}</text>
//           </g>
//         );
//       })}
//     </svg>
//   );
// }

// /* ── Milestone generator ─────────────────────────────────────── */
// function getMilestones(currentPrice, futurePrice, years) {
//   const now = new Date().getFullYear();
//   const checkpoints = [5, 10, 15, 20, 30, 40, 50].filter(y => y < years);
//   return checkpoints.map(y => ({
//     year: now + y,
//     price: lerp(currentPrice, futurePrice, y / years),
//   }));
// }

// /* ── Main Component ──────────────────────────────────────────── */
// export default function FuturePrediction({ result }) {
//   _injectStyle();

//   const [years,   setYears]   = useState(5);
//   const [fpData,  setFpData]  = useState(null);
//   const [loading, setLoading] = useState(false);
//   const [error,   setError]   = useState(null);

//   // Reset output when a new forecast result arrives (user must click Predict button)
//   useEffect(() => {
//     setFpData(null);
//     setError(null);
//     setYears(5);
//   }, [result]);

//   // Update slider gradient CSS var
//   const sliderPct = ((years - 1) / 49 * 100).toFixed(1);

//   async function fetchFuture(y) {
//     if (!result?.current_price) return;
//     setLoading(true);
//     setError(null);
//     try {
//       const res = await fetch(`${API_BASE}/api/predict_future`, {
//         method:  'POST',
//         headers: { 'Content-Type': 'application/json' },
//         body: JSON.stringify({
//           price: result.current_price,
//           years: y,
//         }),
//       });
//       if (!res.ok) {
//         const err = await res.json();
//         throw new Error(err.error || 'Backend error');
//       }
//       const data = await res.json();
//       setFpData(data);
//     } catch (e) {
//       setError(e.message);
//     } finally {
//       setLoading(false);
//     }
//   }

//   if (!result) return null;

//   const isUp       = fpData ? fpData.price_increase >= 0 : true;
//   const yearPoints = fpData
//     ? buildYearPoints(fpData.current_price, fpData.future_price, fpData.years)
//     : [];
//   const milestones = fpData
//     ? getMilestones(fpData.current_price, fpData.future_price, fpData.years)
//     : [];

//   return (
//     <div className="fp-root">

//       {/* Heading */}
//       <div className="fp-heading">
//         <span className="fp-heading-bar" />
//         <div>
//           <div className="fp-heading-title">Future Price Prediction</div>
//           <div className="fp-heading-sub">
//             Linear Regression · upto 50 years · Years select karo aur Predict dabao
//           </div>
//         </div>
//       </div>

//       {/* ── Year Input Row ── */}
//       <div className="fp-input-row">
//         <span className="fp-input-label">Years to predict</span>

//         {/* Number input */}
//         <input
//           type="number"
//           className="fp-year-input"
//           min="1"
//           max="50"
//           value={years}
//           onChange={e => {
//             const v = Math.max(1, Math.min(50, Number(e.target.value) || 1));
//             setYears(v);
//           }}
//         />
//         <span className="fp-year-hint">yr (1–50)</span>

//         {/* Slider */}
//         <div className="fp-slider-wrap">
//           <input
//             type="range"
//             className="fp-slider"
//             min="1"
//             max="50"
//             value={years}
//             style={{ '--pct': `${sliderPct}%` }}
//             onChange={e => setYears(Number(e.target.value))}
//           />
//           <div className="fp-slider-ticks">
//             {[1, 10, 20, 30, 40, 50].map(t => <span key={t}>{t}y</span>)}
//           </div>
//         </div>

//         {/* Button */}
//         <button
//           className="fp-btn"
//           onClick={() => fetchFuture(years)}
//           disabled={loading}
//         >
//           <Zap size={14} />
//           {loading ? 'Predicting…' : `Predict ${years}yr →`}
//         </button>
//       </div>

//       {/* Error */}
//       {error && (
//         <div className="fp-error">⚠️ {error}</div>
//       )}

//       {/* ── Results ── */}
//       {loading && !fpData && (
//         <div className="fp-loading" />
//       )}

//       {fpData && (
//         <>
//           {/* Stat Cards */}
//           <div className="fp-stat-grid">
//             {/* Predicted Demand */}
//             <div className="fp-stat-card fp-animate" style={{ '--fp-card-accent': '#2563eb' }}>
//               <div className="fp-stat-label">Predicted Demand</div>
//               <div className="fp-stat-value" style={{ color: '#2563eb' }}>
//                 {result.predicted_demand.toLocaleString()}
//               </div>
//               <span className="fp-stat-badge" style={{ background:'#eff6ff', color:'#2563eb' }}>
//                 Units · {result.model_used || 'RandomForest'}
//               </span>
//             </div>

//             {/* Current price */}
//             <div className="fp-stat-card fp-animate" style={{ '--fp-card-accent': '#3b82f6' }}>
//               <div className="fp-stat-label">Current Price</div>
//               <div className="fp-stat-value">₹{fpData.current_price.toFixed(2)}</div>
//               <span className="fp-stat-badge" style={{ background:'#eff6ff', color:'#2563eb' }}>
//                 <Calendar size={10} /> Today · {new Date().getFullYear()}
//               </span>
//             </div>

//             {/* Future price */}
//             <div className="fp-stat-card fp-animate fp-animate-d1" style={{ '--fp-card-accent': isUp ? '#f59e0b' : '#10b981' }}>
//               <div className="fp-stat-label">Price in {fpData.years} Yrs ({new Date().getFullYear() + fpData.years})</div>
//               <div className="fp-stat-value" style={{ color: isUp ? '#f59e0b' : '#10b981' }}>
//                 ₹{fpData.future_price.toFixed(2)}
//               </div>
//               <span className="fp-stat-badge" style={{ background: isUp ? '#fffbeb' : '#f0fdf4', color: isUp ? '#d97706' : '#059669' }}>
//                 {isUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
//                 {isUp ? '+' : '-'}₹{Math.abs(fpData.price_increase).toFixed(2)} change
//               </span>
//             </div>

//             {/* % change */}
//             <div className="fp-stat-card fp-animate fp-animate-d2" style={{ '--fp-card-accent': isUp ? '#ef4444' : '#10b981' }}>
//               <div className="fp-stat-label">Total Change %</div>
//               <div className="fp-stat-value" style={{ color: isUp ? '#ef4444' : '#10b981' }}>
//                 {isUp ? '+' : '-'}{Math.abs(fpData.increase_probability).toFixed(1)}%
//               </div>
//               <span className="fp-stat-badge" style={{ background: isUp ? '#fef2f2' : '#f0fdf4', color: isUp ? '#dc2626' : '#059669' }}>
//                 {isUp ? <TrendingUp size={10} /> : <TrendingDown size={10} />}
//                 {isUp ? 'Rising' : 'Falling'} trend
//               </span>
//             </div>

//             {/* Yearly avg */}
//             <div className="fp-stat-card fp-animate fp-animate-d3" style={{ '--fp-card-accent': '#8b5cf6' }}>
//               <div className="fp-stat-label">Avg / Year Change</div>
//               <div className="fp-stat-value" style={{ color: '#8b5cf6' }}>
//                 {(fpData.increase_probability / fpData.years).toFixed(2)}%
//               </div>
//               <span className="fp-stat-badge" style={{ background:'#f5f3ff', color:'#7c3aed' }}>
//                 Per year avg · {fpData.years}yr span
//               </span>
//             </div>
//           </div>

//           {/* Charts */}
//           <div className="fp-charts-row fp-animate fp-animate-d4">
//             <div className="fp-chart-box">
//               <div className="fp-chart-title">
//                 📈 Price Trend — {new Date().getFullYear()} to {new Date().getFullYear() + fpData.years}
//               </div>
//               {loading
//                 ? <div className="fp-loading" />
//                 : <LineChart points={yearPoints} color={isUp ? '#f59e0b' : '#10b981'} years={fpData.years} />
//               }
//             </div>
//             <div className="fp-chart-box">
//               <div className="fp-chart-title">📊 Demand Impact (Now vs Future)</div>
//               {loading
//                 ? <div className="fp-loading" />
//                 : <BarChart
//                     currentPrice={fpData.current_price}
//                     futurePrice={fpData.future_price}
//                     currentDemand={result.predicted_demand}
//                   />
//               }
//             </div>
//           </div>

//           {/* Milestones */}
//           {milestones.length > 0 && (
//             <div className="fp-milestones">
//               <span style={{ fontSize:11, fontWeight:700, color:'var(--color-muted)', textTransform:'uppercase', letterSpacing:'0.08em', fontFamily:"'DM Mono', monospace" }}>
//                 Milestones →
//               </span>
//               {milestones.map(m => (
//                 <div key={m.year} className="fp-milestone">
//                   <span className="fp-milestone-dot" />
//                   {m.year}: ₹{m.price.toFixed(2)}
//                 </div>
//               ))}
//             </div>
//           )}

//           {/* Footer */}
//           <div className="fp-footer">
//             ℹ️ Price forecast via Linear Regression on <code>Demand_data.csv</code>.
//             Demand impact: ~12% drop on price rise. Milestone prices are linearly interpolated.
//             Actual results may vary. Max span supported: <strong>50 years</strong>.
//           </div>
//         </>
//       )}
//     </div>
//   );
// }

import { useState, useEffect } from 'react';
import {
  TrendingUp, TrendingDown,
  ArrowUpRight, ArrowDownRight,
  Calendar, Zap, Package,
} from 'lucide-react';
import styles from './FuturePrediction.module.css';

const API_BASE = 'http://localhost:5000';

/* ─────────────────────────────────────────────────────────────
   DEMAND ELASTICITY MODEL
   Price elasticity of demand = -1.5 (realistic for FMCG)
   Formula: futureDemand = currentDemand * (futurePrice / currentPrice) ^ elasticity
   If price doubles (+100%) → demand falls by ~58%
   If price rises  +20%     → demand falls by ~28%
   If price rises  +5%      → demand falls by ~7%
   Works in both directions — if future price drops, demand rises.
──────────────────────────────────────────────────────────────── */
const PRICE_ELASTICITY = -1.5;

function calcFutureDemand(currentDemand, currentPrice, futurePrice) {
  if (!currentPrice || currentPrice === 0) return currentDemand;
  const ratio        = futurePrice / currentPrice;
  const futureDemand = Math.round(currentDemand * Math.pow(ratio, PRICE_ELASTICITY));
  return Math.max(0, futureDemand);
}

/* ── Helpers ─────────────────────────────────────────────────── */
function lerp(a, b, t) { return a + (b - a) * t; }

function buildYearPoints(currentPrice, futurePrice, currentDemand, years) {
  const now  = new Date().getFullYear();
  const step = years > 20 ? Math.ceil(years / 20) : 1;
  const pts  = [];

  for (let i = 0; i <= years; i += step) {
    const t     = i / years;
    const price = parseFloat(lerp(currentPrice, futurePrice, t).toFixed(2));
    const demand = calcFutureDemand(currentDemand, currentPrice, price);
    pts.push({ year: now + i, price, demand });
  }

  // Always include the final year
  const lastYear = now + years;
  if (pts[pts.length - 1].year !== lastYear) {
    pts.push({
      year:   lastYear,
      price:  parseFloat(futurePrice.toFixed(2)),
      demand: calcFutureDemand(currentDemand, currentPrice, futurePrice),
    });
  }
  return pts;
}

function getMilestones(currentPrice, futurePrice, currentDemand, years) {
  const now         = new Date().getFullYear();
  const checkpoints = [5, 10, 15, 20, 25, 30, 40, 50].filter(y => y < years);
  return checkpoints.map(y => {
    const t     = y / years;
    const price = lerp(currentPrice, futurePrice, t);
    return {
      year:   now + y,
      price,
      demand: calcFutureDemand(currentDemand, currentPrice, price),
    };
  });
}

/* ── Line Chart (price + demand dual axis) ───────────────────── */
function LineChart({ points, priceColor = '#f59e0b', demandColor = '#3b82f6' }) {
  const W   = 500, H = 200;
  const PAD = { top: 16, right: 52, bottom: 34, left: 52 };
  const iW  = W - PAD.left - PAD.right;
  const iH  = H - PAD.top  - PAD.bottom;
  const n   = points.length;

  const prices  = points.map(p => p.price);
  const demands = points.map(p => p.demand);

  const minP = Math.min(...prices)  * 0.96;
  const maxP = Math.max(...prices)  * 1.04;
  const minD = Math.min(...demands) * 0.90;
  const maxD = Math.max(...demands) * 1.10;

  const xS  = i  => PAD.left + (i / (n - 1)) * iW;
  const yP  = v  => PAD.top  + iH - ((v - minP) / (maxP - minP || 1)) * iH;
  const yD  = v  => PAD.top  + iH - ((v - minD) / (maxD - minD || 1)) * iH;

  const pricePath  = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xS(i).toFixed(1)},${yP(p.price).toFixed(1)}`).join(' ');
  const demandPath = points.map((p, i) => `${i === 0 ? 'M' : 'L'}${xS(i).toFixed(1)},${yD(p.demand).toFixed(1)}`).join(' ');
  const priceArea  = pricePath  + ` L${xS(n-1).toFixed(1)},${(PAD.top+iH).toFixed(1)} L${xS(0).toFixed(1)},${(PAD.top+iH).toFixed(1)}Z`;

  // Label every ~6 points max
  const labelEvery = Math.ceil(n / 6);

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:220, overflow:'visible' }}>
      <defs>
        <linearGradient id="fpPriceGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%"   stopColor={priceColor}  stopOpacity="0.22" />
          <stop offset="100%" stopColor={priceColor}  stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Grid lines */}
      {[0,.25,.5,.75,1].map((t,i) => (
        <line key={i}
          x1={PAD.left} y1={PAD.top + iH*t}
          x2={W-PAD.right} y2={PAD.top + iH*t}
          stroke="var(--color-border)" strokeWidth="1" strokeDasharray="4 3"
        />
      ))}

      {/* Left axis — Price */}
      {[0,.25,.5,.75,1].map((t,i) => {
        const v = lerp(maxP, minP, t);
        return (
          <text key={i}
            x={PAD.left - 5} y={PAD.top + iH*t + 4}
            textAnchor="end" fontSize="8.5" fill={priceColor} fontWeight="600"
          >₹{v.toFixed(0)}</text>
        );
      })}

      {/* Right axis — Demand */}
      {[0,.25,.5,.75,1].map((t,i) => {
        const v = lerp(maxD, minD, t);
        return (
          <text key={i}
            x={W-PAD.right+5} y={PAD.top + iH*t + 4}
            textAnchor="start" fontSize="8.5" fill={demandColor} fontWeight="600"
          >{Math.round(v)}</text>
        );
      })}

      {/* Price area + line */}
      <path d={priceArea}  fill="url(#fpPriceGrad)" />
      <path d={pricePath}  fill="none" stroke={priceColor}  strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />

      {/* Demand line */}
      <path d={demandPath} fill="none" stroke={demandColor} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" strokeDasharray="6 3" />

      {/* Year labels + dots */}
      {points.map((p, i) => {
        const showLabel = i === 0 || i === n - 1 || i % labelEvery === 0;
        return (
          <g key={i}>
            <circle cx={xS(i)} cy={yP(p.price)}  r={i===0||i===n-1?4.5:2.5} fill={priceColor}  stroke="var(--color-surface)" strokeWidth="1.5" />
            <circle cx={xS(i)} cy={yD(p.demand)} r={i===0||i===n-1?4:2}     fill={demandColor} stroke="var(--color-surface)" strokeWidth="1.5" />
            {showLabel && (
              <text x={xS(i)} y={H-8} textAnchor="middle" fontSize="8.5" fill="var(--color-muted)">{p.year}</text>
            )}
          </g>
        );
      })}

      {/* Legend */}
      <g transform={`translate(${PAD.left}, ${H - 4})`}>
        <line x1="0" y1="0" x2="16" y2="0" stroke={priceColor}  strokeWidth="2.5" />
        <text x="20" y="4" fontSize="9" fill={priceColor}  fontWeight="700">Price</text>
        <line x1="60" y1="0" x2="76" y2="0" stroke={demandColor} strokeWidth="2" strokeDasharray="5 3" />
        <text x="80" y="4" fontSize="9" fill={demandColor} fontWeight="700">Demand</text>
      </g>
    </svg>
  );
}

/* ── Bar Chart — Now vs Future (price + demand side by side) ─── */
function BarChart({ currentPrice, futurePrice, currentDemand, futureDemand }) {
  const groups = [
    { label:'Price (₹)',   now: currentPrice,  future: futurePrice,  color:'#f59e0b', unit:'₹',  toFixed:0 },
    { label:'Demand (u)', now: currentDemand, future: futureDemand, color:'#3b82f6', unit:'',   toFixed:0 },
  ];

  const W = 320, H = 200;
  const PAD = { top:18, right:16, bottom:32, left:44 };
  const iW  = W - PAD.left - PAD.right;
  const iH  = H - PAD.top  - PAD.bottom;
  const gW  = iW / groups.length;  // width per group
  const barW = 32, gap = 6;

  return (
    <svg viewBox={`0 0 ${W} ${H}`} style={{ width:'100%', height:220, overflow:'visible' }}>
      {groups.map((g, gi) => {
        const maxVal = Math.max(g.now, g.future) * 1.2 || 1;
        const x0     = PAD.left + gi * gW;

        const hNow    = (g.now    / maxVal) * iH;
        const hFuture = (g.future / maxVal) * iH;
        const xNow    = x0 + gW/2 - barW - gap/2;
        const xFuture = x0 + gW/2 + gap/2;

        const yNow    = PAD.top + iH - hNow;
        const yFuture = PAD.top + iH - hFuture;

        const isUp = g.future >= g.now;

        return (
          <g key={gi}>
            {/* Grid lines per group */}
            {[0,.5,1].map((t,i) => {
              const y   = PAD.top + iH * t;
              const val = (maxVal * (1 - t));
              return (
                <g key={i}>
                  {gi === 0 && (
                    <line x1={x0} y1={y} x2={x0+gW-2} y2={y}
                      stroke="var(--color-border)" strokeWidth="1" strokeDasharray="3 3" />
                  )}
                  {gi === 0 && (
                    <text x={PAD.left-4} y={y+4} textAnchor="end" fontSize="8.5" fill="var(--color-muted)">
                      {g.unit}{Math.round(val)}
                    </text>
                  )}
                </g>
              );
            })}

            {/* Now bar */}
            <rect x={xNow} y={yNow} width={barW} height={hNow}
              rx={6} fill={g.color} fillOpacity="0.5" />
            <text x={xNow+barW/2} y={yNow-5} textAnchor="middle"
              fontSize="9" fontWeight="700" fill={g.color}>
              {g.unit}{g.now.toFixed ? g.now.toFixed(g.toFixed) : g.now}
            </text>

            {/* Future bar */}
            <rect x={xFuture} y={yFuture} width={barW} height={hFuture}
              rx={6} fill={isUp ? g.color : '#10b981'} fillOpacity="0.9" />
            <text x={xFuture+barW/2} y={yFuture-5} textAnchor="middle"
              fontSize="9" fontWeight="700" fill={isUp ? g.color : '#10b981'}>
              {g.unit}{g.future.toFixed ? g.future.toFixed(g.toFixed) : g.future}
            </text>

            {/* Group label */}
            <text x={x0+gW/2} y={H-8} textAnchor="middle"
              fontSize="9.5" fill="var(--color-muted)" fontWeight="600">
              {g.label}
            </text>
          </g>
        );
      })}

      {/* Legend */}
      <g transform={`translate(${PAD.left}, ${H-2})`}>
        <rect x="0" y="-7" width="10" height="10" rx="3" fill="#64748b" fillOpacity="0.5" />
        <text x="14" y="4" fontSize="8.5" fill="var(--color-muted)">Now</text>
        <rect x="44" y="-7" width="10" height="10" rx="3" fill="#f59e0b" />
        <text x="58" y="4" fontSize="8.5" fill="var(--color-muted)">Future</text>
      </g>
    </svg>
  );
}

/* ── Main Component ──────────────────────────────────────────── */
export default function FuturePrediction({ result }) {
  const [years,   setYears]   = useState(5);
  const [fpData,  setFpData]  = useState(null);
  const [loading, setLoading] = useState(false);
  const [error,   setError]   = useState(null);

  // Reset when a new demand forecast is generated
  useEffect(() => {
    setFpData(null);
    setError(null);
    setYears(5);
  }, [result]);

  const sliderPct = ((years - 1) / 49 * 100).toFixed(1);

  async function fetchFuture(y) {
    if (!result?.current_price) return;
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/predict_future`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ price: result.current_price, years: y }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Backend error');
      }
      const data = await res.json();
      setFpData(data);
    } catch (e) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  if (!result) return null;

  // ── Derived values ──────────────────────────────────────────
  const currentDemand = result.predicted_demand || 0;
  const currentPrice  = result.current_price    || 0;

  // Compute future demand from elasticity (updates live with fpData)
  const futureDemand = fpData
    ? calcFutureDemand(currentDemand, currentPrice, fpData.future_price)
    : null;

  const demandDelta     = futureDemand !== null ? futureDemand - currentDemand : null;
  const demandDeltaPct  = (demandDelta !== null && currentDemand)
    ? ((demandDelta / currentDemand) * 100).toFixed(1)
    : null;
  const demandIsUp      = demandDelta !== null ? demandDelta >= 0 : null;

  const isUp       = fpData ? fpData.price_increase >= 0 : null;
  const yearPoints = fpData
    ? buildYearPoints(currentPrice, fpData.future_price, currentDemand, fpData.years)
    : [];
  const milestones = fpData
    ? getMilestones(currentPrice, fpData.future_price, currentDemand, fpData.years)
    : [];

  return (
    <div className={styles.root}>

      {/* Heading */}
      <div className={styles.heading}>
        <span className={styles.headingBar} />
        <div>
          <div className={styles.headingTitle}>Future Price &amp; Demand Prediction</div>
          <div className={styles.headingSub}>
            Price via Linear Regression · Demand via Price Elasticity model · 1–50 years
          </div>
        </div>
      </div>

      {/* Input Row */}
      <div className={styles.inputRow}>
        <span className={styles.inputLabel}>Years to predict</span>

        <input
          type="number"
          className={styles.yearInput}
          min="1" max="50"
          value={years}
          onChange={e => setYears(Math.max(1, Math.min(50, Number(e.target.value) || 1)))}
        />
        <span className={styles.yearHint}>yr (1–50)</span>

        <div className={styles.sliderWrap}>
          <input
            type="range"
            className={styles.slider}
            min="1" max="50"
            value={years}
            style={{
              background: `linear-gradient(to right, #f59e0b ${sliderPct}%, var(--color-border) ${sliderPct}%)`,
            }}
            onChange={e => setYears(Number(e.target.value))}
          />
          <div className={styles.sliderTicks}>
            {[1, 10, 20, 30, 40, 50].map(t => <span key={t}>{t}y</span>)}
          </div>
        </div>

        <button
          className={styles.btn}
          onClick={() => fetchFuture(years)}
          disabled={loading}
        >
          <Zap size={14} />
          {loading ? 'Predicting…' : `Predict ${years}yr →`}
        </button>
      </div>

      {/* Error */}
      {error && <div className={styles.error}>⚠️ {error}</div>}

      {/* Shimmer while loading first time */}
      {loading && !fpData && <div className={styles.shimmer} />}

      {/* Results */}
      {fpData && (
        <>
          {/* ── 6 Stat Cards ── */}
          <div className={styles.statGrid}>

            {/* 1. Current Demand */}
            <div className={styles.statCard} style={{ '--fp-accent': '#2563eb' }}>
              <div className={styles.statLabel}>Current Demand</div>
              <div className={styles.statValue} style={{ color:'#2563eb' }}>
                {currentDemand.toLocaleString()}
              </div>
              <span className={styles.statBadge} style={{ background:'#eff6ff', color:'#2563eb' }}>
                <Package size={10} /> Units · {new Date().getFullYear()}
              </span>
            </div>

            {/* 2. Future Demand — CHANGES with years */}
            <div className={`${styles.statCard} ${styles.animate} ${styles.delay1}`}
              style={{ '--fp-accent': demandIsUp ? '#10b981' : '#ef4444' }}>
              <div className={styles.statLabel}>
                Demand in {fpData.years} Yr ({new Date().getFullYear() + fpData.years})
              </div>
              <div className={styles.statValue} style={{ color: demandIsUp ? '#10b981' : '#ef4444' }}>
                {futureDemand.toLocaleString()}
              </div>
              <span className={styles.statBadge}
                style={{ background: demandIsUp ? '#f0fdf4':'#fef2f2', color: demandIsUp?'#059669':'#dc2626' }}>
                {demandIsUp ? <ArrowUpRight size={10} /> : <ArrowDownRight size={10} />}
                {demandIsUp ? '+' : ''}{demandDelta.toLocaleString()} units ({demandDeltaPct}%)
              </span>
            </div>

            {/* 3. Current Price */}
            <div className={`${styles.statCard} ${styles.animate} ${styles.delay2}`}
              style={{ '--fp-accent':'#3b82f6' }}>
              <div className={styles.statLabel}>Current Price</div>
              <div className={styles.statValue}>₹{fpData.current_price.toFixed(2)}</div>
              <span className={styles.statBadge} style={{ background:'#eff6ff', color:'#2563eb' }}>
                <Calendar size={10} /> Today · {new Date().getFullYear()}
              </span>
            </div>

            {/* 4. Future Price */}
            <div className={`${styles.statCard} ${styles.animate} ${styles.delay3}`}
              style={{ '--fp-accent': isUp ? '#f59e0b':'#10b981' }}>
              <div className={styles.statLabel}>
                Price in {fpData.years} Yr ({new Date().getFullYear() + fpData.years})
              </div>
              <div className={styles.statValue} style={{ color: isUp ? '#f59e0b':'#10b981' }}>
                ₹{fpData.future_price.toFixed(2)}
              </div>
              <span className={styles.statBadge}
                style={{ background: isUp?'#fffbeb':'#f0fdf4', color: isUp?'#d97706':'#059669' }}>
                {isUp ? <ArrowUpRight size={10}/> : <ArrowDownRight size={10}/>}
                {isUp?'+':'-'}₹{Math.abs(fpData.price_increase).toFixed(2)} change
              </span>
            </div>

            {/* 5. Price Change % */}
            <div className={`${styles.statCard} ${styles.animate} ${styles.delay4}`}
              style={{ '--fp-accent': isUp?'#ef4444':'#10b981' }}>
              <div className={styles.statLabel}>Price Change %</div>
              <div className={styles.statValue} style={{ color: isUp?'#ef4444':'#10b981' }}>
                {isUp?'+':'-'}{Math.abs(fpData.increase_probability).toFixed(1)}%
              </div>
              <span className={styles.statBadge}
                style={{ background: isUp?'#fef2f2':'#f0fdf4', color: isUp?'#dc2626':'#059669' }}>
                {isUp ? <TrendingUp size={10}/> : <TrendingDown size={10}/>}
                {isUp?'Rising':'Falling'} trend
              </span>
            </div>

            {/* 6. Avg Price Change per Year */}
            <div className={`${styles.statCard} ${styles.animate} ${styles.delay5}`}
              style={{ '--fp-accent':'#8b5cf6' }}>
              <div className={styles.statLabel}>Avg / Year</div>
              <div className={styles.statValue} style={{ color:'#8b5cf6' }}>
                {(fpData.increase_probability / fpData.years).toFixed(2)}%
              </div>
              <span className={styles.statBadge} style={{ background:'#f5f3ff', color:'#7c3aed' }}>
                Per year · {fpData.years}yr span
              </span>
            </div>

          </div>

          {/* ── Charts ── */}
          <div className={`${styles.chartsRow} ${styles.animate} ${styles.delay4}`}>
            <div className={styles.chartBox}>
              <div className={styles.chartTitle}>
                📈 Price &amp; Demand Trend — {new Date().getFullYear()} → {new Date().getFullYear() + fpData.years}
              </div>
              {loading
                ? <div className={styles.shimmer} />
                : <LineChart
                    points={yearPoints}
                    priceColor={isUp ? '#f59e0b' : '#10b981'}
                    demandColor={demandIsUp ? '#10b981' : '#ef4444'}
                  />
              }
            </div>
            <div className={styles.chartBox}>
              <div className={styles.chartTitle}>📊 Now vs Future Comparison</div>
              {loading
                ? <div className={styles.shimmer} />
                : <BarChart
                    currentPrice={fpData.current_price}
                    futurePrice={fpData.future_price}
                    currentDemand={currentDemand}
                    futureDemand={futureDemand}
                  />
              }
            </div>
          </div>

          {/* ── Milestones ── */}
          {milestones.length > 0 && (
            <div className={styles.milestones}>
              <span className={styles.milestonesLabel}>Milestones →</span>
              {milestones.map(m => (
                <div key={m.year} className={styles.milestone}>
                  <span className={styles.milestoneDot} />
                  {m.year}: ₹{m.price.toFixed(2)}
                  <span className={styles.milestoneDemand}>· {m.demand.toLocaleString()}u</span>
                </div>
              ))}
            </div>
          )}

          {/* ── Footer ── */}
          <div className={styles.footer}>
            ℹ️ <strong>Price</strong>: Linear Regression on <code>Demand_data.csv</code> &nbsp;·&nbsp;
            <strong>Demand</strong>: Price Elasticity model (elasticity = {PRICE_ELASTICITY}) — jab price badhti hai demand ghatti hai, aur vice versa &nbsp;·&nbsp;
            Milestone demand bhi har checkpoint pe dynamically calculated hai.
          </div>
        </>
      )}
    </div>
  );
}
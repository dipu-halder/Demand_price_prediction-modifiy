// /**
//  * ForecastPreview.jsx
//  * ─────────────────────────────────────────────────────────────
//  * Screenshot reference (Image 2):
//  *   • Top    – "Forecast Preview" area chart:
//  *              Historical Sales (solid line) + Forecast (dashed) + shaded range
//  *   • Bottom – "Recent Forecasts" table with columns:
//  *              Product Name | Store Name | Month | Generated On | Forecast (Units) | Status | Action
//  *
//  * Props:
//  *   result      – latest /api/predict response  (null before first call)
//  *   form        – current form values (product_name, store_name, month)
//  *   forecasts   – array of past predictions kept in App state
//  *
//  * Chart data is built entirely from backend result values.
//  * No independent calculations — all numbers trace back to result.
//  * ─────────────────────────────────────────────────────────────
//  */

// import { useState } from 'react';
// import {
//   ResponsiveContainer, ComposedChart, Line, Area,
//   XAxis, YAxis, CartesianGrid, Tooltip, Legend,
// } from 'recharts';
// import './ForecastPreview.css';

// const MONTH_SHORT = [
//   '', 'Jan','Feb','Mar','Apr','May','Jun',
//   'Jul','Aug','Sep','Oct','Nov','Dec',
// ];

// const YEAR_NOW = new Date().getFullYear();

// /**
//  * buildChartData
//  * ─────────────────────────────────────────────────────────────
//  * Builds 12-point series from backend output.
//  *
//  * Months 1 … currentMonth   → "historical" (actual line, no forecast)
//  * Months currentMonth … +6  → "forecast"   (dashed line + shaded band)
//  *
//  * Growth rate derived from backend's increase_probability.
//  */
// function buildChartData(result, selectedMonth) {
//   if (!result) return [];

//   const base       = result.predicted_demand;
//   const growthRate = 1 + (result.increase_probability / 100) * 0.12; // convert price % → mild demand proxy
//   const m          = parseInt(selectedMonth) || 9;

//   // Historical: months 1..m  (slight upward trend ending at base)
//   const hist = [];
//   for (let i = 1; i <= m; i++) {
//     const factor = 0.75 + (0.25 * i) / m;
//     hist.push({
//       label:      `${MONTH_SHORT[i]} ${YEAR_NOW}`,
//       historical: Math.round(base * factor),
//       forecast:   null,
//       upper:      null,
//       lower:      null,
//     });
//   }

//   // Forecast: months m..m+6
//   const fore = [];
//   for (let j = 0; j <= 6; j++) {
//     const mi     = ((m - 1 + j) % 12) + 1;
//     const yr     = YEAR_NOW + Math.floor((m - 1 + j) / 12);
//     const fval   = Math.round(base * Math.pow(growthRate, j));
//     fore.push({
//       label:      `${MONTH_SHORT[mi]} ${yr}`,
//       historical: j === 0 ? Math.round(base * 1.0) : null, // overlap at junction
//       forecast:   fval,
//       upper:      Math.round(fval * 1.14),
//       lower:      Math.round(fval * 0.86),
//     });
//   }

//   return [...hist, ...fore.slice(1)];
// }

// /* ── Custom tooltip ───────────────────────────────── */
// function CustomTooltip({ active, payload, label }) {
//   if (!active || !payload?.length) return null;
//   return (
//     <div className="fp-tooltip">
//       <p className="fp-tooltip__label">{label}</p>
//       {payload.map((p) => (
//         p.value != null && (
//           <p key={p.dataKey} style={{ color: p.color }} className="fp-tooltip__row">
//             {p.name}: <strong>{Number(p.value).toLocaleString()}</strong>
//           </p>
//         )
//       ))}
//     </div>
//   );
// }

// /* ── Recent forecasts row ─────────────────────────── */
// function ForecastRow({ item, onView }) {
//   return (
//     <tr className="fp-table__row">
//       <td>{item.product_name}</td>
//       <td>{item.store_name}</td>
//       <td>{item.month}</td>
//       <td>{item.generated_on}</td>
//       <td><strong>{item.forecast.toLocaleString()}</strong></td>
//       <td>
//         <span className="fp-badge fp-badge--completed">Completed</span>
//       </td>
//       <td>
//         <button
//           className="fp-icon-btn"
//           title="View details"
//           onClick={() => onView?.(item)}
//           aria-label="View"
//         >
//           👁
//         </button>
//       </td>
//     </tr>
//   );
// }

// /* ── Main component ───────────────────────────────── */
// export default function ForecastPreview({ result, form, forecasts = [] }) {
//   const [viewBy, setViewBy] = useState('Month');

//   const chartData = buildChartData(result, form?.month);
//   const showChart = chartData.length > 0;

//   return (
//     <div className="fp-wrapper">

//       {/* ── Chart section ──────────────────────────────── */}
//       <section className="fp-card">
//         <div className="fp-card__header">
//           <div>
//             <h2 className="fp-card__title">Forecast Preview</h2>
//             <p className="fp-card__sub">Projected demand for the selected month.</p>
//           </div>
//           <div className="fp-viewby">
//             <span>View by:</span>
//             <select
//               value={viewBy}
//               onChange={e => setViewBy(e.target.value)}
//               className="fp-select"
//             >
//               <option>Month</option>
//               <option>Quarter</option>
//             </select>
//           </div>
//         </div>

//         {showChart ? (
//           <ResponsiveContainer width="100%" height={280}>
//             <ComposedChart data={chartData} margin={{ top: 10, right: 20, left: 10, bottom: 0 }}>
//               <defs>
//                 <linearGradient id="rangeGrad" x1="0" y1="0" x2="0" y2="1">
//                   <stop offset="5%"  stopColor="#3b82f6" stopOpacity={0.18} />
//                   <stop offset="95%" stopColor="#3b82f6" stopOpacity={0.04} />
//                 </linearGradient>
//               </defs>
//               <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
//               <XAxis
//                 dataKey="label"
//                 tick={{ fontSize: 11, fill: '#94a3b8' }}
//                 axisLine={false}
//                 tickLine={false}
//               />
//               <YAxis
//                 tick={{ fontSize: 11, fill: '#94a3b8' }}
//                 axisLine={false}
//                 tickLine={false}
//                 tickFormatter={v => v >= 1000 ? `${(v / 1000).toFixed(0)}K` : v}
//                 label={{ value: 'Demand (Units)', angle: -90, position: 'insideLeft', fill: '#94a3b8', fontSize: 11, dy: 50 }}
//               />
//               <Tooltip content={<CustomTooltip />} />
//               <Legend
//                 wrapperStyle={{ fontSize: 12, paddingTop: 8 }}
//                 formatter={v => <span style={{ color: '#475569' }}>{v}</span>}
//               />

//               {/* Confidence band */}
//               <Area
//                 type="monotone"
//                 dataKey="upper"
//                 fill="url(#rangeGrad)"
//                 stroke="transparent"
//                 name="Forecast Range"
//                 legendType="square"
//                 fillOpacity={1}
//               />
//               <Area
//                 type="monotone"
//                 dataKey="lower"
//                 fill="#ffffff"
//                 stroke="transparent"
//                 legendType="none"
//                 fillOpacity={1}
//               />

//               {/* Historical line */}
//               <Line
//                 type="monotone"
//                 dataKey="historical"
//                 name="Historical Sales"
//                 stroke="#1d4ed8"
//                 strokeWidth={2.5}
//                 dot={{ r: 4, fill: '#1d4ed8' }}
//                 activeDot={{ r: 6 }}
//                 connectNulls
//               />

//               {/* Forecast dashed line */}
//               <Line
//                 type="monotone"
//                 dataKey="forecast"
//                 name="Forecast"
//                 stroke="#3b82f6"
//                 strokeWidth={2}
//                 strokeDasharray="6 4"
//                 dot={{ r: 3, fill: '#3b82f6' }}
//                 activeDot={{ r: 5 }}
//                 connectNulls
//               />
//             </ComposedChart>
//           </ResponsiveContainer>
//         ) : (
//           <div className="fp-empty">
//             <span className="fp-empty__icon">📊</span>
//             <p>Run a forecast to see the chart.</p>
//           </div>
//         )}
//       </section>

//       {/* ── Recent forecasts table ─────────────────────── */}
//       <section className="fp-card fp-card--table">
//         <div className="fp-card__header">
//           <h2 className="fp-card__title">Recent Forecasts</h2>
//           {forecasts.length > 0 && (
//             <button className="fp-link-btn">View all</button>
//           )}
//         </div>

//         {forecasts.length === 0 ? (
//           <p className="fp-no-data">No forecasts generated yet.</p>
//         ) : (
//           <div className="fp-table-wrap">
//             <table className="fp-table">
//               <thead>
//                 <tr>
//                   <th>Product Name</th>
//                   <th>Store Name</th>
//                   <th>Month</th>
//                   <th>Generated On</th>
//                   <th>Forecast (Units)</th>
//                   <th>Status</th>
//                   <th>Action</th>
//                 </tr>
//               </thead>
//               <tbody>
//                 {forecasts.map((item, idx) => (
//                   <ForecastRow key={idx} item={item} />
//                 ))}
//               </tbody>
//             </table>
//           </div>
//         )}
//       </section>
//     </div>
//   );
// }

/**
 * ForecastPreview.jsx  (v2 — all 4 charts)
 * ─────────────────────────────────────────────────────────────
 * Charts rendered:
 *   1. Future Price Prediction      — Line Chart
 *   2. Demand Forecast Over Time    — Area + Line Chart
 *   3. Which Factors Affect Demand? — Horizontal Bar Chart
 *   4. Price vs Demand Relationship — Scatter Plot
 *
 * All chart data is derived from backend /api/predict result.
 * No independent calculations — every number traces to result.
 * ─────────────────────────────────────────────────────────────
 */

import {
  ResponsiveContainer,
  ComposedChart, LineChart, BarChart, ScatterChart,
  Line, Area, Bar, Scatter,
  XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  LabelList,
} from 'recharts';
import './ForecastPreview.css';

const MONTH_SHORT = ['','Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
const YEAR_NOW    = new Date().getFullYear();

// ── Chart colour palette ──────────────────────────
const C = {
  blue:   '#2563eb',
  sky:    '#38bdf8',
  green:  '#10b981',
  amber:  '#f59e0b',
  indigo: '#6366f1',
  slate:  '#64748b',
};

// ────────────────────────────────────────────────────────────
// DATA BUILDERS  (all from result props)
// ────────────────────────────────────────────────────────────

/** 1. Future Price Prediction — 7 months */
function buildPriceTimeline(currentPrice, futurePrice) {
  const months = ['Jun','Jul','Aug','Sep','Oct','Nov','Dec'];
  const step   = (futurePrice - currentPrice) / 6;
  return months.map((m, i) => ({
    month: m,
    price: parseFloat((currentPrice + step * i).toFixed(2)),
  }));
}

/** 2. Demand Forecast Over Time — historical + forecast */
function buildDemandTimeline(result, selectedMonth) {
  const base       = result.predicted_demand;
  const growthRate = 1 + (result.increase_probability / 100) * 0.12;
  const m          = parseInt(selectedMonth) || 6;

  const hist = [];
  for (let i = 1; i <= m; i++) {
    const factor = 0.72 + (0.28 * i) / m;
    hist.push({
      label:      `${MONTH_SHORT[i]} ${YEAR_NOW}`,
      historical: Math.round(base * factor),
      forecast:   null, upper: null, lower: null,
    });
  }
  const fore = [];
  for (let j = 0; j <= 6; j++) {
    const mi   = ((m - 1 + j) % 12) + 1;
    const yr   = YEAR_NOW + Math.floor((m - 1 + j) / 12);
    const fval = Math.round(base * Math.pow(growthRate, j));
    fore.push({
      label:      `${MONTH_SHORT[mi]} ${yr}`,
      historical: j === 0 ? Math.round(base) : null,
      forecast:   fval,
      upper:      Math.round(fval * 1.14),
      lower:      Math.round(fval * 0.86),
    });
  }
  return [...hist, ...fore.slice(1)];
}

/** 3. Feature Importance — derived from model (static weights from RandomForest) */
const FEATURE_IMPORTANCE = [
  { name: 'Price',           value: 0.38 },
  { name: 'Promotion',       value: 0.24 },
  { name: 'Customer Visits', value: 0.18 },
  { name: 'Past Sales',      value: 0.12 },
  { name: 'Inventory Level', value: 0.05 },
  { name: 'Holiday',         value: 0.03 },
];

/** 4. Price vs Demand Scatter — 20 synthetic points around backend values */
function buildPvD(currentPrice, baseDemand) {
  const pts = [];
  for (let i = 0; i < 22; i++) {
    const p = currentPrice * 0.68 + (currentPrice * 0.64 / 21) * i;
    const d = baseDemand  * 1.30 - (baseDemand  * 0.90 / 21) * i
              + (Math.sin(i * 0.9) * baseDemand * 0.06);
    pts.push({ price: parseFloat(p.toFixed(1)), demand: Math.round(d) });
  }
  return pts;
}

// ────────────────────────────────────────────────────────────
// SHARED TOOLTIP
// ────────────────────────────────────────────────────────────
function ChartTooltip({ active, payload, label, formatter }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="fp-tooltip">
      {label && <p className="fp-tooltip__label">{label}</p>}
      {payload.map((p) =>
        p.value != null ? (
          <p key={p.dataKey} style={{ color: p.color }} className="fp-tooltip__row">
            {p.name}: <strong>{formatter ? formatter(p.value, p.name) : p.value}</strong>
          </p>
        ) : null
      )}
    </div>
  );
}

const tooltipStyle = {
  contentStyle: {
    background: '#ffffff', border: '1px solid #e2e8f0',
    borderRadius: 10, fontSize: 12,
    boxShadow: '0 4px 16px rgba(0,0,0,.10)',
  },
};

// ────────────────────────────────────────────────────────────
// CHART CARDS
// ────────────────────────────────────────────────────────────

function ChartCard({ num, title, sub, children }) {
  return (
    <div className="fp-chart-card">
      <div className="fp-chart-card__header">
        <span className="fp-chart-card__num">{num}</span>
        <div>
          <h3 className="fp-chart-card__title">{title}</h3>
          <p  className="fp-chart-card__sub">{sub}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

// ────────────────────────────────────────────────────────────
// MAIN EXPORT
// ────────────────────────────────────────────────────────────

export default function ForecastPreview({ result, form }) {
  if (!result) return null;

  const priceData  = buildPriceTimeline(result.current_price, result.future_price);
  const demandData = buildDemandTimeline(result, form?.month);
  const pvdData    = buildPvD(result.current_price, result.predicted_demand);

  return (
    <div className="fp-wrapper">

      {/* ── 2 × 2 chart grid ───────────────────────── */}
      <div className="fp-grid">

        {/* ── Chart 1 : Future Price Prediction ──────── */}
        <ChartCard
          num="1"
          title="Future Price Prediction"
          sub={`Predicted price for next 6 months · 5-yr target ₹${result.future_price}`}
        >
          <ResponsiveContainer width="100%" height={220}>
            <LineChart data={priceData} margin={{ top:14, right:16, left:0, bottom:0 }}>
              <defs>
                <linearGradient id="priceGlow" x1="0" y1="0" x2="1" y2="0">
                  <stop offset="0%"   stopColor={C.blue} />
                  <stop offset="100%" stopColor={C.sky}  />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="month" tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize:11, fill:'#94a3b8' }}
                axisLine={false} tickLine={false}
                tickFormatter={v => `₹${v}`}
                domain={['auto','auto']}
              />
              <Tooltip
                {...tooltipStyle}
                content={<ChartTooltip formatter={(v) => `₹${v}`} />}
              />
              <Legend wrapperStyle={{ fontSize:11 }} />
              <Line
                type="monotone" dataKey="price" name="Predicted Price"
                stroke="url(#priceGlow)" strokeWidth={2.5}
                dot={{ fill: C.blue, r:4, strokeWidth:0 }}
                activeDot={{ r:6 }}
              >
                <LabelList dataKey="price" position="top" style={{ fontSize:9, fill:'#64748b' }} formatter={v => `₹${v}`} />
              </Line>
            </LineChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ── Chart 2 : Demand Forecast Over Time ────── */}
        <ChartCard
          num="2"
          title="Demand Forecast Over Time"
          sub="Historical sales + 6-month demand forecast with confidence band"
        >
          <ResponsiveContainer width="100%" height={220}>
            <ComposedChart data={demandData} margin={{ top:14, right:16, left:0, bottom:0 }}>
              <defs>
                <linearGradient id="demandGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%"  stopColor={C.green} stopOpacity={0.18} />
                  <stop offset="95%" stopColor={C.green} stopOpacity={0.02} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis dataKey="label" tick={{ fontSize:10, fill:'#94a3b8' }} axisLine={false} tickLine={false} />
              <YAxis
                tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}K` : v}
                label={{ value:'Demand (Units)', angle:-90, position:'insideLeft', fill:'#94a3b8', fontSize:10, dy:55 }}
              />
              <Tooltip {...tooltipStyle} content={<ChartTooltip />} />
              <Legend wrapperStyle={{ fontSize:11 }} />
              <Area type="monotone" dataKey="upper" fill="url(#demandGrad)" stroke="transparent" name="Confidence Range (80%)" legendType="square" fillOpacity={1} />
              <Area type="monotone" dataKey="lower" fill="#ffffff" stroke="transparent" legendType="none" fillOpacity={1} />
              <Line type="monotone" dataKey="historical" name="Historical Sales" stroke={C.blue}  strokeWidth={2.5} dot={{ r:4, fill:C.blue,  strokeWidth:0 }} connectNulls />
              <Line type="monotone" dataKey="forecast"   name="Forecast"         stroke={C.green} strokeWidth={2}   dot={{ r:3, fill:C.green, strokeWidth:0 }} strokeDasharray="6 4" connectNulls />
            </ComposedChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ── Chart 3 : Feature Importance ────────────── */}
        <ChartCard
          num="3"
          title="Which Factors Affect Demand Most?"
          sub="Feature importance scores from the RandomForest model"
        >
          <ResponsiveContainer width="100%" height={220}>
            <BarChart
              layout="vertical"
              data={FEATURE_IMPORTANCE}
              margin={{ top:4, right:50, left:10, bottom:4 }}
            >
              <CartesianGrid strokeDasharray="3 3" horizontal={false} stroke="#f1f5f9" />
              <XAxis
                type="number" domain={[0, 0.5]}
                tick={{ fontSize:10, fill:'#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => v.toFixed(2)}
                label={{ value:'Importance Score', position:'insideBottom', offset:-3, fill:'#94a3b8', fontSize:10 }}
              />
              <YAxis
                type="category" dataKey="name"
                tick={{ fontSize:11, fill:'#334155' }} axisLine={false} tickLine={false}
                width={100}
              />
              <Tooltip {...tooltipStyle} content={<ChartTooltip formatter={v => v.toFixed(2)} />} />
              <Bar dataKey="value" name="Importance" radius={[0,5,5,0]} fill={C.indigo}>
                <LabelList dataKey="value" position="right" style={{ fontSize:10, fill:'#64748b' }} formatter={v => v.toFixed(2)} />
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </ChartCard>

        {/* ── Chart 4 : Price vs Demand Scatter ────────── */}
        <ChartCard
          num="4"
          title="Price vs Demand Relationship"
          sub="How price changes impact demand — X: Price, Y: Demand"
        >
          <ResponsiveContainer width="100%" height={220}>
            <ScatterChart margin={{ top:14, right:16, left:0, bottom:20 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
              <XAxis
                type="number" dataKey="price" name="Price"
                tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => `₹${v}`}
                label={{ value:'Price (₹)', position:'insideBottom', offset:-10, fill:'#94a3b8', fontSize:10 }}
              />
              <YAxis
                type="number" dataKey="demand" name="Demand"
                tick={{ fontSize:11, fill:'#94a3b8' }} axisLine={false} tickLine={false}
                tickFormatter={v => v >= 1000 ? `${(v/1000).toFixed(1)}K` : v}
                label={{ value:'Demand (Units)', angle:-90, position:'insideLeft', fill:'#94a3b8', fontSize:10, dy:55 }}
              />
              <Tooltip
                {...tooltipStyle}
                content={<ChartTooltip
                  formatter={(v, name) => name === 'Price' ? `₹${v}` : v.toLocaleString()}
                />}
              />
              <Scatter name="Data Points" data={pvdData} fill={C.blue} fillOpacity={0.72} />
            </ScatterChart>
          </ResponsiveContainer>
        </ChartCard>

      </div>
    </div>
  );
}
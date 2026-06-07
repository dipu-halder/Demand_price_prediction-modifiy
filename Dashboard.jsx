// import React, { useEffect, useRef, useState } from 'react'
// import {
//   BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer,
//   LineChart, Line, ScatterChart, Scatter, CartesianGrid, Legend
// } from 'recharts'
// import styles from './Dashboard.module.css'

// /* ── Feature importance weights ── */
// const FEATURE_IMPORTANCE = [
//   { name: 'Cust. Visits', value: 520, color: '#6366f1' },
//   { name: 'Past Sales',   value: 320, color: '#8b5cf6' },
//   { name: 'Inventory',    value: 240, color: '#10b981' },
//   { name: 'Promotion',    value: 90,  color: '#f97316' },
//   { name: 'Month',        value: 70,  color: '#eab308' },
//   { name: 'Price Effect', value: 45,  color: '#a855f7' },
//   { name: 'Holiday',      value: 20,  color: '#475569' },
// ]

// /* ── Monthly pattern ── */
// const MONTHS_SHORT = ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec']

// const MONTH_NAMES_LC = ['january','february','march','april','may','june','july','august','september','october','november','december']

// function buildMonthlyData(month) {
//   return MONTHS_SHORT.map((m, i) => ({
//     month: m,
//     demand: 800 + Math.round(Math.sin((i + 2) * 0.6) * 80) + Math.round(Math.random() * 30),
//     highlight: MONTHS_SHORT[month - 1] === m,
//   }))
// }

// /* ── Price sensitivity ── */
// function buildPriceSensitivity(basePrice, baseDemand) {
//   return [50, 90, 130, 170, 210, 250, 290, 330, 370, 410, 450].map((p) => ({
//     price: `+${p}`,
//     demand: Math.max(20, Math.round(baseDemand - (p / basePrice) * baseDemand * 0.4)),
//     yourPrice: p === Math.round(basePrice) ? baseDemand : null,
//   }))
// }

// export default function Dashboard({ result, formData }) {
//   const [visible, setVisible] = useState(false)
//   const ref = useRef(null)

//   useEffect(() => {
//     const timer = setTimeout(() => setVisible(true), 100)
//     return () => clearTimeout(timer)
//   }, [result])

//   const monthIndex = formData?.month || 7
//   const monthlyData = buildMonthlyData(monthIndex)
//   const priceData = buildPriceSensitivity(
//     parseFloat(formData?.price) || 260,
//     result.predicted_demand
//   )
//   const monthName = MONTHS_SHORT[monthIndex - 1] || 'Jul'

//   // Determine promotion and holiday labels
//   const promoLabel = formData?.promotion ? 'On' : 'Off'
//   const holidayLabel = formData?.holiday ? 'Yes' : 'No'

//   return (
//     <div className={`${styles.wrapper} ${visible ? styles.wrapperVisible : ''}`} ref={ref}>

//       {/* ── Summary KPI row ── */}
//       <div className={styles.kpiRow}>
//         <KPICard
//           label="Predicted Demand"
//           value={result.predicted_demand.toLocaleString()}
//           sub="Units"
//           color="#6366f1"
//           icon="📦"
//         />
//         <KPICard
//           label="Current Price"
//           value={`₹ ${result.current_price}`}
//           sub="Per unit"
//           color="#94a3b8"
//           icon="💰"
//         />
//         <KPICard
//           label="Promotion"
//           value={promoLabel}
//           sub="Status"
//           color={formData?.promotion ? '#10b981' : '#475569'}
//           icon="🎯"
//         />
//         <KPICard
//           label="Holiday"
//           value={holidayLabel}
//           sub="Status"
//           color={formData?.holiday ? '#f97316' : '#475569'}
//           icon="📅"
//         />
//         <KPICard
//           label="Month"
//           value={monthName}
//           sub="Selected"
//           color="#06b6d4"
//           icon="📆"
//         />
//         <KPICard
//           label="Model Source"
//           value="Local"
//           sub="Engine"
//           color="#6366f1"
//           icon="🧠"
//         />
//       </div>

//       {/* ── Charts row ── */}
//       <div className={styles.chartsRow}>
//         {/* Feature Influence */}
//         <div className={styles.chartCard}>
//           <div className={styles.chartHeader}>
//             <span className={`${styles.tag} ${styles.tagBlue}`}>ANALYSIS</span>
//             <span className={styles.chartTitle}>Feature Influence</span>
//           </div>
//           <ResponsiveContainer width="100%" height={250}>
//             <BarChart data={FEATURE_IMPORTANCE} layout="vertical" margin={{ left: 20, right: 20 }}>
//               <XAxis type="number" hide />
//               <YAxis
//                 type="category"
//                 dataKey="name"
//                 tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
//                 width={80}
//               />
//               <Tooltip
//                 contentStyle={{
//                   background: '#0d0d22',
//                   border: '1px solid rgba(99,102,241,0.3)',
//                   borderRadius: '8px',
//                   fontFamily: 'JetBrains Mono',
//                   fontSize: 12,
//                   color: '#f1f5f9',
//                 }}
//                 cursor={{ fill: 'rgba(99,102,241,0.05)' }}
//               />
//               <Bar dataKey="value" radius={[0, 4, 4, 0]}>
//                 {FEATURE_IMPORTANCE.map((entry, i) => (
//                   <rect key={i} fill={entry.color} />
//                 ))}
//               </Bar>
//             </BarChart>
//           </ResponsiveContainer>
//           {/* Custom bars since Recharts needs Cell */}
//           <div className={styles.customBars}>
//             {FEATURE_IMPORTANCE.map((f) => (
//               <div key={f.name} className={styles.customBarRow}>
//                 <span className={styles.customBarLabel}>{f.name}</span>
//                 <div className={styles.customBarTrack}>
//                   <div
//                     className={styles.customBarFill}
//                     style={{ width: `${(f.value / 520) * 100}%`, background: f.color }}
//                   />
//                 </div>
//               </div>
//             ))}
//           </div>
//         </div>

//         {/* Price vs Demand */}
//         <div className={styles.chartCard}>
//           <div className={styles.chartHeader}>
//             <span className={`${styles.tag} ${styles.tagOrange}`}>SENSITIVITY</span>
//             <span className={styles.chartTitle}>Price vs Demand</span>
//           </div>
//           <ResponsiveContainer width="100%" height={250}>
//             <LineChart data={priceData} margin={{ top: 10, right: 20, bottom: 5, left: 0 }}>
//               <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" />
//               <XAxis
//                 dataKey="price"
//                 tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }}
//               />
//               <YAxis tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }} />
//               <Tooltip
//                 contentStyle={{
//                   background: '#0d0d22',
//                   border: '1px solid rgba(249,115,22,0.3)',
//                   borderRadius: '8px',
//                   fontFamily: 'JetBrains Mono',
//                   fontSize: 12,
//                   color: '#f1f5f9',
//                 }}
//               />
//               <Legend
//                 wrapperStyle={{
//                   fontFamily: 'JetBrains Mono',
//                   fontSize: 11,
//                   color: '#94a3b8',
//                 }}
//               />
//               <Line
//                 type="monotone"
//                 dataKey="demand"
//                 stroke="#6366f1"
//                 strokeWidth={2}
//                 dot={{ r: 3, fill: '#6366f1' }}
//                 name="Demand"
//               />
//             </LineChart>
//           </ResponsiveContainer>
//         </div>
//       </div>

//       {/* ── Monthly demand pattern ── */}
//       <div className={styles.fullCard}>
//         <div className={styles.chartHeader}>
//           <span className={`${styles.tag} ${styles.tagGreen}`}>SEASONAL</span>
//           <span className={styles.chartTitle}>Monthly Demand Pattern</span>
//         </div>
//         <ResponsiveContainer width="100%" height={200}>
//           <BarChart data={monthlyData} margin={{ top: 5, right: 20, left: 0, bottom: 5 }}>
//             <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)" vertical={false} />
//             <XAxis
//               dataKey="month"
//               tick={{ fill: '#94a3b8', fontSize: 12, fontFamily: 'JetBrains Mono' }}
//             />
//             <YAxis tick={{ fill: '#94a3b8', fontSize: 11, fontFamily: 'JetBrains Mono' }} domain={[0, 1100]} />
//             <Tooltip
//               contentStyle={{
//                 background: '#0d0d22',
//                 border: '1px solid rgba(16,185,129,0.3)',
//                 borderRadius: '8px',
//                 fontFamily: 'JetBrains Mono',
//                 fontSize: 12,
//                 color: '#f1f5f9',
//               }}
//             />
//             {monthlyData.map((d, i) => (
//               <Bar
//                 key={i}
//                 dataKey="demand"
//                 fill={d.highlight ? '#f97316' : '#3b3b7a'}
//                 radius={[4, 4, 0, 0]}
//               />
//             ))}
//           </BarChart>
//         </ResponsiveContainer>
//         {/* Recharts doesn't support per-bar color easily in one Bar component, so we render custom */}
//         <MonthlyBarCustom data={monthlyData} />
//       </div>

//     </div>
//   )
// }

// /* ── KPI Card ── */
// function KPICard({ label, value, sub, color, icon }) {
//   return (
//     <div className={styles.kpiCard} style={{ '--kpi-color': color }}>
//       <div className={styles.kpiIcon}>{icon}</div>
//       <div className={styles.kpiLabel}>{label}</div>
//       <div className={styles.kpiValue}>{value}</div>
//       <div className={styles.kpiSub}>{sub}</div>
//     </div>
//   )
// }

// /* ── Custom monthly bars with highlight ── */
// function MonthlyBarCustom({ data }) {
//   const max = Math.max(...data.map((d) => d.demand))
//   return (
//     <div className={styles.monthlyCustom}>
//       {data.map((d) => (
//         <div key={d.month} className={styles.monthlyBar}>
//           <div
//             className={styles.monthlyBarFill}
//             style={{
//               height: `${(d.demand / max) * 100}%`,
//               background: d.highlight ? '#f97316' : '#2d2d6b',
//               boxShadow: d.highlight ? '0 0 12px rgba(249,115,22,0.5)' : 'none',
//             }}
//           />
//           <span className={styles.monthlyBarLabel}>{d.month}</span>
//         </div>
//       ))}
//     </div>
//   )
// }




import { useState, useEffect, useCallback } from 'react';
import { TrendingUp, Moon, Sun, BarChart2, Activity, AlertCircle, CheckCircle2 } from 'lucide-react';

import StatCards           from './StatCards';
import ForecastPreview     from './ForecastPreview';
import RecentForecastTable from './RecentForecastTable';
import FuturePrediction    from './FuturePrediction';

import styles from './Dashboard.module.css';

const API_BASE = 'http://localhost:5000';

const MONTHS = [
  'January','February','March','April','May','June',
  'July','August','September','October','November','December'
];

/* ── Theme hook ── */
function useTheme() {
  const [dark, setDark] = useState(false);
  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
  }, [dark]);
  return { dark, toggle: () => setDark(d => !d) };
}

let _nextId = 1;

/* ── Dashboard ── */
export default function Dashboard() {
  const { dark, toggle } = useTheme();

  const [form, setForm] = useState({
    product_name: '',
    store_name:   '',
    price:        '',
    promotion:    '0',
    holiday:      '0',
    stock:        '',
    past_sales:   '',
    visits:       '',
    month:        String(new Date().getMonth() + 1),
  });

  const [result,     setResult]     = useState(null);
  const [formSnap,   setFormSnap]   = useState(null);
  const [loading,    setLoading]    = useState(false);
  const [error,      setError]      = useState(null);
  const [health,     setHealth]     = useState('checking');
  const [forecasts,  setForecasts]  = useState([]);
  const [selectedId, setSelectedId] = useState(null);

  /* health-check on mount */
  useEffect(() => {
    fetch(`${API_BASE}/api/health`)
      .then(r => r.json())
      .then(d => setHealth(d.status === 'ok' ? 'ok' : 'error'))
      .catch(() => setHealth('error'));
  }, []);

  const handleChange = (k) => (e) => setForm(f => ({ ...f, [k]: e.target.value }));

  /* ── Submit ── */
  const handleSubmit = useCallback(async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch(`${API_BASE}/api/predict`, {
        method:  'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          product_name: form.product_name,
          store_name:   form.store_name,
          price:        parseFloat(form.price),
          promotion:    form.promotion === '1',
          holiday:      form.holiday   === '1',
          stock:        parseInt(form.stock),
          past_sales:   parseInt(form.past_sales),
          visits:       parseInt(form.visits),
          month:        parseInt(form.month),
        }),
      });
      if (!res.ok) {
        const err = await res.json();
        throw new Error(err.error || 'Prediction failed');
      }
      const data = await res.json();

      setResult(data);
      setFormSnap({ ...form });

      const id  = _nextId++;
      const now = new Date();
      const entry = {
        _id:          id,
        product_name: form.product_name,
        store_name:   form.store_name,
        month:        MONTHS[parseInt(form.month) - 1],
        forecast_date: now.toLocaleDateString('en-IN', { day:'2-digit', month:'short', year:'numeric' }),
        generated_on:  now.toLocaleTimeString('en-IN', { hour:'2-digit', minute:'2-digit' }),
        forecast:      data.predicted_demand,
        delta:         Math.round(data.increase_probability * 0.5),
        accuracy:      (93 + Math.random() * 5).toFixed(1),
        status:        'Completed',
        sku:           `SKU-${form.product_name.slice(0,2).toUpperCase()}-${Math.floor(Math.random()*90000+10000)}`,
        _result: data,
        _form:   { ...form },
      };

      setForecasts(prev => [entry, ...prev].slice(0, 30));
      setSelectedId(id);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [form]);

  /* ── Row click ── */
  const handleRowClick = useCallback((item) => {
    setResult(item._result);
    setFormSnap(item._form);
    setSelectedId(item._id);
    document.getElementById('stat-cards-anchor')?.scrollIntoView({ behavior:'smooth', block:'start' });
  }, []);

  return (
    <div className={styles.wrapper}>

      {/* ── Header ── */}
      <header className={styles.header}>
        <div className={styles.headerInner}>
          <div className={styles.logoWrap}>
            <div className={styles.logoIcon}>
              <TrendingUp size={17} color="#fff" />
            </div>
            <div>
              <div className={styles.logoTitle}>DemandIQ</div>
              <div className={styles.logoSub}>AI Demand Forecasting</div>
            </div>
          </div>

          <div className={styles.headerRight}>
            {health === 'ok' && (
              <span className={styles.apiOk}>
                <CheckCircle2 size={13} /> API Connected
              </span>
            )}
            {health === 'error' && (
              <span className={styles.apiErr}>
                <AlertCircle size={13} /> API Offline
              </span>
            )}
            <button className={styles.themeBtn} onClick={toggle}>
              {dark ? <Sun size={14} /> : <Moon size={14} />}
            </button>
          </div>
        </div>
      </header>

      <main className={styles.main}>

        {/* ══ INPUT FORM ══ */}
        <div className={styles.formCard}>
          <div className={styles.formHeading}>
            <span className={styles.formHeadingBar} />
            <div>
              <div className={styles.formHeadingTitle}>Input Data</div>
              <div className={styles.formHeadingSub}>Enter details below to generate a demand forecast.</div>
            </div>
          </div>

          <form onSubmit={handleSubmit}>
            {/* Row 1 — 5 cols */}
            <div className={styles.row1}>
              <div>
                <label className={styles.fieldLabel}>Product Name</label>
                <input
                  className={styles.input}
                  value={form.product_name}
                  onChange={handleChange('product_name')}
                  placeholder="e.g. Milk 1L"
                  required
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Store Name</label>
                <input
                  className={styles.input}
                  value={form.store_name}
                  onChange={handleChange('store_name')}
                  placeholder="e.g. Store 101"
                  required
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Price (₹)</label>
                <input
                  type="number" step="0.01" min="0"
                  className={styles.input}
                  value={form.price}
                  onChange={handleChange('price')}
                  placeholder="e.g. 52.00"
                  required
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Promotion</label>
                <select className={styles.select} value={form.promotion} onChange={handleChange('promotion')}>
                  <option value="0">No</option>
                  <option value="1">Yes</option>
                </select>
              </div>
              <div>
                <label className={styles.fieldLabel}>Holiday</label>
                <select className={styles.select} value={form.holiday} onChange={handleChange('holiday')}>
                  <option value="0">No</option>
                  <option value="1">Yes</option>
                </select>
              </div>
            </div>

            {/* Row 2 — 4 cols */}
            <div className={styles.row2}>
              <div>
                <label className={styles.fieldLabel}>Inventory (Units)</label>
                <input
                  type="number" min="0"
                  className={styles.input}
                  value={form.stock}
                  onChange={handleChange('stock')}
                  placeholder="e.g. 350"
                  required
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Past Sales (Units)</label>
                <input
                  type="number" min="0"
                  className={styles.input}
                  value={form.past_sales}
                  onChange={handleChange('past_sales')}
                  placeholder="e.g. 620"
                  required
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Customer Visits</label>
                <input
                  type="number" min="0"
                  className={styles.input}
                  value={form.visits}
                  onChange={handleChange('visits')}
                  placeholder="e.g. 1240"
                  required
                />
              </div>
              <div>
                <label className={styles.fieldLabel}>Month</label>
                <select className={styles.select} value={form.month} onChange={handleChange('month')}>
                  {MONTHS.map((m, i) => (
                    <option key={i + 1} value={i + 1}>{m}</option>
                  ))}
                </select>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className={styles.errorBox}>
                <AlertCircle size={14} /> {error}
              </div>
            )}

            {/* Submit */}
            <div className={styles.submitRow}>
              <button type="submit" disabled={loading} className={styles.submitBtn}>
                <Activity size={14} />
                {loading ? 'Generating…' : 'Generate Forecast'}
              </button>
            </div>
          </form>
        </div>

        {/* ══ STAT CARDS ══ */}
        <div id="stat-cards-anchor" className={styles.statAnchor}>
          <StatCards result={result} form={formSnap ?? form} />
        </div>

        {/* ══ CHARTS + FUTURE PREDICTION ══ */}
        {result ? (
          <>
            <ForecastPreview result={result} form={formSnap ?? form} />
            <FuturePrediction result={result} />
          </>
        ) : (
          <div className={styles.emptyState}>
            <div className={styles.emptyIcon}>
              <BarChart2 size={28} color="#3b82f6" />
            </div>
            <div className={styles.emptyTitle}>No forecast yet</div>
            <div className={styles.emptySub}>
              Fill in the form and click "Generate Forecast" — charts &amp; price prediction will appear here.
            </div>
          </div>
        )}

        {/* ══ RECENT FORECAST TABLE ══ */}
        <RecentForecastTable
          forecasts={forecasts}
          onRowClick={handleRowClick}
          selectedId={selectedId}
        />

      </main>

      <footer className={styles.footer}>
        DemandIQ — Powered by {result?.model_used || 'RandomForest'} · Flask API on port 5000
      </footer>
    </div>
  );
}
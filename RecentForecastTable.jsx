/**
 * RecentForecastTable.jsx
 * ─────────────────────────────────────────────────────────────
 * Screenshot reference (Image 1):
 *   Header:  "Recent Forecasts"  +  "N forecasts · updated X ago"
 *   Filters: All | Completed | Processing | Review | Failed
 *   Columns: PRODUCT (name + SKU) | STORE | PREDICTED DEMAND (+% badge)
 *            | FORECAST DATE | ACCURACY | STATUS
 *
 * Props:
 *   forecasts   – array from App state (all /api/predict results)
 *   onRowClick  – (forecastItem) => void   show that row's detail
 *   selectedId  – index of currently selected row
 * ─────────────────────────────────────────────────────────────
 */

import { useState, useMemo } from 'react';
import './RecentForecastTable.css';

const FILTERS = ['All', 'Completed', 'Processing', 'Review', 'Failed'];

const SORT_KEYS = {
  product:  'product_name',
  store:    'store_name',
  demand:   'forecast',
  date:     'generated_on',
  accuracy: 'accuracy',
  status:   'status',
};

function StatusBadge({ status }) {
  return (
    <span className={`rft-badge rft-badge--${status.toLowerCase()}`}>
      {status === 'Completed' && <span className="rft-badge__dot" />}
      {status === 'Processing' && <span className="rft-badge__clock">⏱</span>}
      {status}
    </span>
  );
}

function DeltaBadge({ delta }) {
  if (!delta) return null;
  const pos = delta >= 0;
  return (
    <span className={`rft-delta ${pos ? 'rft-delta--pos' : 'rft-delta--neg'}`}>
      {pos ? '+' : ''}{delta}%
    </span>
  );
}

function SortIcon({ active, dir }) {
  return (
    <span className={`rft-sort-icon ${active ? 'rft-sort-icon--active' : ''}`}>
      {active && dir === 'asc' ? '↑' : active && dir === 'desc' ? '↓' : '↕'}
    </span>
  );
}

export default function RecentForecastTable({ forecasts = [], onRowClick, selectedId }) {
  const [filter,  setFilter]  = useState('All');
  const [sortKey, setSortKey] = useState('date');
  const [sortDir, setSortDir] = useState('desc');

  /* ── relative time ──────────────────────────────── */
  const lastUpdated = useMemo(() => {
    if (!forecasts.length) return null;
    return '2 min ago';   // real-time: could track Date.now() in parent
  }, [forecasts]);

  /* ── filter + sort ──────────────────────────────── */
  const displayed = useMemo(() => {
    let list = [...forecasts];
    if (filter !== 'All') list = list.filter(f => f.status === filter);
    list.sort((a, b) => {
      const va = a[SORT_KEYS[sortKey]] ?? '';
      const vb = b[SORT_KEYS[sortKey]] ?? '';
      const cmp = typeof va === 'number'
        ? va - vb
        : String(va).localeCompare(String(vb));
      return sortDir === 'asc' ? cmp : -cmp;
    });
    return list;
  }, [forecasts, filter, sortKey, sortDir]);

  const handleSort = (key) => {
    if (sortKey === key) setSortDir(d => d === 'asc' ? 'desc' : 'asc');
    else { setSortKey(key); setSortDir('desc'); }
  };

  /* ── counts per filter ───────────────────────────── */
  const counts = useMemo(() => {
    const c = { All: forecasts.length };
    FILTERS.slice(1).forEach(f => {
      c[f] = forecasts.filter(x => x.status === f).length;
    });
    return c;
  }, [forecasts]);

  if (!forecasts.length) return null;

  return (
    <div className="rft-wrapper">

      {/* ── Section heading (teal left-border like Image 1) ── */}
      <div className="rft-section-title">
        <span className="rft-section-title__bar" />
        Recent Forecast Table
      </div>

      <div className="rft-card">
        {/* ── Header ──────────────────────────────────── */}
        <div className="rft-header">
          <div>
            <h2 className="rft-header__title">Recent Forecasts</h2>
            <p className="rft-header__meta">
              {forecasts.length} forecast{forecasts.length !== 1 ? 's' : ''}
              {lastUpdated && ` · updated ${lastUpdated}`}
            </p>
          </div>

          {/* Filter tabs */}
          <div className="rft-filters">
            {FILTERS.map(f => (
              <button
                key={f}
                onClick={() => setFilter(f)}
                className={`rft-filter-btn ${filter === f ? 'rft-filter-btn--active' : ''}`}
              >
                {f}
                {counts[f] > 0 && (
                  <span className="rft-filter-btn__count">{counts[f]}</span>
                )}
              </button>
            ))}
          </div>
        </div>

        {/* ── Table ───────────────────────────────────── */}
        <div className="rft-table-wrap">
          <table className="rft-table">
            <thead>
              <tr>
                {[
                  { key:'product',  label:'PRODUCT' },
                  { key:'store',    label:'STORE' },
                  { key:'demand',   label:'PREDICTED DEMAND' },
                  { key:'date',     label:'FORECAST DATE' },
                  { key:'accuracy', label:'ACCURACY' },
                  { key:'status',   label:'STATUS' },
                ].map(col => (
                  <th
                    key={col.key}
                    onClick={() => handleSort(col.key)}
                    className="rft-th"
                  >
                    {col.label}
                    <SortIcon active={sortKey === col.key} dir={sortDir} />
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {displayed.length === 0 ? (
                <tr>
                  <td colSpan={6} className="rft-empty-row">
                    No forecasts with status "{filter}"
                  </td>
                </tr>
              ) : (
                displayed.map((item, idx) => {
                  const isSelected = selectedId === item._id;
                  return (
                    <tr
                      key={item._id ?? idx}
                      className={`rft-row ${isSelected ? 'rft-row--selected' : ''}`}
                      onClick={() => onRowClick?.(item)}
                      title="Click to view this forecast"
                    >
                      {/* Product */}
                      <td className="rft-td">
                        <div className="rft-product">
                          <span className="rft-product__name">{item.product_name}</span>
                          {item.sku && <span className="rft-product__sku">{item.sku}</span>}
                        </div>
                      </td>

                      {/* Store */}
                      <td className="rft-td rft-td--store">{item.store_name}</td>

                      {/* Predicted demand + delta */}
                      <td className="rft-td">
                        <div className="rft-demand">
                          <strong>{item.forecast.toLocaleString()}</strong>
                          <DeltaBadge delta={item.delta} />
                        </div>
                      </td>

                      {/* Date */}
                      <td className="rft-td rft-td--muted">{item.forecast_date}</td>

                      {/* Accuracy */}
                      <td className="rft-td rft-td--muted">
                        {item.accuracy != null ? `${item.accuracy}%` : '—'}
                      </td>

                      {/* Status */}
                      <td className="rft-td">
                        <StatusBadge status={item.status} />
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* ── Click hint ──────────────────────────────── */}
        <div className="rft-hint">
          👆 Click any row to view that forecast's charts &amp; details
        </div>
      </div>
    </div>
  );
}
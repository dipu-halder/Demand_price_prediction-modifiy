/**
 * StatCards.jsx
 * ─────────────────────────────────────────────────────────────
 * Screenshot reference (Image 1):
 *   [ PREDICTED DEMAND | CURRENT PRICE | PROMOTION | HOLIDAY | MONTH | MODEL SOURCE ]
 *
 * Props:
 *   result  – object returned by /api/predict  (null until first fetch)
 *   form    – form state from parent            (for promotion, holiday, month)
 *
 * All display values come from backend result + form inputs passed as props.
 * Zero business logic lives here.
 * ─────────────────────────────────────────────────────────────
 */

import './StatCards.css';

const MONTH_NAMES = [
  '', 'Jan','Feb','Mar','Apr','May','Jun',
  'Jul','Aug','Sep','Oct','Nov','Dec'
];

const ICONS = {
  demand:    '📦',
  price:     '💰',
  promotion: '🎯',
  holiday:   '📅',
  month:     '🗓️',
  model:     '🧠',
};

function StatCard({ icon, label, value, sub, accent }) {
  return (
    <div className={`stat-card ${accent ? 'stat-card--accent' : ''}`}>
      <span className="stat-card__icon" aria-hidden="true">{icon}</span>
      <p className="stat-card__label">{label}</p>
      <p className="stat-card__value">{value ?? '—'}</p>
      <p className="stat-card__sub">{sub}</p>
    </div>
  );
}

export default function StatCards({ result, form }) {
  const demand    = result ? result.predicted_demand.toLocaleString() : '—';
  const price     = result ? `₹ ${result.current_price}` : '—';
  const promotion = form?.promotion === '1' ? 'On' : 'Off';
  const holiday   = form?.holiday   === '1' ? 'Yes' : 'No';
  const month     = form?.month     ? MONTH_NAMES[parseInt(form.month)] : '—';
  const modelSrc  = result ? (result.model_used === 'RandomForest' ? 'Local' : 'Local') : '—';

  return (
    <div className="stat-cards">
      <StatCard icon={ICONS.demand}    label="PREDICTED DEMAND" value={demand}    sub="Units"      accent={!!result} />
      <StatCard icon={ICONS.price}     label="CURRENT PRICE"    value={price}     sub="Per unit"   />
      <StatCard icon={ICONS.promotion} label="PROMOTION"        value={promotion} sub="Status"     />
      <StatCard icon={ICONS.holiday}   label="HOLIDAY"          value={holiday}   sub="Status"     />
      <StatCard icon={ICONS.month}     label="MONTH"            value={month}     sub="Selected"   />
      <StatCard icon={ICONS.model}     label="MODEL SOURCE"     value={modelSrc}  sub="Engine"     />
    </div>
  );
}
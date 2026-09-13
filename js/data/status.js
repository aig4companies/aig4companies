/* ============================================================
   AI Guide for Companies — Status vocabularies (domain layer)
   One traffic-light primitive for the three status scales, plus
   the pipeline-stage ordinal. Pure data/logic, no DOM.
   ============================================================ */

// entries: [[value, label, dotClass], …] ordered worst → best.
// Returns helpers for labelling, dot classes, sorting and cycling.
function makeScale(entries) {
  const values = entries.map(e => e[0]);
  const meta = {};
  entries.forEach(([value, label, dotClass], i) => {
    meta[value] = { label, dotClass, order: i };
  });
  const fallback = entries[0][0];

  return {
    values,
    default: fallback,
    order(v) { return (meta[v] || meta[fallback]).order; },
    label(v) { return (meta[v] || meta[fallback]).label; },
    dot(v) { return (meta[v] || meta[fallback]).dotClass; },
    // the bare traffic-light colour: 'red' | 'yellow' | 'green' | 'white'
    color(v) { return (meta[v] || meta[fallback]).dotClass.replace('status-dot--', ''); },
    next(v) {
      const i = values.indexOf(v);
      return values[(i < 0 ? 0 : i + 1) % values.length];
    },
    compare(a, b) { return this.order(a) - this.order(b); },
    options() { return entries.map(([value, label]) => ({ value, label })); }
  };
}

// Governance process tracker (item.governanceStatus). Stored values
// (white / yellow / green) are unchanged; they render as a red → yellow → green
// LED and read "Not assessed" / "In progress" / "Approved".
const GovernanceScale = makeScale([
  ['white', 'Not assessed', 'status-dot--red'],
  ['yellow', 'In progress', 'status-dot--yellow'],
  ['green', 'Approved', 'status-dot--green']
]);

// Competency readiness (competency.readinessStatus). The stored value for the
// lowest state is still 'white' (no migration), but it renders red — "not ready"
// is a gap, like a data source that isn't available.
const CompetencyScale = makeScale([
  ['white', 'Not ready', 'status-dot--red'],
  ['yellow', 'In progress', 'status-dot--yellow'],
  ['green', 'Ready', 'status-dot--green']
]);

// Derived data-source status (not stored — computed by dataSourceStatus)
const DataScale = makeScale([
  ['red', 'Not available', 'status-dot--red'],
  ['yellow', 'Available, but non-text format', 'status-dot--yellow'],
  ['green', 'Available and text format', 'status-dot--green']
]);

// Machine-parseable formats (vs. binary/document formats like PDF, Word, Images)
const TextFormats = ['CSV', 'JSON', 'XML', 'Source Code', 'Database Tables', 'Time-Series Data'];

// A data source's traffic-light status. Reads the flat `available` field.
function dataSourceStatus(ds) {
  if (ds.available !== 'yes') return 'red';
  return TextFormats.includes(ds.format) ? 'green' : 'yellow';
}

// Rolls a list of 'red'|'yellow'|'green' item statuses into one:
// any red (or nothing / missing) → red, else any yellow → yellow, else green.
function rollupStatus(statuses) {
  if (!statuses.length) return 'red';
  if (statuses.some(s => s !== 'yellow' && s !== 'green')) return 'red';
  if (statuses.some(s => s === 'yellow')) return 'yellow';
  return 'green';
}

// ── Pipeline stage (ordinal lifecycle, NOT a traffic light) ──
const StatusLabels = {
  'identified': { label: 'Identified', class: 'badge--neutral' },
  'governance-ready': { label: 'Governance Ready', class: 'badge--accent' },
  'data-ready': { label: 'Data Ready', class: 'badge--primary' },
  'competencies-ready': { label: 'Competencies Ready', class: 'badge--info' },
  'piloting': { label: 'Piloting', class: 'badge--warning' },
  'scaling': { label: 'Scaling', class: 'badge--danger' },
  'live': { label: 'Live', class: 'badge--success' }
};

const StageOrder = {
  'identified': 0, 'governance-ready': 1, 'data-ready': 2, 'competencies-ready': 3,
  'piloting': 4, 'scaling': 5, 'live': 6
};

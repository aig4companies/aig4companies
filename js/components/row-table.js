/* ============================================================
   AI Guide for Companies — Row Table
   Shared sortable table for the list pages (Use Cases, Data,
   Competencies, Governance) and the in-use-case Data/Competencies/
   KPIs tabs. Tracking keeps its own bespoke .tracking-row layout.
   ============================================================ */

// columns: [{ key, label, sortable, className, data }]
//   - sortable defaults to true; pass false (or omit `state`) for a static header
//   - a trailing actions column is just { key: '', label: '', sortable: false }
//   - `data` is an optional { attr: value } map rendered as data-* on the <th>
// state:   { sortField, sortDir } | null   (null => no sort UI at all)
// rows:    already-sorted array
// renderRow(row, index) -> "<tr>…</tr>" string
// emptyHtml: returned instead of the table when rows is empty
// extra:   markup appended after the table wrapper (e.g. a chart, a note)
function renderRowTable({ columns, rows, state, renderRow, emptyHtml = '', extra = '' }) {
  if (!rows.length) return emptyHtml;

  const headCells = columns.map(c => {
    const sortable = c.sortable !== false && !!state;
    const dataAttrs = Object.entries(c.data || {})
      .map(([k, v]) => ` data-${k}="${v}"`).join('');
    const cls = c.className ? ` class="${c.className}"` : '';
    if (!sortable) return `<th${cls}>${c.label || ''}</th>`;
    const active = state.sortField === c.key;
    const arrow = active ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : '';
    return `<th data-sort="${c.key}"${dataAttrs}${cls}>${c.label}${arrow}</th>`;
  }).join('');

  return `
    <div class="row-table-wrap">
      <table class="row-table">
        <thead><tr>${headCells}</tr></thead>
        <tbody>${rows.map(renderRow).join('')}</tbody>
      </table>
    </div>${extra}`;
}

// Wire header clicks -> toggle sort state -> rerender().
// `stateOrResolver` is either the state object or a (thEl) => stateObject
// function (for pages with more than one table, e.g. the Use Cases list).
function bindRowTableSort(container, stateOrResolver, rerender) {
  container.querySelectorAll('.row-table th[data-sort]').forEach(th => {
    th.addEventListener('click', () => {
      const state = typeof stateOrResolver === 'function' ? stateOrResolver(th) : stateOrResolver;
      if (!state) return;
      const field = th.dataset.sort;
      if (state.sortField === field) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortField = field;
        state.sortDir = 'asc';
      }
      rerender();
    });
  });
}

// Generic multi-field sort. accessors = { fieldKey: (row) => comparableValue }.
// String values are compared with localeCompare, everything else numerically.
function sortRows(rows, state, accessors) {
  const acc = accessors[state.sortField];
  if (!acc) return [...rows];
  const dir = state.sortDir === 'asc' ? 1 : -1;
  return [...rows].sort((a, b) => {
    const va = acc(a);
    const vb = acc(b);
    if (typeof va === 'string' || typeof vb === 'string') {
      return String(va).localeCompare(String(vb)) * dir;
    }
    return ((va ?? 0) - (vb ?? 0)) * dir;
  });
}

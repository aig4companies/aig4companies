/* ============================================================
   AI Guide for Companies — Tracking Page
   Pipeline stage transitions across all opportunities, plus
   read-only data / governance / competency readiness pulled
   from Data, Governance & Competencies.
   ============================================================ */

const TrackingState = { sortField: 'stage', sortDir: 'asc' };

const TrackingColumns = [
  { key: 'name', label: 'Name' },
  { key: 'type', label: 'Type' },
  { key: 'stage', label: 'Stage' },
  { key: 'governance', label: 'Governance' },
  { key: 'data', label: 'Data Ready' },
  { key: 'competency', label: 'Competency Ready' }
];

function renderTracking(params, container) {
  const items = Store.getOpportunities();
  const dataSourceMap = {};
  Store.getDataSources().forEach(ds => { dataSourceMap[ds.id] = ds; });
  const competencyMap = {};
  Store.getCompetencies().forEach(c => { competencyMap[c.id] = c; });

  const rows = items.map(item => ({
    item,
    dataStatus: rollupStatus((item.requiredDataSources || []).map(id => dataSourceMap[id] ? dataSourceStatus(dataSourceMap[id]) : null)),
    compStatus: rollupStatus((item.requiredCompetencies || []).map(id => competencyMap[id] ? CompetencyScale.color(competencyMap[id].readinessStatus || 'white') : null))
  }));
  const sorted = sortTrackingRows(rows);

  const counts = {};
  Object.keys(StageOrder).forEach(s => { counts[s] = 0; });
  items.forEach(i => { if (counts[i.status] !== undefined) counts[i.status]++; });

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Tracking</h1>
        <p class="page-header__subtitle">Move opportunities through their pipeline stage — data, governance and competency readiness are set on their own pages</p>
      </div>
    </div>

    <div class="dashboard-status" style="grid-template-columns: repeat(7, 1fr); margin-bottom: var(--space-8)">
      ${Object.keys(StageOrder).map(s => renderStageSummaryCard(s, counts[s])).join('')}
    </div>

    <div class="section">
      <div class="section__header">
        <div>
          <h2 class="section__title">All Opportunities</h2>
          <p class="section__subtitle">${items.length} opportunit${items.length !== 1 ? 'ies' : 'y'} tracked</p>
        </div>
      </div>
      <div class="tracking-inventory" id="tracking-list">
        ${sorted.length ? `
          <div class="tracking-row tracking-row--header">
            ${TrackingColumns.map(c => `<span class="tracking-row__header-cell" data-sort="${c.key}">${c.label}${TrackingState.sortField === c.key ? (TrackingState.sortDir === 'asc' ? ' ▲' : ' ▼') : ''}</span>`).join('')}
          </div>
          ${sorted.map(r => renderTrackingRow(r.item, r.dataStatus, r.compStatus)).join('')}
        ` : `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.trendingUp}</div>
            <p class="empty-state__title">No opportunities yet</p>
            <p class="empty-state__text">Product and Saving Opportunities created in Use Cases appear here automatically.</p>
          </div>
        `}
      </div>
    </div>
  `;

  bindTrackingEvents(container, params);
}

function renderStageSummaryCard(stage, count) {
  return `
    <div class="card">
      <div class="status-card__top">
        <div class="metric">
          <span class="metric__value">${count}</span>
          <span class="metric__label">${StatusLabels[stage].label}</span>
        </div>
      </div>
    </div>
  `;
}

const RollupTitle = { red: 'not ready', yellow: 'in progress', green: 'ready' };

function sortTrackingRows(rows) {
  const dir = TrackingState.sortDir === 'asc' ? 1 : -1;
  const field = TrackingState.sortField;
  return [...rows].sort((a, b) => {
    if (field === 'name') return a.item.name.localeCompare(b.item.name) * dir;
    if (field === 'type') return a.item.kind.localeCompare(b.item.kind) * dir;
    if (field === 'data') return (DataScale.order(a.dataStatus) - DataScale.order(b.dataStatus)) * dir;
    if (field === 'competency') return (DataScale.order(a.compStatus) - DataScale.order(b.compStatus)) * dir;
    if (field === 'governance') return GovernanceScale.compare(a.item.governanceStatus || 'white', b.item.governanceStatus || 'white') * dir;
    return (StageOrder[a.item.status] - StageOrder[b.item.status]) * dir;
  });
}

function renderTrackingRow(item, dataStatus, compStatus) {
  return `
    <div class="tracking-row" data-item-id="${item.id}" data-item-kind="${item.kind}">
      <div class="tracking-row__name-cell">
        <div class="tracking-row__name">${item.name}</div>
        <div class="tracking-row__source">${item.groupLabel || ''}</div>
      </div>
      ${sourceBadge(item)}
      <select class="tracking-stage-select" data-item-id="${item.id}" data-item-kind="${item.kind}">
        ${Object.keys(StatusLabels).map(s => `<option value="${s}" ${item.status === s ? 'selected' : ''}>${StatusLabels[s].label}</option>`).join('')}
      </select>
      <span class="status-dot ${GovernanceScale.dot(item.governanceStatus || 'white')}" title="Governance: ${GovernanceScale.label(item.governanceStatus)}"></span>
      <span class="status-dot status-dot--${dataStatus}" title="Data ${RollupTitle[dataStatus]}"></span>
      <span class="status-dot status-dot--${compStatus}" title="Competencies ${RollupTitle[compStatus]}"></span>
      <button class="btn btn--icon btn--sm btn-open-tracking-item" title="Open use case">${Icons.externalLink}</button>
    </div>
  `;
}

function updateStageForItem(id, newStage) {
  Store.updateOpportunity(id, { status: newStage });
}

function bindTrackingEvents(container, params) {
  container.querySelectorAll('.tracking-row__header-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      const field = cell.dataset.sort;
      if (TrackingState.sortField === field) {
        TrackingState.sortDir = TrackingState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        TrackingState.sortField = field;
        TrackingState.sortDir = 'asc';
      }
      renderTracking(params, container);
    });
  });

  container.querySelectorAll('.tracking-stage-select').forEach(sel => {
    sel.addEventListener('change', () => {
      updateStageForItem(sel.dataset.itemId, sel.value);
      Toast.success('Saved');
      renderTracking(params, container);
    });
  });

  container.querySelectorAll('.btn-open-tracking-item').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.tracking-row');
      Router.navigate(`/use-case/${row.dataset.itemKind}/${row.dataset.itemId}`);
    });
  });
}

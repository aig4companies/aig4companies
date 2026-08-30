/* ============================================================
   AI Guide for Companies — Data Page
   Auto-consolidated data inventory derived from AI use cases
   ============================================================ */

const DataFormatOptions = ['PDF', 'Word', 'Excel', 'CSV', 'JSON', 'XML', 'Images', 'Source Code', 'Time-Series Data', 'Database Tables', 'Other'];

const ReadinessDimensions = [
  { key: 'exists', label: 'Exists' },
  { key: 'available', label: 'Available' },
  { key: 'accessible', label: 'Accessible' },
  { key: 'quality', label: 'Quality' },
  { key: 'ownership', label: 'Ownership' },
  { key: 'permissions', label: 'Permissions' },
  { key: 'compliance', label: 'Compliance' },
  { key: 'integrationReady', label: 'Integration' }
];

const ReadinessCycle = [null, 'yes', 'partial', 'no'];

function isFullyReady(ds) {
  return ds.readiness.exists === 'yes' && ds.readiness.available === 'yes' && ds.readiness.accessible === 'yes';
}

// Text-based / machine-parseable formats (vs. binary/document formats like PDF, Word, Images)
const TextFormats = ['CSV', 'JSON', 'XML', 'Source Code', 'Database Tables', 'Time-Series Data'];
const DataStatusOrder = { red: 0, yellow: 1, green: 2 };

function dataSourceStatus(ds) {
  if (ds.readiness.available !== 'yes') return 'red';
  return TextFormats.includes(ds.format) ? 'green' : 'yellow';
}

const DataColumns = [
  { key: 'name', label: 'Name' },
  { key: 'format', label: 'Format' },
  { key: 'linked', label: 'Linked' },
  { key: 'status', label: 'Status' }
];

const DataState = { sortField: 'status', sortDir: 'asc' };

function sortDataRows(rows) {
  const dir = DataState.sortDir === 'asc' ? 1 : -1;
  const field = DataState.sortField;
  return [...rows].sort((a, b) => {
    if (field === 'name') return a.name.localeCompare(b.name) * dir;
    if (field === 'format') return (a.format || '').localeCompare(b.format || '') * dir;
    if (field === 'linked') return (a.linked.length - b.linked.length) * dir;
    return (DataStatusOrder[a.status] - DataStatusOrder[b.status]) * dir;
  });
}

function renderData(params, container) {
  const dataSources = Store.getDataSources().map(ds => ({
    ...ds,
    linked: Store.getLinkedUseCases(ds.id),
    status: dataSourceStatus(ds)
  }));

  const ready = dataSources.filter(ds => ds.status === 'green');
  const gaps = dataSources.filter(ds => ds.status !== 'green' && ds.linked.length > 0)
    .sort((a, b) => b.linked.length - a.linked.length);

  container.innerHTML = `
    <div class="page-topbar">
      <button class="btn-tips-icon" id="btn-tips" title="Tips &amp; Tricks"><img src="images/tipps.png" class="tips-icon" alt="Tips &amp; Tricks"/></button>
    </div>
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Data</h1>
        <p class="page-header__subtitle">Consolidated from the data sources required by AI use cases</p>
      </div>
      <div class="page-header__actions">
        <button class="btn btn--primary" id="btn-add-data-source">${Icons.plus} Add Data Source</button>
      </div>
    </div>

    <div class="dashboard-status" style="grid-template-columns: repeat(3, 1fr); margin-bottom: var(--space-8)">
      ${renderDataStatCard(dataSources.length, 'Data Sources')}
      ${renderDataStatCard(ready.length, 'Fully Ready')}
      ${renderDataStatCard(gaps.length, 'High-Leverage Gaps')}
    </div>

    ${gaps.length ? `
      <div class="section">
        <div class="section__header">
          <div>
            <h2 class="section__title">Data Gap Analysis</h2>
            <p class="section__subtitle">Not-yet-ready data sources that block the most AI use cases</p>
          </div>
        </div>
        ${gaps.map(ds => `
          <div class="data-gap" data-open-ds="${ds.id}" style="cursor:pointer">
            <div class="data-gap__header">${Icons.alertTriangle} ${ds.name}</div>
            <div class="data-gap__blocked">Blocks <strong>${ds.linked.length}</strong> AI use case${ds.linked.length !== 1 ? 's' : ''}: ${ds.linked.map(u => u.name).join(', ')}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="section">
      <div class="section__header">
        <div>
          <h2 class="section__title">Data Inventory</h2>
          <p class="section__subtitle">${dataSources.length} unique data source${dataSources.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
      <div class="data-inventory" id="data-list">
        ${dataSources.length ? `
          <div class="data-row data-row--header">
            ${DataColumns.map(c => `<span class="data-row__header-cell" data-sort="${c.key}">${c.label}${DataState.sortField === c.key ? (DataState.sortDir === 'asc' ? ' ▲' : ' ▼') : ''}</span>`).join('')}
          </div>
          ${sortDataRows(dataSources).map(ds => renderDataRow(ds)).join('')}
        ` : `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.data}</div>
            <p class="empty-state__title">No data sources yet</p>
            <p class="empty-state__text">Data sources appear here once linked from an AI use case's Data tab, or you can add one directly to pre-populate the catalog.</p>
          </div>
        `}
      </div>
    </div>
  `;

  bindDataEvents(container);
}

function renderDataStatCard(value, label) {
  return `
    <div class="card">
      <div class="status-card__top">
        <div class="metric">
          <span class="metric__value">${value}</span>
          <span class="metric__label">${label}</span>
        </div>
      </div>
    </div>
  `;
}

const DataStatusTitles = {
  red: 'Not available',
  yellow: 'Available, but non-text format',
  green: 'Available and text format'
};

function renderDataRow(ds) {
  return `
    <div class="data-row" data-ds-id="${ds.id}">
      <div class="data-row__name-cell">
        <div class="data-row__name">${ds.name}</div>
        ${ds.description ? `<div class="data-row__desc">${ds.description}</div>` : ''}
      </div>
      <span class="data-row__cell">${ds.format || '—'}</span>
      <span class="data-row__cell"><span class="data-row__linked-count">${ds.linked.length}</span> linked</span>
      <span class="status-dot status-dot--${ds.status}" title="${DataStatusTitles[ds.status]}"></span>
    </div>
  `;
}

function bindDataEvents(container) {
  container.querySelector('#btn-tips')?.addEventListener('click', () => openTipsModal('Data'));

  container.querySelector('#btn-add-data-source')?.addEventListener('click', () => {
    showDataSourceFormModal(() => renderData({}, container));
  });

  container.querySelectorAll('.data-row__header-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      const field = cell.dataset.sort;
      if (DataState.sortField === field) {
        DataState.sortDir = DataState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        DataState.sortField = field;
        DataState.sortDir = 'asc';
      }
      renderData({}, container);
    });
  });

  container.querySelectorAll('[data-ds-id]').forEach(el => {
    el.addEventListener('click', () => openDataSourceDetail(el.dataset.dsId, container));
  });

  container.querySelectorAll('[data-open-ds]').forEach(el => {
    el.addEventListener('click', () => openDataSourceDetail(el.dataset.openDs, container));
  });
}

function openDataSourceDetail(dsId, container, refresh) {
  const ds = Store.getDataSource(dsId);
  if (!ds) return;
  const linked = Store.getLinkedUseCases(dsId);
  const doRefresh = refresh || (() => renderData({}, container));

  const modalHandle = Modal.open({
    title: 'Edit Data Source',
    size: 'lg',
    content: (body) => {
      body.innerHTML = `
        <div id="ds-name-group"></div>
        <div id="ds-desc-group"></div>
        <div id="ds-available-group"></div>
        <div id="ds-format-group"></div>
        <div id="ds-location-group"></div>
        <div class="section" style="margin-bottom: var(--space-6)">
          <div class="section__header"><h3 class="section__title" style="font-size:var(--text-base)">Data Readiness</h3></div>
          <div class="readiness-grid" id="ds-readiness-grid"></div>
        </div>
        <div class="section" style="margin-bottom:0">
          <div class="section__header"><h3 class="section__title" style="font-size:var(--text-base)">Used By (${linked.length})</h3></div>
          <div id="ds-linked-list">
            ${linked.length ? linked.map(u => `
              <div class="tree-item__row" data-nav-uc="${u.id}" style="cursor:pointer">
                <span class="tree-item__icon">${u.type === 'product' ? Icons.product : Icons.savings}</span>
                <span class="tree-item__label">${u.name}</span>
                <span class="tree-item__meta">${u.parentName}</span>
              </div>
            `).join('') : '<p class="text-sm text-muted">No AI use cases reference this data source yet.</p>'}
          </div>
        </div>
      `;

      body.querySelector('#ds-name-group').replaceWith(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: ds.name }));
      body.querySelector('#ds-desc-group').replaceWith(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: ds.description }));
      body.querySelector('#ds-available-group').replaceWith(FormHelper.createGroup({ label: 'Available', name: 'available', type: 'select', options: DataAvailabilityOptions, value: ds.readiness.available || '' }));
      body.querySelector('#ds-format-group').replaceWith(FormHelper.createGroup({ label: 'Format', name: 'format', type: 'select', options: DataFormatOptionsWithBlank, value: ds.format }));
      body.querySelector('#ds-location-group').replaceWith(FormHelper.createGroup({ label: 'Specific Location / Reference', name: 'location', value: ds.location, placeholder: 'e.g., repo URL, table name, share path' }));

      const grid = body.querySelector('#ds-readiness-grid');

      function renderGrid() {
        grid.innerHTML = ReadinessDimensions.map(dim => renderReadinessItem(ds, dim)).join('');
        grid.querySelectorAll('.readiness-item').forEach(item => {
          item.addEventListener('click', () => {
            const key = item.dataset.key;
            const current = ds.readiness[key];
            const next = ReadinessCycle[(ReadinessCycle.indexOf(current) + 1) % ReadinessCycle.length];
            ds.readiness[key] = next;
            Store.updateDataSource(ds.id, { readiness: { [key]: next } });
            renderGrid();
          });
        });
      }
      renderGrid();

      body.querySelectorAll('[data-nav-uc]').forEach(row => {
        row.addEventListener('click', () => {
          const u = linked.find(l => l.id === row.dataset.navUc);
          Modal.close();
          Router.navigate(`/use-case/${u.type}/${u.id}`);
        });
      });
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--danger" id="ds-delete" style="margin-right:auto">${Icons.trash} Delete</button>
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${Icons.check} Save Changes</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#ds-delete').addEventListener('click', () => {
        Modal.confirm({
          title: 'Delete Data Source',
          message: `Delete "${ds.name}"? It will be unlinked from ${linked.length} use case${linked.length !== 1 ? 's' : ''}.`,
          onConfirm: () => {
            Store.deleteDataSource(ds.id);
            Modal.close();
            Toast.success('Data source deleted');
            doRefresh();
          }
        });
      });
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        const available = values.available;
        delete values.available;
        Store.updateDataSource(ds.id, values);
        if (available) Store.updateDataSource(ds.id, { readiness: { available } });
        Modal.close();
        Toast.success('Data source saved');
        doRefresh();
      });
    }
  });
}

function renderReadinessItem(ds, dim) {
  const val = ds.readiness[dim.key];
  const cls = val || 'unknown';
  const icon = val === 'yes' ? Icons.check : val === 'no' ? Icons.close : val === 'partial' ? Icons.alertTriangle : '?';
  return `
    <div class="readiness-item" data-key="${dim.key}">
      <div class="readiness-item__status readiness-item__status--${cls}">${icon}</div>
      <div class="readiness-item__label">${dim.label}</div>
    </div>
  `;
}

const DataAvailabilityOptions = [
  { value: '', label: 'Unknown' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' }
];
const DataFormatOptionsWithBlank = [{ value: '', label: '— Not set —' }, ...DataFormatOptions.map(f => ({ value: f, label: f }))];

function showDataSourceFormModal(onDone) {
  Modal.open({
    title: 'Add Data Source',
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: '', placeholder: 'e.g., Vehicle Telemetry, Source Code Repository' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Available', name: 'available', type: 'select', options: DataAvailabilityOptions, value: '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Format', name: 'format', type: 'select', options: DataFormatOptionsWithBlank, value: '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Specific Location / Reference', name: 'location', value: '', placeholder: 'e.g., repo URL, table name, share path' }));
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${Icons.plus} Add Data Source</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        const available = values.available;
        delete values.available;
        const ds = Store.addDataSource(values);
        if (available) Store.updateDataSource(ds.id, { readiness: { available } });
        Modal.close();
        Toast.success(`"${ds.name}" added`);
        if (onDone) onDone(ds);
      });
    }
  });
}

/* ============================================================
   AI Guide for Companies — Data Page
   Auto-consolidated data inventory derived from AI use cases
   ============================================================ */

const DataFormatOptions = ['PDF', 'Word', 'Excel', 'CSV', 'JSON', 'XML', 'Images', 'Source Code', 'Time-Series Data', 'Database Tables', 'Other'];

const DataAvailabilityOptions = [
  { value: '', label: 'Unknown' },
  { value: 'yes', label: 'Yes' },
  { value: 'no', label: 'No' }
];
const DataFormatOptionsWithBlank = [{ value: '', label: '— Not set —' }, ...DataFormatOptions.map(f => ({ value: f, label: f }))];

// dataSourceStatus / DataScale / TextFormats live in js/data/status.js

const DataColumns = [
  { key: 'name', label: 'Name' },
  { key: 'format', label: 'Format' },
  { key: 'linked', label: 'Linked' },
  { key: 'status', label: 'Status' },
  { key: '', label: '', sortable: false }
];

const DataState = { sortField: 'status', sortDir: 'asc' };

const DataSortAccessors = {
  name: ds => ds.name,
  format: ds => ds.format || '',
  linked: ds => ds.linked.length,
  status: ds => DataScale.order(ds.status)
};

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
      ${renderRowTable({
        columns: DataColumns,
        rows: sortRows(dataSources, DataState, DataSortAccessors),
        state: DataState,
        renderRow: renderDataRow,
        emptyHtml: `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.data}</div>
            <p class="empty-state__title">No data sources yet</p>
            <p class="empty-state__text">Data sources appear here once linked from an AI use case's Data tab, or you can add one directly to pre-populate the catalog.</p>
          </div>`
      })}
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

function renderDataRow(ds) {
  return `
    <tr class="row-table-clickable" data-ds-id="${ds.id}">
      <td>
        <div class="row-table-name">${ds.name}</div>
        ${ds.description ? `<div class="row-table-subtext">${ds.description}</div>` : ''}
      </td>
      <td>${ds.format || '—'}</td>
      <td><span class="row-table__count">${ds.linked.length}</span> linked</td>
      <td><span class="status-dot ${DataScale.dot(ds.status)}" title="${DataScale.label(ds.status)}"></span></td>
      <td class="row-table-td--actions">
        <div class="row-table-actions">
          <button class="btn btn--ghost btn--icon btn--sm btn-edit-ds" data-id="${ds.id}" title="Edit">${Icons.edit}</button>
          <button class="btn btn--ghost btn--icon btn--sm btn-delete-ds" data-id="${ds.id}" title="Delete">${Icons.trash}</button>
        </div>
      </td>
    </tr>
  `;
}

function bindDataEvents(container) {
  container.querySelector('#btn-tips')?.addEventListener('click', () => openTipsModal('Data'));

  container.querySelector('#btn-add-data-source')?.addEventListener('click', () => {
    showDataSourceFormModal(() => renderData({}, container));
  });

  bindRowTableSort(container, DataState, () => renderData({}, container));

  container.querySelectorAll('[data-ds-id]').forEach(row => {
    row.addEventListener('click', () => openDataSourceDetail(row.dataset.dsId, container));
  });

  container.querySelectorAll('.btn-edit-ds').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      openDataSourceDetail(btn.dataset.id, container);
    });
  });

  container.querySelectorAll('.btn-delete-ds').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const ds = Store.getDataSource(btn.dataset.id);
      if (!ds) return;
      const linked = Store.getLinkedUseCases(ds.id);
      Modal.confirm({
        title: 'Delete Data Source',
        message: `Delete "${ds.name}"?`,
        subMessage: linked.length
          ? `It will be unlinked from ${linked.length} use case${linked.length !== 1 ? 's' : ''}. This cannot be undone.`
          : 'This cannot be undone.',
        onConfirm: () => {
          Store.deleteDataSource(ds.id);
          Toast.success('Deleted');
          renderData({}, container);
        }
      });
    });
  });

  container.querySelectorAll('[data-open-ds]').forEach(el => {
    el.addEventListener('click', () => openDataSourceDetail(el.dataset.openDs, container));
  });
}

// Edit modal — identical field set to showDataSourceFormModal.
function openDataSourceDetail(dsId, container, refresh) {
  const ds = Store.getDataSource(dsId);
  if (!ds) return;
  const doRefresh = refresh || (() => renderData({}, container));

  Modal.open({
    title: 'Edit Data Source',
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: ds.name, placeholder: 'e.g., Vehicle Telemetry, Source Code Repository' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: ds.description }));
      body.appendChild(FormHelper.createGroup({ label: 'Available', name: 'available', type: 'select', options: DataAvailabilityOptions, value: ds.available || '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Format', name: 'format', type: 'select', options: DataFormatOptionsWithBlank, value: ds.format }));
      body.appendChild(FormHelper.createGroup({ label: 'Specific Location / Reference', name: 'location', value: ds.location, placeholder: 'e.g., repo URL, table name, share path' }));
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${Icons.check} Save Changes</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        Store.updateDataSource(ds.id, values);
        Modal.close();
        Toast.success('Saved');
        doRefresh();
      });
    }
  });
}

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
        const ds = Store.addDataSource(values);
        Modal.close();
        Toast.success(`"${ds.name}" added`);
        if (onDone) onDone(ds);
      });
    }
  });
}

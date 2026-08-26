/* ============================================================
   AI Guide for Companies — Data Page
   Auto-consolidated data inventory derived from AI use cases
   ============================================================ */

const DataFormatOptions = ['PDF', 'Word', 'Excel', 'CSV', 'JSON', 'XML', 'Images', 'Source Code', 'Time-Series Data', 'Database Tables', 'Other'];
const DataStorageOptions = ['Local File System', 'Network File System', 'Git', 'Database', 'Cloud Storage', 'PLM', 'ALM', 'Other Enterprise System'];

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

function renderData(params, container) {
  const dataSources = Store.getDataSources().map(ds => ({
    ...ds,
    linked: Store.getLinkedUseCases(ds.id)
  }));

  const ready = dataSources.filter(isFullyReady);
  const gaps = dataSources.filter(ds => !isFullyReady(ds) && ds.linked.length > 0)
    .sort((a, b) => b.linked.length - a.linked.length);

  container.innerHTML = `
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
      <div class="card">
        <div class="status-card__top">
          <div class="metric"><span class="metric__value">${dataSources.length}</span><span class="metric__label">Data Sources</span></div>
          <div class="card__icon card__icon--primary">${Icons.data}</div>
        </div>
      </div>
      <div class="card">
        <div class="status-card__top">
          <div class="metric"><span class="metric__value text-success">${ready.length}</span><span class="metric__label">Fully Ready</span></div>
          <div class="card__icon card__icon--success">${Icons.check}</div>
        </div>
      </div>
      <div class="card">
        <div class="status-card__top">
          <div class="metric"><span class="metric__value ${gaps.length > 0 ? 'text-warning' : ''}">${gaps.length}</span><span class="metric__label">High-Leverage Gaps</span></div>
          <div class="card__icon card__icon--warning">${Icons.alertTriangle}</div>
        </div>
      </div>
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
      ${dataSources.length ? `<div class="data-grid">${dataSources.map(ds => renderDataSourceCard(ds)).join('')}</div>` : `
        <div class="empty-state">
          <div class="empty-state__icon">${Icons.data}</div>
          <p class="empty-state__title">No data sources yet</p>
          <p class="empty-state__text">Data sources appear here once linked from an AI use case's Data tab, or you can add one directly to pre-populate the catalog.</p>
        </div>
      `}
    </div>
  `;

  bindDataEvents(container);
}

function readinessSummaryDots(ds) {
  return ReadinessDimensions.map(dim => {
    const val = ds.readiness[dim.key];
    const cls = val === 'yes' ? 'status-dot--green' : val === 'partial' ? 'status-dot--yellow' : val === 'no' ? '' : 'status-dot--white';
    const style = val === 'no' ? 'background:var(--danger)' : '';
    return `<span class="status-dot ${cls}" style="${style}" title="${dim.label}: ${val || 'unknown'}"></span>`;
  }).join('');
}

function renderDataSourceCard(ds) {
  return `
    <div class="card card--compact card--clickable data-source-card" data-ds-id="${ds.id}">
      <div class="card__header">
        <h4 class="card__title">${ds.name}</h4>
        ${isFullyReady(ds) ? `<span class="badge badge--success">Ready</span>` : `<span class="badge badge--warning">Gap</span>`}
      </div>
      <p class="text-sm text-secondary mb-2">${ds.description || 'No description'}</p>
      <div class="data-source-card__formats">
        ${ds.format ? `<span class="tag">${ds.format}</span>` : ''}
        ${ds.storageType ? `<span class="tag">${ds.storageType}</span>` : ''}
      </div>
      <div class="card__footer">
        <div class="data-source-card__linked">
          <span class="data-source-card__linked-count">${ds.linked.length}</span> linked use case${ds.linked.length !== 1 ? 's' : ''}
        </div>
        <div style="display:flex;gap:4px">${readinessSummaryDots(ds)}</div>
      </div>
    </div>
  `;
}

function bindDataEvents(container) {
  container.querySelector('#btn-add-data-source')?.addEventListener('click', () => {
    showDataSourceFormModal(null, () => renderData({}, container));
  });

  container.querySelectorAll('[data-ds-id]').forEach(el => {
    el.addEventListener('click', () => openDataSourceDetail(el.dataset.dsId, container));
  });

  container.querySelectorAll('[data-open-ds]').forEach(el => {
    el.addEventListener('click', () => openDataSourceDetail(el.dataset.openDs, container));
  });
}

function openDataSourceDetail(dsId, container) {
  const ds = Store.getDataSource(dsId);
  if (!ds) return;
  const linked = Store.getLinkedUseCases(dsId);

  const modalHandle = Modal.open({
    title: ds.name,
    size: 'lg',
    content: (body) => {
      body.innerHTML = `
        <div class="form-row">
          <div id="ds-name-group"></div>
          <div id="ds-format-group"></div>
        </div>
        <div id="ds-desc-group"></div>
        <div class="form-row">
          <div id="ds-storage-group"></div>
          <div id="ds-location-group"></div>
        </div>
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
      body.querySelector('#ds-format-group').replaceWith(FormHelper.createGroup({ label: 'Format', name: 'format', type: 'select', options: DataFormatOptions, value: ds.format }));
      body.querySelector('#ds-desc-group').replaceWith(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: ds.description }));
      body.querySelector('#ds-storage-group').replaceWith(FormHelper.createGroup({ label: 'Storage / Location Type', name: 'storageType', type: 'select', options: DataStorageOptions, value: ds.storageType }));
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
        <button class="btn btn--secondary" id="modal-cancel">Close</button>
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
            renderData({}, container);
          }
        });
      });
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        Store.updateDataSource(ds.id, values);
        Modal.close();
        Toast.success('Data source saved');
        renderData({}, container);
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

function showDataSourceFormModal(existing, onDone) {
  const isEdit = !!existing;
  Modal.open({
    title: isEdit ? 'Edit Data Source' : 'Add Data Source',
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: existing?.name || '', placeholder: 'e.g., Vehicle Telemetry, Source Code Repository' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: existing?.description || '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Format', name: 'format', type: 'select', options: DataFormatOptions, value: existing?.format || DataFormatOptions[0] }));
      body.appendChild(FormHelper.createGroup({ label: 'Storage / Location Type', name: 'storageType', type: 'select', options: DataStorageOptions, value: existing?.storageType || DataStorageOptions[0] }));
      body.appendChild(FormHelper.createGroup({ label: 'Specific Location / Reference', name: 'location', value: existing?.location || '' }));
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add Data Source'}</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        const ds = isEdit ? Store.updateDataSource(existing.id, values) : Store.addDataSource(values);
        Modal.close();
        Toast.success(isEdit ? 'Saved' : `"${ds.name}" added`);
        if (onDone) onDone(ds);
      });
    }
  });
}

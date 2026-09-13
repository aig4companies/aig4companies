/* ============================================================
   AI Guide for Companies — Competencies Page
   Flat list of competency items (learning, training, champion support —
   no longer typed/split, see context.md "Removed features" 2026-08-30)
   ============================================================ */

// CompetencyScale (values / labels / dot / next / options) lives in js/data/status.js

const CompetencyTableColumns = [
  { key: 'name', label: 'Name' },
  { key: 'linked', label: 'Linked' },
  { key: 'status', label: 'Status' },
  { key: '', label: '', sortable: false }
];

const CompetencyState = { sortField: 'status', sortDir: 'asc' };

const CompetencySortAccessors = {
  name: c => c.name,
  linked: c => c.linked.length,
  status: c => CompetencyScale.order(c.readinessStatus || 'white')
};

function renderCompetencies(params, container) {
  const items = Store.getCompetencies().map(item => ({
    ...item,
    linked: Store.getLinkedUseCasesForCompetency(item.id)
  }));

  const ready = items.filter(i => (i.readinessStatus || 'white') === 'green');
  const gaps = items.filter(i => (i.readinessStatus || 'white') !== 'green' && i.linked.length > 0)
    .sort((a, b) => b.linked.length - a.linked.length);

  container.innerHTML = `
    <div class="page-topbar">
      <button class="btn-tips-icon" id="btn-tips" title="Tips &amp; Tricks"><img src="images/tipps.png" class="tips-icon" alt="Tips &amp; Tricks"/></button>
    </div>
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Competencies</h1>
        <p class="page-header__subtitle">Learning, training and champion networks that support AI adoption</p>
      </div>
      <div class="page-header__actions">
        <button class="btn btn--primary" id="btn-add-competency">${Icons.plus} Add Competency</button>
      </div>
    </div>

    <div class="dashboard-status" style="grid-template-columns: repeat(3, 1fr); margin-bottom: var(--space-8)">
      ${renderDataStatCard(items.length, 'Competency Items')}
      ${renderDataStatCard(ready.length, 'Ready')}
      ${renderDataStatCard(gaps.length, 'High-Leverage Gaps')}
    </div>

    ${gaps.length ? `
      <div class="section">
        <div class="section__header">
          <div>
            <h2 class="section__title">Competency Gap Analysis</h2>
            <p class="section__subtitle">Not-yet-ready competencies that block the most AI use cases</p>
          </div>
        </div>
        ${gaps.map(item => `
          <div class="data-gap" data-open-comp="${item.id}" style="cursor:pointer">
            <div class="data-gap__header">${Icons.alertTriangle} ${item.name}</div>
            <div class="data-gap__blocked">Blocks <strong>${item.linked.length}</strong> AI use case${item.linked.length !== 1 ? 's' : ''}: ${item.linked.map(u => u.name).join(', ')}</div>
          </div>
        `).join('')}
      </div>
    ` : ''}

    <div class="section">
      <div class="section__header">
        <div>
          <h2 class="section__title">Competency Inventory</h2>
          <p class="section__subtitle">${items.length} competency item${items.length !== 1 ? 's' : ''}</p>
        </div>
      </div>
      ${renderRowTable({
        columns: CompetencyTableColumns,
        rows: sortRows(items, CompetencyState, CompetencySortAccessors),
        state: CompetencyState,
        renderRow: renderCompetencyRow,
        emptyHtml: `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.competencies}</div>
            <p class="empty-state__title">No competencies yet</p>
            <p class="empty-state__text">Competencies appear here once linked from an AI use case's Competencies tab, or you can add one directly to pre-populate the catalog.</p>
          </div>`
      })}
    </div>
  `;

  bindCompetenciesEvents(container);
}

function renderCompetencyRow(item) {
  const readiness = item.readinessStatus || 'white';
  return `
    <tr class="row-table-clickable" data-comp-id="${item.id}">
      <td>
        <div class="row-table-name">${item.name}</div>
        ${item.description ? `<div class="row-table-subtext">${item.description}</div>` : ''}
      </td>
      <td><span class="row-table__count">${item.linked.length}</span> linked</td>
      <td><span class="status-dot ${CompetencyScale.dot(readiness)} competency-readiness-dot" data-cycle-readiness="${item.id}" data-readiness="${readiness}" title="Readiness: ${CompetencyScale.label(readiness)} (click to change)"></span></td>
      <td class="row-table-td--actions">
        <div class="row-table-actions">
          <button class="btn btn--ghost btn--icon btn--sm btn-edit-comp" data-id="${item.id}" title="Edit">${Icons.edit}</button>
          <button class="btn btn--ghost btn--icon btn--sm btn-delete-comp" data-id="${item.id}" title="Delete">${Icons.trash}</button>
        </div>
      </td>
    </tr>
  `;
}

function bindCompetenciesEvents(container) {
  container.querySelector('#btn-tips')?.addEventListener('click', () => openTipsModal('Competencies'));

  container.querySelector('#btn-add-competency')?.addEventListener('click', () => {
    showItemModal(null, () => renderCompetencies({}, container));
  });

  bindRowTableSort(container, CompetencyState, () => renderCompetencies({}, container));

  container.querySelectorAll('[data-comp-id]').forEach(row => {
    row.addEventListener('click', () => {
      const item = Store.getCompetency(row.dataset.compId);
      if (item) showItemModal(item, () => renderCompetencies({}, container));
    });
  });

  container.querySelectorAll('.btn-edit-comp').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = Store.getCompetency(btn.dataset.id);
      if (item) showItemModal(item, () => renderCompetencies({}, container));
    });
  });

  container.querySelectorAll('.btn-delete-comp').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const item = Store.getCompetency(btn.dataset.id);
      if (!item) return;
      const linked = Store.getLinkedUseCasesForCompetency(item.id);
      Modal.confirm({
        title: 'Delete Competency',
        message: `Delete "${item.name}"?`,
        subMessage: linked.length
          ? `It is used by ${linked.length} use case${linked.length !== 1 ? 's' : ''} and will be unlinked. This cannot be undone.`
          : 'This cannot be undone.',
        onConfirm: () => {
          Store.deleteCompetency(item.id);
          Toast.success('Deleted');
          renderCompetencies({}, container);
        }
      });
    });
  });

  container.querySelectorAll('[data-open-comp]').forEach(el => {
    el.addEventListener('click', () => {
      const item = Store.getCompetency(el.dataset.openComp);
      if (item) showItemModal(item, () => renderCompetencies({}, container));
    });
  });

  container.querySelectorAll('.competency-readiness-dot').forEach(dot => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      const next = CompetencyScale.next(dot.dataset.readiness || 'white');
      Store.updateCompetency(dot.dataset.cycleReadiness, { readinessStatus: next });
      renderCompetencies({}, container);
    });
  });
}

function showItemModal(existing, onDone) {
  const isEdit = !!existing;

  Modal.open({
    title: isEdit ? 'Edit Competency' : 'Add Competency',
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: existing?.name || '', placeholder: 'e.g., AI Fundamentals Course, Prompting Champions' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: existing?.description || '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Status', name: 'readinessStatus', type: 'select', options: CompetencyScale.options(), value: existing?.readinessStatus || 'white' }));
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add Competency'}</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        const saved = isEdit ? Store.updateCompetency(existing.id, values) : Store.addCompetency(values);
        Modal.close();
        Toast.success(isEdit ? 'Saved' : `"${saved.name}" added`);
        if (onDone) onDone(saved);
      });
    }
  });
}

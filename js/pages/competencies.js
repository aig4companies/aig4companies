/* ============================================================
   AI Guide for Companies — Competencies Page
   Flat list of competency items (learning, training, champion support —
   no longer typed/split, see context.md "Removed features" 2026-08-30)
   ============================================================ */

const CompetencyReadinessCycle = ['white', 'yellow', 'green'];
const CompetencyReadinessLabels = { white: 'Not ready', yellow: 'In progress', green: 'Ready' };
const CompetencyStatusOptions = [
  { value: 'white', label: 'Not ready' },
  { value: 'yellow', label: 'In progress' },
  { value: 'green', label: 'Ready' }
];
const CompetencyStatusOrder = { white: 0, yellow: 1, green: 2 };

const CompetencyTableColumns = [
  { key: 'name', label: 'Name' },
  { key: 'linked', label: 'Linked' },
  { key: 'status', label: 'Status' }
];

const CompetencyState = { sortField: 'status', sortDir: 'asc' };

function sortCompetencyRows(rows) {
  const dir = CompetencyState.sortDir === 'asc' ? 1 : -1;
  const field = CompetencyState.sortField;
  return [...rows].sort((a, b) => {
    if (field === 'name') return a.name.localeCompare(b.name) * dir;
    if (field === 'linked') return (a.linked.length - b.linked.length) * dir;
    return (CompetencyStatusOrder[a.readinessStatus || 'white'] - CompetencyStatusOrder[b.readinessStatus || 'white']) * dir;
  });
}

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
      <div class="data-inventory" id="competency-list">
        ${items.length ? `
          <div class="data-row data-row--header">
            ${CompetencyTableColumns.map(c => `<span class="data-row__header-cell" data-sort="${c.key}">${c.label}${CompetencyState.sortField === c.key ? (CompetencyState.sortDir === 'asc' ? ' ▲' : ' ▼') : ''}</span>`).join('')}
          </div>
          ${sortCompetencyRows(items).map(item => renderCompetencyRow(item)).join('')}
        ` : `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.competencies}</div>
            <p class="empty-state__title">No competencies yet</p>
            <p class="empty-state__text">Competencies appear here once linked from an AI use case's Competencies tab, or you can add one directly to pre-populate the catalog.</p>
          </div>
        `}
      </div>
    </div>
  `;

  bindCompetenciesEvents(container);
}

function renderCompetencyRow(item) {
  const readiness = item.readinessStatus || 'white';
  return `
    <div class="data-row" data-comp-id="${item.id}">
      <div class="data-row__name-cell">
        <div class="data-row__name">${item.name}</div>
        ${item.description ? `<div class="data-row__desc">${item.description}</div>` : ''}
      </div>
      <span class="data-row__cell"><span class="data-row__linked-count">${item.linked.length}</span> linked</span>
      <span class="status-dot status-dot--${readiness} competency-readiness-dot" data-cycle-readiness="${item.id}" data-readiness="${readiness}" title="Readiness: ${CompetencyReadinessLabels[readiness]} (click to change)"></span>
    </div>
  `;
}

function bindCompetenciesEvents(container) {
  container.querySelector('#btn-tips')?.addEventListener('click', () => openTipsModal('Competencies'));

  container.querySelector('#btn-add-competency')?.addEventListener('click', () => {
    showItemModal(null, () => renderCompetencies({}, container));
  });

  container.querySelectorAll('.data-row__header-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      const field = cell.dataset.sort;
      if (CompetencyState.sortField === field) {
        CompetencyState.sortDir = CompetencyState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        CompetencyState.sortField = field;
        CompetencyState.sortDir = 'asc';
      }
      renderCompetencies({}, container);
    });
  });

  container.querySelectorAll('[data-comp-id]').forEach(row => {
    row.addEventListener('click', () => {
      const item = Store.getCompetency(row.dataset.compId);
      if (item) showItemModal(item, () => renderCompetencies({}, container));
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
      cycleCompetencyReadiness(dot.dataset.cycleReadiness, dot.dataset.readiness);
      renderCompetencies({}, container);
    });
  });
}

function cycleCompetencyReadiness(id, current) {
  const next = CompetencyReadinessCycle[(CompetencyReadinessCycle.indexOf(current || 'white') + 1) % CompetencyReadinessCycle.length];
  Store.updateCompetency(id, { readinessStatus: next });
}

function showItemModal(existing, onDone) {
  const isEdit = !!existing;
  const linked = isEdit ? Store.getLinkedUseCasesForCompetency(existing.id) : [];

  Modal.open({
    title: isEdit ? 'Edit Competency' : 'Add Competency',
    size: isEdit ? 'lg' : undefined,
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: existing?.name || '', placeholder: 'e.g., AI Fundamentals Course, Prompting Champions' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: existing?.description || '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Status', name: 'readinessStatus', type: 'select', options: CompetencyStatusOptions, value: existing?.readinessStatus || 'white' }));

      if (isEdit) {
        const usedByEl = document.createElement('div');
        usedByEl.className = 'section';
        usedByEl.style.marginBottom = '0';
        usedByEl.innerHTML = `
          <div class="section__header"><h3 class="section__title" style="font-size:var(--text-base)">Used By (${linked.length})</h3></div>
          <div>
            ${linked.length ? linked.map(u => `
              <div class="tree-item__row" data-nav-uc="${u.id}" style="cursor:pointer">
                <span class="tree-item__icon">${u.type === 'product' ? Icons.product : Icons.savings}</span>
                <span class="tree-item__label">${u.name}</span>
                <span class="tree-item__meta">${u.parentName}</span>
              </div>
            `).join('') : '<p class="text-sm text-muted">No AI use cases reference this competency yet.</p>'}
          </div>
        `;
        body.appendChild(usedByEl);
        body.querySelectorAll('[data-nav-uc]').forEach(row => {
          row.addEventListener('click', () => {
            const u = linked.find(l => l.id === row.dataset.navUc);
            Modal.close();
            Router.navigate(`/use-case/${u.type}/${u.id}`);
          });
        });
      }
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        ${isEdit ? `<button class="btn btn--danger" id="item-delete" style="margin-right:auto">${Icons.trash} Delete</button>` : ''}
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add Competency'}</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#item-delete')?.addEventListener('click', () => {
        Modal.confirm({
          title: 'Delete Competency',
          message: `Delete "${existing.name}"?${linked.length ? ` It is used by ${linked.length} use case${linked.length !== 1 ? 's' : ''} and will be unlinked.` : ''}`,
          onConfirm: () => {
            Store.deleteCompetency(existing.id);
            Modal.close();
            Toast.success('Competency deleted');
            if (onDone) onDone();
          }
        });
      });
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

/* ============================================================
   AI Guide for Companies — Governance Page
   EU AI Act / AI Inventory
   ============================================================ */

const RiskLevelOptions = [
  { value: 'not-assessed', label: 'Not Assessed' },
  { value: 'minimal', label: 'Minimal Risk' },
  { value: 'limited', label: 'Limited Risk' },
  { value: 'high', label: 'High Risk' },
  { value: 'prohibited', label: 'Prohibited' }
];

const RiskLevelOrder = {};
RiskLevelOptions.forEach((r, i) => { RiskLevelOrder[r.value] = i; });

const GovernanceColumns = [
  { key: 'name', label: 'Name' },
  { key: 'type', label: 'Type' },
  { key: 'risk', label: 'Risk' },
  { key: 'assessment', label: 'Assessment', sortable: false },
  { key: 'status', label: 'Status' },
  { key: '', label: '', sortable: false }
];

const GovernanceState = { sortField: 'status', sortDir: 'asc' };

const GovernanceSortAccessors = {
  name: i => i.name,
  type: i => i.kind,
  risk: i => (RiskLevelOrder[i.riskLevel] ?? 0),
  status: i => GovernanceScale.order(i.governanceStatus)
};

function renderGovernance(params, container) {
  const inventory = Store.getAIInventory();

  const counts = { white: 0, yellow: 0, green: 0 };
  inventory.forEach(i => { counts[i.governanceStatus] = (counts[i.governanceStatus] || 0) + 1; });

  container.innerHTML = `
    <div class="page-topbar">
      <button class="btn-tips-icon" id="btn-tips" title="Tips &amp; Tricks — EU AI Act Guide"><img src="images/tipps.png" class="tips-icon" alt="Tips &amp; Tricks"/></button>
    </div>
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Governance</h1>
        <p class="page-header__subtitle">EU AI Act / AI Inventory — every AI use case from the portfolio, plus governance-only entries</p>
      </div>
      <div class="page-header__actions">
        <button class="btn btn--primary" id="btn-add-gov-item">${Icons.plus} Add Governance-only AI Use</button>
      </div>
    </div>

    <div class="dashboard-status" style="grid-template-columns: repeat(3, 1fr); margin-bottom: var(--space-8)">
      ${renderDataStatCard(counts.white, 'Not assessed')}
      ${renderDataStatCard(counts.yellow, 'In progress')}
      ${renderDataStatCard(counts.green, 'Approved')}
    </div>

    <div class="section">
      <div class="section__header">
        <div>
          <h2 class="section__title">AI Inventory</h2>
          <p class="section__subtitle">${inventory.length} AI use case${inventory.length !== 1 ? 's' : ''} tracked for governance</p>
        </div>
      </div>
      ${renderRowTable({
        columns: GovernanceColumns,
        rows: sortRows(inventory, GovernanceState, GovernanceSortAccessors),
        state: GovernanceState,
        renderRow: renderGovernanceRow,
        emptyHtml: `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.governance}</div>
            <p class="empty-state__title">No AI use cases yet</p>
            <p class="empty-state__text">Use cases created in the Use Cases module appear here automatically. You can also add governance-only entries that sit outside the business-value portfolio.</p>
          </div>`
      })}
    </div>
  `;

  bindGovernanceEvents(container);
}

function sourceBadge(item) {
  if (item.kind === 'product') return `<span class="badge badge--primary">Product</span>`;
  if (item.kind === 'saving') return `<span class="badge badge--accent">Saving</span>`;
  return `<span class="badge badge--neutral">Governance-only</span>`;
}

function renderGovernanceRow(item) {
  const status = item.governanceStatus || 'white';
  const riskTier = EUAI_TIER_META[item.riskLevel] || EUAI_TIER_META['not-assessed'];
  return `
    <tr class="row-table-clickable" data-item-id="${item.id}" data-item-kind="${item.kind}">
      <td>
        <div class="row-table-name">${item.name}</div>
        ${item.groupLabel ? `<div class="row-table-subtext">${item.groupLabel}</div>` : ''}
      </td>
      <td>${sourceBadge(item)}</td>
      <td><span class="badge ${riskTier.badge}" title="EU AI Act risk tier">${riskTier.label}</span></td>
      <td>
        <select class="gov-status-select" data-item-id="${item.id}" data-item-kind="${item.kind}">
          ${GovernanceScale.options().map(o => `<option value="${o.value}" ${status === o.value ? 'selected' : ''}>${o.label}</option>`).join('')}
        </select>
      </td>
      <td><span class="status-dot ${GovernanceScale.dot(status)}" title="${GovernanceScale.label(status)}"></span></td>
      <td>
        <div class="row-table-actions">
          ${item.euActAssessment ? `<button class="btn btn--ghost btn--icon btn--sm btn-view-euai" title="View EU AI Act assessment">${Icons.info}</button>` : ''}
          <button class="btn btn--ghost btn--icon btn--sm btn-assess-euai" title="${item.euActAssessment ? 'Re-run EU AI Act assessment' : 'Run EU AI Act assessment'}">${Icons.zap}</button>
          ${item.kind !== 'governance-only' ? `<button class="btn btn--ghost btn--icon btn--sm btn-view-item" title="Open use case">${Icons.externalLink}</button>` : `
            <button class="btn btn--ghost btn--icon btn--sm btn-edit-gov" title="Edit">${Icons.edit}</button>
            <button class="btn btn--ghost btn--icon btn--sm btn-delete-gov" title="Delete">${Icons.trash}</button>
          `}
        </div>
      </td>
    </tr>
  `;
}

function runEUAIAssess(itemId, itemKind, existingAssessment, container) {
  openEUAIActWizard(existingAssessment, (assessment) => {
    const data = { riskLevel: assessment.result.tier, euActAssessment: assessment };
    if (itemKind === 'governance-only') Store.updateGovernanceAIUse(itemId, data);
    else Store.updateOpportunity(itemId, data);
    Toast.success('EU AI Act assessment saved');
    renderGovernance({}, container);
    openEUAIActResult(assessment, () => runEUAIAssess(itemId, itemKind, assessment, container));
  });
}

function bindGovernanceEvents(container) {
  container.querySelector('#btn-tips')?.addEventListener('click', () => openEUAIActInfoModal());

  container.querySelector('#btn-add-gov-item')?.addEventListener('click', () => {
    showGovernanceItemModal(null, () => renderGovernance({}, container));
  });

  bindRowTableSort(container, GovernanceState, () => renderGovernance({}, container));

  container.querySelectorAll('.btn-assess-euai').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const { itemId, itemKind } = row.dataset;
      const item = Store.getAIInventory().find(i => i.id === itemId);
      runEUAIAssess(itemId, itemKind, item?.euActAssessment, container);
    });
  });

  container.querySelectorAll('.btn-view-euai').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('tr');
      const { itemId, itemKind } = row.dataset;
      const item = Store.getAIInventory().find(i => i.id === itemId);
      if (!item?.euActAssessment) return;
      openEUAIActResult(item.euActAssessment, () => runEUAIAssess(itemId, itemKind, item.euActAssessment, container));
    });
  });

  container.querySelectorAll('.gov-status-select').forEach(sel => {
    sel.addEventListener('change', () => {
      const { itemId, itemKind } = sel.dataset;
      const newStatus = sel.value;
      if (itemKind === 'governance-only') Store.updateGovernanceAIUse(itemId, { governanceStatus: newStatus });
      else Store.updateOpportunity(itemId, { governanceStatus: newStatus });
      Toast.success('Saved');
      renderGovernance({}, container);
    });
  });

  container.querySelectorAll('.row-table tbody tr').forEach(row => {
    const itemId = row.dataset.itemId;
    const itemKind = row.dataset.itemKind;

    row.addEventListener('click', (e) => {
      if (e.target.closest('button, select')) return;
      if (itemKind === 'governance-only') {
        const item = Store.getGovernance().additionalAiUses.find(i => i.id === itemId);
        showGovernanceItemModal(item, () => renderGovernance({}, container));
      } else {
        Router.navigate(`/use-case/${itemKind}/${itemId}`);
      }
    });

    row.querySelector('.btn-view-item')?.addEventListener('click', () => {
      Router.navigate(`/use-case/${itemKind}/${itemId}`);
    });

    row.querySelector('.btn-edit-gov')?.addEventListener('click', () => {
      const item = Store.getGovernance().additionalAiUses.find(i => i.id === itemId);
      showGovernanceItemModal(item, () => renderGovernance({}, container));
    });

    row.querySelector('.btn-delete-gov')?.addEventListener('click', () => {
      const item = Store.getGovernance().additionalAiUses.find(i => i.id === itemId);
      Modal.confirm({
        title: 'Delete Governance Entry',
        message: `Delete "${item?.name || 'this entry'}"?`,
        subMessage: 'This cannot be undone.',
        onConfirm: () => {
          Store.deleteGovernanceAIUse(itemId);
          Toast.success('Deleted');
          renderGovernance({}, container);
        }
      });
    });
  });
}

function showGovernanceItemModal(existing, onDone) {
  const isEdit = !!existing;
  Modal.open({
    title: isEdit ? 'Edit Governance Entry' : 'Add Governance-only AI Use',
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: existing?.name || '', placeholder: 'e.g., Internal HR chatbot pilot' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: existing?.description || '', help: 'Not part of the business-value portfolio — tracked for compliance purposes only' }));
      body.appendChild(FormHelper.createGroup({ label: 'EU AI Act Risk Level', name: 'riskLevel', type: 'select', options: RiskLevelOptions, value: existing?.riskLevel || 'not-assessed' }));
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add Entry'}</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }
        const saved = isEdit ? Store.updateGovernanceAIUse(existing.id, values) : Store.addGovernanceAIUse(values);
        Modal.close();
        Toast.success(isEdit ? 'Saved' : `"${saved.name}" added`);
        if (onDone) onDone();
      });
    }
  });
}

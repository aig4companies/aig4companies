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

const GovStatusOrder = { white: 0, yellow: 1, green: 2 };
const RiskLevelOrder = {};
RiskLevelOptions.forEach((r, i) => { RiskLevelOrder[r.value] = i; });

const GovernanceColumns = [
  { key: 'name', label: 'Name' },
  { key: 'type', label: 'Type' },
  { key: 'risk', label: 'Risk' },
  { key: 'status', label: 'Status' }
];

const GovernanceState = { sortField: 'status', sortDir: 'asc' };

function sortGovernanceRows(rows) {
  const dir = GovernanceState.sortDir === 'asc' ? 1 : -1;
  const field = GovernanceState.sortField;
  return [...rows].sort((a, b) => {
    if (field === 'name') return a.name.localeCompare(b.name) * dir;
    if (field === 'type') return a.type.localeCompare(b.type) * dir;
    if (field === 'risk') return ((RiskLevelOrder[a.riskLevel] ?? 0) - (RiskLevelOrder[b.riskLevel] ?? 0)) * dir;
    return (GovStatusOrder[a.governanceStatus] - GovStatusOrder[b.governanceStatus]) * dir;
  });
}

function renderGovernance(params, container) {
  const inventory = Store.getAIInventory();
  const sorted = sortGovernanceRows(inventory);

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
      ${renderDataStatCard(counts.white, 'Not Assessed')}
      ${renderDataStatCard(counts.yellow, 'In Progress')}
      ${renderDataStatCard(counts.green, 'Approved')}
    </div>

    <div class="section">
      <div class="section__header">
        <div>
          <h2 class="section__title">AI Inventory</h2>
          <p class="section__subtitle">${inventory.length} AI use case${inventory.length !== 1 ? 's' : ''} tracked for governance</p>
        </div>
      </div>
      <div class="governance-inventory" id="governance-list">
        ${sorted.length ? `
          <div class="governance-row governance-row--header">
            ${GovernanceColumns.map(c => `<span class="governance-row__header-cell" data-sort="${c.key}">${c.label}${GovernanceState.sortField === c.key ? (GovernanceState.sortDir === 'asc' ? ' ▲' : ' ▼') : ''}</span>`).join('')}
          </div>
          ${sorted.map(item => renderGovernanceRow(item)).join('')}
        ` : `
          <div class="empty-state">
            <div class="empty-state__icon">${Icons.governance}</div>
            <p class="empty-state__title">No AI use cases yet</p>
            <p class="empty-state__text">Use cases created in the Use Cases module appear here automatically. You can also add governance-only entries that sit outside the business-value portfolio.</p>
          </div>
        `}
      </div>
    </div>
  `;

  bindGovernanceEvents(container);
}

function sourceBadge(item) {
  if (item.type === 'product') return `<span class="badge badge--primary">Product</span>`;
  if (item.type === 'internal') return `<span class="badge badge--accent">Internal</span>`;
  return `<span class="badge badge--neutral">Governance-only</span>`;
}

function renderGovernanceRow(item) {
  const status = item.governanceStatus || 'white';
  const riskTier = EUAI_TIER_META[item.riskLevel] || EUAI_TIER_META['not-assessed'];
  return `
    <div class="governance-row" data-item-id="${item.id}" data-item-type="${item.type}">
      <span class="status-dot status-dot--${status}"></span>
      <div style="flex:1; min-width:0">
        <div class="governance-row__name">${item.name}</div>
        <div class="governance-row__source">${item.parentPath || ''}</div>
      </div>
      ${sourceBadge(item)}
      <span class="badge ${riskTier.badge}" title="EU AI Act risk tier">${riskTier.label}</span>
      <div class="governance-row__status">
        <select class="gov-status-select" data-item-id="${item.id}" data-item-type="${item.type}">
          <option value="white" ${status === 'white' ? 'selected' : ''}>White — Not assessed</option>
          <option value="yellow" ${status === 'yellow' ? 'selected' : ''}>Yellow — In progress</option>
          <option value="green" ${status === 'green' ? 'selected' : ''}>Green — Approved</option>
        </select>
      </div>
      <div class="governance-row__actions">
        ${item.euActAssessment ? `<button class="btn btn--ghost btn--sm btn-view-euai" title="View EU AI Act assessment">${Icons.info} View</button>` : ''}
        <button class="btn btn--ghost btn--sm btn-assess-euai" title="Run EU AI Act assessment">${Icons.zap} ${item.euActAssessment ? 'Re-assess' : 'Assess'}</button>
        ${item.type !== 'governance-only' ? `<button class="btn btn--icon btn--sm btn-view-item" title="Open use case">${Icons.externalLink}</button>` : `
          <button class="btn btn--icon btn--sm btn-edit-gov" title="Edit">${Icons.edit}</button>
          <button class="btn btn--icon btn--sm btn-delete-gov" title="Delete">${Icons.trash}</button>
        `}
      </div>
    </div>
  `;
}

function runEUAIAssess(itemId, itemType, existingAssessment, container) {
  openEUAIActWizard(existingAssessment, (assessment) => {
    const data = { riskLevel: assessment.result.tier, euActAssessment: assessment };
    if (itemType === 'product') Store.updateProductOpportunity(itemId, data);
    else if (itemType === 'internal') Store.updateSavingOpportunity(itemId, data);
    else Store.updateGovernanceAIUse(itemId, data);
    Toast.success('EU AI Act assessment saved');
    renderGovernance({}, container);
    openEUAIActResult(assessment, () => runEUAIAssess(itemId, itemType, assessment, container));
  });
}

function bindGovernanceEvents(container) {
  container.querySelector('#btn-tips')?.addEventListener('click', () => openEUAIActInfoModal());

  container.querySelector('#btn-add-gov-item')?.addEventListener('click', () => {
    showGovernanceItemModal(null, () => renderGovernance({}, container));
  });

  container.querySelectorAll('.governance-row__header-cell').forEach(cell => {
    cell.addEventListener('click', () => {
      const field = cell.dataset.sort;
      if (GovernanceState.sortField === field) {
        GovernanceState.sortDir = GovernanceState.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        GovernanceState.sortField = field;
        GovernanceState.sortDir = 'asc';
      }
      renderGovernance({}, container);
    });
  });

  container.querySelectorAll('.btn-assess-euai').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.governance-row');
      const { itemId, itemType } = row.dataset;
      const item = Store.getAIInventory().find(i => i.id === itemId);
      runEUAIAssess(itemId, itemType, item?.euActAssessment, container);
    });
  });

  container.querySelectorAll('.btn-view-euai').forEach(btn => {
    btn.addEventListener('click', () => {
      const row = btn.closest('.governance-row');
      const { itemId, itemType } = row.dataset;
      const item = Store.getAIInventory().find(i => i.id === itemId);
      if (!item?.euActAssessment) return;
      openEUAIActResult(item.euActAssessment, () => runEUAIAssess(itemId, itemType, item.euActAssessment, container));
    });
  });

  container.querySelectorAll('.gov-status-select').forEach(sel => {
    sel.addEventListener('change', () => {
      const { itemId, itemType } = sel.dataset;
      const newStatus = sel.value;
      if (itemType === 'product') {
        Store.updateProductOpportunity(itemId, { governanceStatus: newStatus });
      } else if (itemType === 'internal') {
        Store.updateSavingOpportunity(itemId, { governanceStatus: newStatus });
      } else {
        Store.updateGovernanceAIUse(itemId, { governanceStatus: newStatus });
      }
      Toast.success('Governance status updated');
      renderGovernance({}, container);
    });
  });

  container.querySelectorAll('.governance-row').forEach(row => {
    const itemId = row.dataset.itemId;
    const itemType = row.dataset.itemType;

    row.querySelector('.btn-view-item')?.addEventListener('click', () => {
      const inventory = Store.getAIInventory();
      const item = inventory.find(i => i.id === itemId);
      if (!item) return;
      Router.navigate(`/use-case/${item.type}/${item.id}`);
    });

    row.querySelector('.btn-edit-gov')?.addEventListener('click', () => {
      const item = Store.getGovernance().additionalAiUses.find(i => i.id === itemId);
      showGovernanceItemModal(item, () => renderGovernance({}, container));
    });

    row.querySelector('.btn-delete-gov')?.addEventListener('click', () => {
      Modal.confirm({
        title: 'Delete Governance Entry',
        message: 'Are you sure you want to delete this governance-only AI use entry?',
        onConfirm: () => {
          Store.deleteGovernanceAIUse(itemId);
          Toast.success('Entry deleted');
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
        if (isEdit) {
          Store.updateGovernanceAIUse(existing.id, values);
          Toast.success('Saved');
        } else {
          Store.addGovernanceAIUse(values);
          Toast.success(`"${values.name}" added to AI Inventory`);
        }
        Modal.close();
        if (onDone) onDone();
      });
    }
  });
}

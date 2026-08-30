/* ============================================================
   AI Guide for Companies — Use Cases Page
   Product Opportunities | Saving Opportunities
   ============================================================ */

const UseCasesState = {
  detailTab: 'overview'
};

const DETAIL_TABS = [
  { key: 'overview', label: 'Overview' },
  { key: 'business-case', label: 'Business Case' },
  { key: 'data', label: 'Data' },
  { key: 'competencies', label: 'Competencies' },
  { key: 'kpis', label: 'KPIs' }
];

const KPI_CATEGORIES = ['Financial', 'Productivity', 'Speed', 'Quality', 'Adoption', 'AI Performance', 'Customer/Product'];

// Value Driver: which BCCalc.WIZARD_TYPES formula shape applies, split by side.
const VALUE_TYPE_KEYS = {
  product: ['revenue', 'service'],
  internal: ['productivity', 'procurement', 'riskAvoidance']
};

function renderUseCases(params, container) {
  if (params.type && params.id) {
    renderUseCaseDetail(params, container);
  } else {
    renderUseCasesList(container);
  }
}

/* ── List View ── */

function renderUseCasesList(container) {
  const productOpportunities = Store.getProductOpportunities();
  const savingOpportunities = Store.getSavingOpportunities();

  container.innerHTML = `
    <div class="page-topbar">
      <button class="btn-tips-icon" id="btn-tips" title="Tips &amp; Tricks"><img src="images/tipps.png" class="tips-icon" alt="Tips &amp; Tricks"/></button>
    </div>
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Use Cases</h1>
        <p class="page-header__subtitle">Manage the path from business opportunity to measurable AI value</p>
      </div>
    </div>
    <div class="split-view">
      <div class="split-view__panel product-panel">
        <div class="split-view__panel-header">
          <div class="use-cases-header"><span class="use-cases-header__icon">${Icons.product}</span><span class="split-view__panel-title">Product Opportunities</span></div>
          <button class="btn btn--primary btn--sm" id="btn-add-product-opportunity">${Icons.plus} Add Opportunity</button>
        </div>
        <div class="split-view__panel-body">
          ${productOpportunities.length ? renderOpportunityTable(productOpportunities, 'product') : emptyTreeState('No product opportunities yet', 'Add one to start mapping AI-enabled product opportunities.')}
        </div>
      </div>
      <div class="split-view__panel savings-panel">
        <div class="split-view__panel-header">
          <div class="use-cases-header"><span class="use-cases-header__icon">${Icons.savings}</span><span class="split-view__panel-title">Saving Opportunities</span></div>
          <div style="display:flex; gap:var(--space-2)">
            <button class="btn btn--secondary btn--sm" id="btn-typical-opportunities">${Icons.zap} Typical Saving Opportunities</button>
            <button class="btn btn--accent btn--sm" id="btn-add-saving-opportunity">${Icons.plus} Add Opportunity</button>
          </div>
        </div>
        <div class="split-view__panel-body">
          ${savingOpportunities.length ? renderOpportunityTable(savingOpportunities, 'internal') : emptyTreeState('No saving opportunities yet', 'Add one to start mapping where organizational effort goes.')}
        </div>
      </div>
    </div>
  `;

  bindUseCasesListEvents(container);
}

function emptyTreeState(title, text) {
  return `
    <div class="empty-state">
      <div class="empty-state__icon">${Icons.zap}</div>
      <p class="empty-state__title">${title}</p>
      <p class="empty-state__text">${text}</p>
    </div>
  `;
}

const UseCasesListState = {
  product: { sortField: 'name', sortDir: 'asc' },
  internal: { sortField: 'name', sortDir: 'asc' }
};

function sortOpportunityRows(items, side) {
  const state = UseCasesListState[side];
  const dir = state.sortDir === 'asc' ? 1 : -1;
  const field = state.sortField;
  return [...items].sort((a, b) => {
    if (field === 'name') return a.name.localeCompare(b.name) * dir;
    if (field === 'group') {
      const ga = (side === 'product' ? a.productLine : a.discipline) || '';
      const gb = (side === 'product' ? b.productLine : b.discipline) || '';
      return ga.localeCompare(gb) * dir;
    }
    return (GovStatusOrder[a.governanceStatus || 'white'] - GovStatusOrder[b.governanceStatus || 'white']) * dir;
  });
}

function renderOpportunityTable(items, side) {
  const state = UseCasesListState[side];
  const columns = [
    { key: 'name', label: 'Name' },
    { key: 'group', label: side === 'product' ? 'Product Line' : 'Discipline' },
    { key: 'governance', label: 'Governance' }
  ];
  return `
    <div class="row-table-wrap">
      <table class="row-table">
        <thead>
          <tr>
            ${columns.map(c => `<th data-sort="${c.key}" data-side="${side}">${c.label}${state.sortField === c.key ? (state.sortDir === 'asc' ? ' ▲' : ' ▼') : ''}</th>`).join('')}
            <th></th>
          </tr>
        </thead>
        <tbody>
          ${sortOpportunityRows(items, side).map(item => renderOpportunityRow(item, side)).join('')}
        </tbody>
      </table>
    </div>
  `;
}

function renderOpportunityRow(item, side) {
  const groupText = side === 'product' ? item.productLine : item.discipline;
  return `
    <tr class="row-table-clickable" data-navigate="${side}" data-id="${item.id}">
      <td class="row-table-td--name"><span class="tree-item__icon">${side === 'product' ? Icons.star : Icons.zap}</span>${item.name}</td>
      <td>${groupText || '—'}</td>
      <td><span class="status-dot status-dot--${item.governanceStatus || 'white'}" title="Governance"></span></td>
      <td class="row-table-td--actions">
        <div class="row-table-actions">
          <button class="btn btn--ghost btn--icon btn--sm btn-edit-opportunity" data-side="${side}" data-id="${item.id}" title="Edit">${Icons.edit}</button>
          <button class="btn btn--ghost btn--icon btn--sm" data-action="delete-opportunity" data-side="${side}" data-id="${item.id}" title="Delete">${Icons.trash}</button>
        </div>
      </td>
    </tr>
  `;
}

function bindUseCasesListEvents(container) {
  container.querySelector('#btn-add-product-opportunity')?.addEventListener('click', () => {
    const item = Store.addProductOpportunity({});
    UseCasesState.detailTab = 'overview';
    Router.navigate(`/use-case/product/${item.id}`);
  });
  container.querySelector('#btn-add-saving-opportunity')?.addEventListener('click', () => {
    const item = Store.addSavingOpportunity({});
    UseCasesState.detailTab = 'overview';
    Router.navigate(`/use-case/internal/${item.id}`);
  });

  container.querySelector('#btn-typical-opportunities')?.addEventListener('click', () => showTypicalOpportunitiesModal(container));
  container.querySelector('#btn-tips')?.addEventListener('click', () => openTipsModal('Use Cases'));

  container.querySelectorAll('.row-table th[data-sort]').forEach(cell => {
    cell.addEventListener('click', () => {
      const { sort: field, side } = cell.dataset;
      const state = UseCasesListState[side];
      if (state.sortField === field) {
        state.sortDir = state.sortDir === 'asc' ? 'desc' : 'asc';
      } else {
        state.sortField = field;
        state.sortDir = 'asc';
      }
      renderUseCasesList(container);
    });
  });

  container.querySelectorAll('[data-navigate]').forEach(row => {
    row.addEventListener('click', () => {
      const { navigate, id } = row.dataset;
      Router.navigate(`/use-case/${navigate}/${id}`);
    });
  });

  container.querySelectorAll('.btn-edit-opportunity').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      Router.navigate(`/use-case/${btn.dataset.side}/${btn.dataset.id}`);
    });
  });

  container.querySelectorAll('[data-action="delete-opportunity"]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      confirmDeleteOpportunity(btn.dataset.side, btn.dataset.id, container);
    });
  });
}

/* ── Typical Saving Opportunities ── */

function showTypicalOpportunitiesModal(listContainer) {
  const profile = Store.getCompanyProfile();
  const industry = profile.industry;
  const template = industry ? IndustryTemplates[industry] : null;

  if (!template) {
    Modal.open({
      title: 'Typical Saving Opportunities',
      content: `
        <div class="empty-state">
          <div class="empty-state__icon">${Icons.zap}</div>
          <p class="empty-state__title">No industry set yet</p>
          <p class="empty-state__text">Set your organization's industry in Company Profile to see typical activities and AI opportunities for peers in that industry.</p>
        </div>
      `,
      footer: (footerEl) => {
        footerEl.innerHTML = `
          <button class="btn btn--secondary" id="modal-cancel">Close</button>
          <button class="btn btn--primary" id="btn-go-profile">${Icons.users} Go to Company Profile</button>
        `;
        footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
        footerEl.querySelector('#btn-go-profile').addEventListener('click', () => {
          Modal.close();
          Router.navigate('/company-profile');
        });
      }
    });
    return;
  }

  renderTypicalOpportunitiesModal(template, listContainer);
}

function renderTypicalOpportunitiesModal(template, listContainer) {
  const yourSavingOpportunities = Store.getSavingOpportunities();

  Modal.open({
    title: `${template.name} — Typical Saving Opportunities`,
    size: 'xl',
    content: (body) => {
      body.innerHTML = `
        <div style="display:flex; align-items:flex-start; justify-content:space-between; gap:var(--space-4); margin-bottom: var(--space-5)">
          <p class="text-sm text-secondary" style="margin:0">Industry-specific activities and use cases to help you start. Import a whole activity, or click a single opportunity tag (e.g. "Predictive Network Maintenance") to add just that one as a saving opportunity.</p>
          <button class="btn btn--primary btn--sm" id="btn-import-all-activities" style="flex-shrink:0">${Icons.plus} Import All</button>
        </div>
        <div class="grid grid-2" style="gap: var(--space-4)">
          ${template.activities.map(act => renderOpportunityCard(act, yourSavingOpportunities)).join('')}
        </div>
        ${template.benchmarkSources ? `
          <div class="benchmark-sources">
            <div class="benchmark-sources__title">Sources &amp; methodology</div>
            <ul>${template.benchmarkSources.map(s => `<li>${s}</li>`).join('')}</ul>
            ${template.benchmarkCaveat ? `<p class="mt-2">${template.benchmarkCaveat}</p>` : ''}
          </div>
        ` : ''}
      `;
      bindTypicalOpportunitiesEvents(body, template, listContainer);
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `<button class="btn btn--secondary" id="modal-cancel">Close</button>`;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
    }
  });
}

function renderOpportunityCard(act, yourSavingOpportunities) {
  const yourUCNames = yourSavingOpportunities
    .filter(s => (s.discipline || '').toLowerCase() === act.name.toLowerCase())
    .map(s => s.name.toLowerCase());
  const allImported = act.aiUseCases.every(uc => yourUCNames.includes(uc.name.toLowerCase()));

  return `
    <div class="card card--compact">
      <div class="card__header">
        <div>
          <h4 class="card__title">${act.name}</h4>
          <span class="text-xs text-muted">~${act.suggestedLoad}% typical effort share</span>
        </div>
        ${allImported
          ? `<span class="badge badge--success">${Icons.check} Imported</span>`
          : `<button class="btn btn--ghost btn--sm btn-import-activity" data-activity="${act.name}" title="Import ${yourUCNames.length ? 'remaining' : 'this'} use cases">${Icons.plus}</button>`}
      </div>
      <p class="text-sm text-secondary mb-2">${act.description}</p>
      <div style="display:flex;flex-wrap:wrap;gap:var(--space-1)">
        ${act.aiUseCases.map(uc => renderOpportunityTag(act, uc, yourUCNames)).join('')}
      </div>
    </div>
  `;
}

function renderOpportunityTag(act, uc, yourUCNames) {
  if (yourUCNames.includes(uc.name.toLowerCase())) {
    return `<span class="tag tag--imported" title="Already in your Saving Opportunities">${uc.name} <span class="tag__add">${Icons.check}</span></span>`;
  }
  return `<span class="tag tag--addable" data-activity="${act.name}" data-usecase="${uc.name}" title="Add as a saving opportunity under &quot;${act.name}&quot;">${uc.name} <span class="tag__add">${Icons.plus}</span></span>`;
}

function bindTypicalOpportunitiesEvents(body, template, listContainer) {
  body.querySelector('#btn-import-all-activities')?.addEventListener('click', () => {
    let newUseCases = 0;
    template.activities.forEach(act => {
      newUseCases += importActivityTemplate(act).added;
    });
    if (newUseCases > 0) {
      Toast.success(`Imported ${newUseCases} new saving opportunit${newUseCases === 1 ? 'y' : 'ies'}`);
      renderTypicalOpportunitiesModal(template, listContainer);
      renderUseCases({}, listContainer);
    } else {
      Toast.info('Everything is already imported');
    }
  });

  body.querySelectorAll('.btn-import-activity').forEach(btn => {
    btn.addEventListener('click', () => {
      const actName = btn.dataset.activity;
      const actTemplate = template.activities.find(a => a.name === actName);
      if (!actTemplate) return;
      const { added } = importActivityTemplate(actTemplate);
      Toast.success(added > 0 ? `Imported ${added} use case${added === 1 ? '' : 's'} into "${actName}"` : `"${actName}" is already fully imported`);
      renderTypicalOpportunitiesModal(template, listContainer);
      renderUseCases({}, listContainer);
    });
  });

  body.querySelectorAll('.tag--addable').forEach(tag => {
    tag.addEventListener('click', () => {
      const actName = tag.dataset.activity;
      const ucName = tag.dataset.usecase;
      const actTemplate = template.activities.find(a => a.name === actName);
      const ucTemplate = actTemplate?.aiUseCases.find(u => u.name === ucName);
      if (!actTemplate || !ucTemplate) return;
      importSingleUseCase(actTemplate, ucTemplate);
      Toast.success(`Added "${ucName}" to "${actName}"`);
      renderTypicalOpportunitiesModal(template, listContainer);
      renderUseCases({}, listContainer);
    });
  });
}

function importActivityTemplate(actTemplate) {
  const existingNames = Store.getSavingOpportunities()
    .filter(s => (s.discipline || '').toLowerCase() === actTemplate.name.toLowerCase())
    .map(s => s.name.toLowerCase());
  let added = 0;
  actTemplate.aiUseCases.forEach(uc => {
    if (!existingNames.includes(uc.name.toLowerCase())) {
      Store.addSavingOpportunity({ name: uc.name, description: uc.description, discipline: actTemplate.name, valueType: uc.valueType || 'productivity' });
      added++;
    }
  });
  return { added };
}

function importSingleUseCase(actTemplate, ucTemplate) {
  const exists = Store.getSavingOpportunities().some(s =>
    (s.discipline || '').toLowerCase() === actTemplate.name.toLowerCase() && s.name.toLowerCase() === ucTemplate.name.toLowerCase()
  );
  if (!exists) {
    Store.addSavingOpportunity({ name: ucTemplate.name, description: ucTemplate.description, discipline: actTemplate.name, valueType: ucTemplate.valueType || 'productivity' });
  }
}

/* ── Delete confirm (shared by both sides) ── */

function confirmDeleteOpportunity(side, id, container) {
  const item = side === 'product' ? Store.getProductOpportunity(id) : Store.getSavingOpportunity(id);
  if (!item) return;
  Modal.confirm({
    title: side === 'product' ? 'Delete Product Opportunity' : 'Delete Saving Opportunity',
    message: `Delete "${item.name}"?`,
    subMessage: 'This cannot be undone.',
    onConfirm: () => {
      if (side === 'product') Store.deleteProductOpportunity(id); else Store.deleteSavingOpportunity(id);
      Toast.success('Deleted');
      renderUseCases({}, container);
    }
  });
}

/* ── Detail View ── */

function getUseCaseAdapter(params) {
  const { type, id } = params;
  if (type === 'product') {
    const item = Store.getProductOpportunity(id);
    if (!item) return null;
    return {
      type: 'product',
      item,
      breadcrumb: item.productLine || '',
      update: (data) => Store.updateProductOpportunity(id, data),
      linkData: (dsId) => Store.linkDataSource(id, dsId, 'product'),
      unlinkData: (dsId) => Store.unlinkDataSource(id, dsId),
      linkCompetency: (compId) => Store.linkCompetency(id, compId, 'product'),
      unlinkCompetency: (compId) => Store.unlinkCompetency(id, compId)
    };
  }
  const item = Store.getSavingOpportunity(id);
  if (!item) return null;
  return {
    type: 'internal',
    item,
    breadcrumb: item.discipline || '',
    update: (data) => Store.updateSavingOpportunity(id, data),
    linkData: (dsId) => Store.linkDataSource(id, dsId, 'internal'),
    unlinkData: (dsId) => Store.unlinkDataSource(id, dsId),
    linkCompetency: (compId) => Store.linkCompetency(id, compId, 'internal'),
    unlinkCompetency: (compId) => Store.unlinkCompetency(id, compId)
  };
}

function renderUseCaseDetail(params, container) {
  const adapter = getUseCaseAdapter(params);
  if (!adapter) {
    Toast.error('Use case not found');
    Router.navigate('/use-cases');
    return;
  }
  const { item, type } = adapter;

  container.innerHTML = `
    <div class="detail-view">
      <div class="detail-view__back" id="btn-back">${Icons.arrowLeft} Back to Use Cases</div>
      <div class="page-header">
        <div class="page-header__left">
          <div class="use-cases-header">
            <span class="badge ${type === 'product' ? 'badge--primary' : 'badge--accent'}">${type === 'product' ? 'Product Opportunity' : 'Saving Opportunity'}</span>
            <span class="status-dot status-dot--${item.governanceStatus || 'white'}" title="Governance: ${GovernanceLabels[item.governanceStatus]?.label || 'Not assessed'}"></span>
          </div>
          <h1 class="page-header__title">${item.name}</h1>
          ${adapter.breadcrumb ? `<p class="page-header__subtitle">${adapter.breadcrumb}</p>` : ''}
        </div>
        <div class="page-header__actions">
          <button class="btn btn--primary" id="btn-save-overview" disabled>${Icons.check} Save</button>
        </div>
      </div>

      <div class="detail-tabs" id="detail-tabs">
        ${DETAIL_TABS.map(t => `<button class="detail-tabs__tab ${UseCasesState.detailTab === t.key ? 'active' : ''}" data-tab="${t.key}">${t.label}</button>`).join('')}
      </div>
      <div class="detail-tabs__content" id="tab-content">
        ${renderTabContent(UseCasesState.detailTab, adapter)}
      </div>
    </div>
  `;

  bindDetailEvents(container, params, adapter);
}

function renderTabContent(tab, adapter) {
  switch (tab) {
    case 'overview': return renderOverviewTab(adapter);
    case 'business-case': return renderBusinessCaseTab(adapter);
    case 'data': return renderDataTab(adapter);
    case 'competencies': return renderCompetenciesTab(adapter);
    case 'kpis': return renderKPIsTab(adapter);
    default: return '';
  }
}

function bindDetailEvents(container, params, adapter) {
  container.querySelector('#btn-back').addEventListener('click', () => Router.navigate('/use-cases'));

  container.querySelectorAll('.detail-tabs__tab').forEach(tab => {
    tab.addEventListener('click', () => {
      UseCasesState.detailTab = tab.dataset.tab;
      renderUseCaseDetail(params, container);
    });
  });

  const refresh = () => renderUseCaseDetail(params, container);
  switch (UseCasesState.detailTab) {
    case 'overview': bindOverviewEvents(container, adapter, refresh); break;
    case 'business-case': bindBusinessCaseEvents(container, adapter, refresh); break;
    case 'data': bindDataTabEvents(container, adapter, refresh); break;
    case 'competencies': bindCompetenciesTabEvents(container, adapter, refresh); break;
    case 'kpis': bindKPIsEvents(container, adapter, refresh); break;
  }
}

/* ── Overview Tab ── */

function renderOverviewTab(adapter) {
  const { item, type } = adapter;
  const dataCount = item.requiredDataSources.length;
  const competencyCount = (item.requiredCompetencies || []).length;
  const effort = item.implementation?.totalEffort || 0;
  const solutionCount = item.thirdPartySolutions?.length || 0;
  const kpiCount = item.kpis?.length || 0;
  const groupLabel = type === 'product' ? 'Product Line' : 'Discipline';
  const groupValue = type === 'product' ? (item.productLine || '') : (item.discipline || '');
  const valueTypeKeys = VALUE_TYPE_KEYS[type];

  return `
    <div class="uc-detail__meta">
      <div class="uc-detail__meta-item"><span class="uc-detail__meta-label">Data Sources</span><span class="uc-detail__meta-value">${dataCount}</span></div>
      <div class="uc-detail__meta-item"><span class="uc-detail__meta-label">Competencies</span><span class="uc-detail__meta-value">${competencyCount}</span></div>
      <div class="uc-detail__meta-item"><span class="uc-detail__meta-label">Implementation Effort</span><span class="uc-detail__meta-value">${effort > 0 ? effort + ' PM' : '—'}</span></div>
      <div class="uc-detail__meta-item"><span class="uc-detail__meta-label">Solutions Considered</span><span class="uc-detail__meta-value">${solutionCount}</span></div>
      <div class="uc-detail__meta-item"><span class="uc-detail__meta-label">KPIs Defined</span><span class="uc-detail__meta-value">${kpiCount}</span></div>
    </div>
    <div class="card">
      <div class="card__header"><h3 class="card__title">Details</h3></div>
      <div class="form-row">
        <div class="form-group"><label class="form-group__label">Name</label><input type="text" id="overview-name" value="${item.name}"/></div>
        <div class="form-group"><label class="form-group__label">${groupLabel} <span class="text-xs text-muted">(optional)</span></label><input type="text" id="overview-group" value="${groupValue}"/></div>
      </div>
      <div class="form-group">
        <label class="form-group__label">Value Driver</label>
        <div class="bc-wizard__types" id="overview-value-type-tiles">
          ${valueTypeKeys.map(key => {
            const def = BCCalc.WIZARD_TYPES[key];
            return `
              <button type="button" class="bc-wizard__type ${item.valueType === key ? 'active' : ''}" data-value-type="${key}">
                <span class="bc-wizard__type-label">${def.label}</span>
                <span class="bc-wizard__type-desc">${def.desc}</span>
              </button>
            `;
          }).join('')}
        </div>
      </div>
    </div>
  `;
}

function bindOverviewEvents(container, adapter, refresh) {
  const groupField = adapter.type === 'product' ? 'productLine' : 'discipline';
  const saveBtn = container.querySelector('#btn-save-overview');
  let pendingValueType = adapter.item.valueType;

  const markDirty = () => { if (saveBtn) saveBtn.disabled = false; };

  container.querySelector('#overview-name')?.addEventListener('input', markDirty);
  container.querySelector('#overview-group')?.addEventListener('input', markDirty);

  container.querySelectorAll('#overview-value-type-tiles .bc-wizard__type').forEach(tile => {
    tile.addEventListener('click', () => {
      pendingValueType = tile.dataset.valueType;
      container.querySelectorAll('#overview-value-type-tiles .bc-wizard__type').forEach(t => t.classList.toggle('active', t === tile));
      markDirty();
    });
  });

  saveBtn?.addEventListener('click', () => {
    const name = container.querySelector('#overview-name').value.trim();
    if (!name) { Toast.warning('Name is required'); return; }
    adapter.update({
      name,
      [groupField]: container.querySelector('#overview-group').value,
      valueType: pendingValueType
    });
    Toast.success('Saved');
    refresh();
  });
}

/* ── Business Case Tab ──
   A business case is a set of competing solutions (in-house, vendor A,
   vendor B…), each with its own economics, laid out as a comparison
   table — pick a row as the chosen solution via its radio button. */

function renderBusinessCaseTab(adapter) {
  const { item } = adapter;
  const solutions = item.thirdPartySolutions || [];
  const selectedIdx = item.selectedSolutionIndex;
  let bestIdx = null, bestNet = -Infinity;
  if (solutions.length > 1) {
    solutions.forEach((s, i) => {
      const net = BCCalc.compute(s).netOverHorizon;
      if (net > bestNet) { bestNet = net; bestIdx = i; }
    });
  }

  let chosenNote = '';
  if (selectedIdx != null && solutions[selectedIdx]) {
    const sel = solutions[selectedIdx];
    const c = BCCalc.compute(sel);
    chosenNote = `<div class="bc-sol-chosen-note">Selected: <strong>${sel.name || 'Unnamed solution'}</strong> — ${formatCurrency(c.annualNet)}/yr net, payback ${BCCalc.paybackLabel(c)}, ${formatCurrency(c.netOverHorizon)} over ${c.horizon} yrs.</div>`;
  }

  return `
    <div class="card">
      <div class="card__header">
        <h3 class="card__title">Business Case</h3>
      </div>

      ${solutions.length ? `
      <div class="bc-sol-wrap">
        <table class="bc-sol">
          <thead>
            <tr>
              <th class="bc-sol-th--sel">Pick</th>
              <th class="bc-sol-th--best"></th>
              <th>Solution</th>
              <th>One-time</th>
              <th>Annual cost</th>
              <th>Annual benefit</th>
              <th>Annual net</th>
              <th>Payback</th>
              <th>Net (horizon)</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${solutions.map((s, i) => renderSolutionRow(s, i, i === selectedIdx, i === bestIdx)).join('')}
          </tbody>
        </table>
      </div>
      ${chosenNote}
      ` : '<p class="text-sm text-muted mb-4">No solutions evaluated yet — add the options you\'re weighing (in-house, vendor A, vendor B…) and compare their economics.</p>'}

      <button class="btn btn--add mt-4" id="btn-add-solution">${Icons.plus} Add Solution</button>
    </div>

    ${solutions.length ? (() => {
      const monthly = BCCalc.computeMonthlySeries(BCCalc.pickSolution(item));
      return `
      <div class="card mt-4">
        <div class="card__header">
          <h3 class="card__title">Cumulative Cash Flow</h3>
          <span class="badge ${monthly.breakEvenMonth !== null ? 'badge--success' : 'badge--neutral'}">${BCCalc.breakEvenLabel(monthly)}</span>
        </div>
        <div class="bc-chart-wrap">${BCCalc.renderChart(monthly)}</div>
      </div>
    `;
    })() : ''}
  `;
}

function renderSolutionRow(s, i, isSelected, isBest) {
  const calc = BCCalc.compute(s);
  return `
    <tr class="${isSelected ? 'bc-sol-row--chosen' : ''}">
      <td class="bc-sol-td--sel"><input type="radio" name="bc-sol-select" ${isSelected ? 'checked' : ''} data-idx="${i}" aria-label="Select ${s.name || 'solution'}"/></td>
      <td class="bc-sol-td--best">${isBest ? `<span class="badge badge--success">Best net</span>` : ''}</td>
      <td class="bc-sol-td--name">${s.name || 'Unnamed solution'}${s.sourcing ? `<span class="badge badge--neutral">${s.sourcing}</span>` : ''}</td>
      <td class="mono">${formatCurrency(calc.oneTime)}</td>
      <td class="mono">${formatCurrency(calc.annualCost)}</td>
      <td class="mono">${formatCurrency(calc.annualBenefit)}</td>
      <td class="mono ${calc.annualNet >= 0 ? 'text-success' : 'text-danger'}">${formatCurrency(calc.annualNet)}</td>
      <td class="mono">${BCCalc.paybackLabel(calc)}</td>
      <td class="mono ${calc.netOverHorizon >= 0 ? 'text-success' : 'text-danger'}">${formatCurrency(calc.netOverHorizon)}</td>
      <td>
        <div class="bc-sol-rowbtns">
          <button class="btn btn--ghost btn--icon btn--sm btn-edit-solution" data-idx="${i}" title="Edit">${Icons.edit}</button>
          <button class="btn btn--ghost btn--icon btn--sm btn-delete-solution" data-idx="${i}" title="Delete">${Icons.trash}</button>
        </div>
      </td>
    </tr>
  `;
}

function bindBusinessCaseEvents(container, adapter, refresh) {
  const solutions = adapter.item.thirdPartySolutions || [];
  const selectedIdx = adapter.item.selectedSolutionIndex;

  container.querySelector('#btn-add-solution')?.addEventListener('click', () => {
    showSolutionModal(adapter.item.name, null, (values) => { adapter.update({ thirdPartySolutions: [...solutions, values] }); refresh(); });
  });

  container.querySelectorAll('.btn-edit-solution').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      showSolutionModal(adapter.item.name, solutions[idx], (values) => {
        adapter.update({ thirdPartySolutions: solutions.map((s, i) => i === idx ? values : s) });
        refresh();
      });
    });
  });

  container.querySelectorAll('.btn-delete-solution').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      let newSelected = selectedIdx;
      if (selectedIdx === idx) newSelected = null;
      else if (selectedIdx != null && idx < selectedIdx) newSelected = selectedIdx - 1;
      adapter.update({ thirdPartySolutions: solutions.filter((_, i) => i !== idx), selectedSolutionIndex: newSelected });
      refresh();
    });
  });

  container.querySelectorAll('input[name="bc-sol-select"]').forEach(radio => {
    radio.addEventListener('change', () => {
      const idx = parseInt(radio.dataset.idx, 10);
      adapter.update({ selectedSolutionIndex: idx });
      refresh();
    });
  });
}

/* ── Data Tab ── */

function renderDataTab(adapter) {
  const { item } = adapter;
  const linked = item.requiredDataSources.map(id => Store.getDataSource(id)).filter(Boolean);
  return `
    <div class="card">
      <div class="card__header"><h3 class="card__title">Required Data Sources</h3></div>

      ${linked.length ? `
      <div class="row-table-wrap">
        <table class="row-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Format</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${linked.map(ds => renderLinkedDataSourceRow(ds)).join('')}
          </tbody>
        </table>
      </div>
      ` : '<p class="text-sm text-muted mb-4">No data sources linked yet. A serious business case should identify what data this depends on.</p>'}

      <button class="btn btn--add mt-4" id="btn-new-ds">${Icons.plus} Add Data Source</button>
    </div>
  `;
}

function renderLinkedDataSourceRow(ds) {
  const status = dataSourceStatus(ds);
  return `
    <tr>
      <td class="row-table-td--name">${ds.name}</td>
      <td>${ds.format || '—'}</td>
      <td><span class="status-dot status-dot--${status}" title="${DataStatusTitles[status]}"></span></td>
      <td class="row-table-td--actions">
        <div class="row-table-actions">
          <button class="btn btn--ghost btn--icon btn--sm btn-edit-ds" data-id="${ds.id}" title="Edit">${Icons.edit}</button>
          <button class="btn btn--ghost btn--icon btn--sm btn-unlink-ds" data-id="${ds.id}" title="Unlink">${Icons.close}</button>
        </div>
      </td>
    </tr>
  `;
}

function bindDataTabEvents(container, adapter, refresh) {
  container.querySelectorAll('.btn-edit-ds').forEach(btn => {
    btn.addEventListener('click', () => openDataSourceDetail(btn.dataset.id, container, refresh));
  });
  container.querySelectorAll('.btn-unlink-ds').forEach(btn => {
    btn.addEventListener('click', () => { adapter.unlinkData(btn.dataset.id); refresh(); });
  });
  container.querySelector('#btn-new-ds')?.addEventListener('click', () => {
    showDataSourceFormModal((ds) => { adapter.linkData(ds.id); refresh(); });
  });
}

/* ── Competencies Tab ── */

function renderCompetenciesTab(adapter) {
  const { item } = adapter;
  const required = item.requiredCompetencies || [];
  const linked = required.map(id => Store.getCompetency(id)).filter(Boolean);

  return `
    <div class="card">
      <div class="card__header"><h3 class="card__title">Required Competencies</h3></div>

      ${linked.length ? `
      <div class="row-table-wrap">
        <table class="row-table">
          <thead>
            <tr>
              <th>Name</th>
              <th>Status</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${linked.map(c => renderLinkedCompetencyRow(c)).join('')}
          </tbody>
        </table>
      </div>
      ` : '<p class="text-sm text-muted mb-4">No competencies linked yet. Identify the skills, training or champion support this use case depends on.</p>'}

      <button class="btn btn--add mt-4" id="btn-new-comp">${Icons.plus} Add Competency</button>
    </div>
  `;
}

function renderLinkedCompetencyRow(c) {
  const readiness = c.readinessStatus || 'white';
  return `
    <tr>
      <td class="row-table-td--name">${c.name}</td>
      <td><span class="status-dot status-dot--${readiness}" title="Readiness: ${CompetencyReadinessLabels[readiness]}"></span></td>
      <td class="row-table-td--actions">
        <div class="row-table-actions">
          <button class="btn btn--ghost btn--icon btn--sm btn-edit-comp" data-id="${c.id}" title="Edit">${Icons.edit}</button>
          <button class="btn btn--ghost btn--icon btn--sm btn-unlink-comp" data-id="${c.id}" title="Unlink">${Icons.close}</button>
        </div>
      </td>
    </tr>
  `;
}

function bindCompetenciesTabEvents(container, adapter, refresh) {
  container.querySelectorAll('.btn-edit-comp').forEach(btn => {
    btn.addEventListener('click', () => {
      const item = Store.getCompetency(btn.dataset.id);
      if (item) showItemModal(item, () => refresh());
    });
  });
  container.querySelectorAll('.btn-unlink-comp').forEach(btn => {
    btn.addEventListener('click', () => {
      adapter.unlinkCompetency(btn.dataset.id);
      refresh();
    });
  });
  container.querySelector('#btn-new-comp')?.addEventListener('click', () => {
    showItemModal(null, (created) => {
      if (created) { adapter.linkCompetency(created.id); refresh(); }
    });
  });
}

/* ── Solution modal (add/edit) — shared by the Business Case table ── */

function readSolutionForm(body, sourcing) {
  const val = (sel) => body.querySelector(sel).value;
  const num = (sel) => { const v = val(sel); return v === '' ? null : parseFloat(v); };
  const name = sourcing === 'In-house' ? 'In-house' : (val('#sol_name').trim() || '3rd party');
  return {
    name,
    sourcing,
    oneTime: num('#sol_oneTime'),
    annualCost: num('#sol_annualCost'),
    annualBenefit: num('#sol_annualBenefit'),
    horizon: num('#sol_horizon') || 5,
    kind: val('#sol_kind')
  };
}

function showSolutionModal(caseName, existing, onSave) {
  openSolutionModalWithDraft(caseName, !!existing, existing || {}, onSave);
}

function openSolutionModalWithDraft(caseName, isEdit, draft, onSave) {
  let modalBodyEl = null;
  let sourcing = draft.sourcing === 'In-house' ? 'In-house' : '3rd party';

  Modal.open({
    title: `${isEdit ? 'Edit Solution' : 'Add Solution'} — ${caseName}`,
    content: (body) => {
      modalBodyEl = body;
      body.innerHTML = `
        <div class="form-group">
          <label class="form-group__label">Sourcing</label>
          <div class="bc-seg" role="group" aria-label="Sourcing" id="sol_sourcing">
            <button type="button" data-src="3rd party" aria-pressed="${sourcing !== 'In-house'}">3rd party</button>
            <button type="button" data-src="In-house" aria-pressed="${sourcing === 'In-house'}">In-house development</button>
          </div>
        </div>

        <div class="form-group" id="sol-name-field">
          <label class="form-group__label">Solution name</label>
          <input type="text" id="sol_name" placeholder="e.g. Vendor A" value="${draft.name && draft.name !== 'In-house' ? draft.name : ''}"/>
        </div>

        <div class="bc-wizard__derived" id="sol-dev-est" style="display:none; margin-bottom:var(--space-4)">
          <div class="bc-wizard__derived-title">Estimate development cost</div>
          <div class="form-row">
            <div class="form-group" style="margin-bottom:0"><label class="form-group__label">Effort — person-months</label><input type="number" id="dev_pm" min="0" value="12"/></div>
            <div class="form-group" style="margin-bottom:0"><label class="form-group__label">Hours / person-month</label><input type="number" id="dev_hrs" min="1" value="150"/></div>
          </div>
          <div class="form-group" style="margin:var(--space-3) 0 0"><label class="form-group__label">Hourly cost (€)</label><input type="number" id="dev_rate" min="0" value="90"/></div>
          <div class="bc-wizard__drow bc-wizard__drow--total"><span>Estimated one-time development</span><span class="mono" id="dev_total">—</span></div>
          <button type="button" class="btn btn--secondary btn--sm" id="dev_apply" style="margin-top:var(--space-3); width:100%">Use as one-time investment →</button>
        </div>

        <div class="bc-seg" role="tablist" aria-label="Entry mode" style="margin-bottom:var(--space-4)">
          <button type="button" role="tab" id="sol-tab-manual" aria-selected="true">Enter numbers</button>
          <button type="button" role="tab" id="sol-tab-wizard" aria-selected="false">Use wizard</button>
        </div>

        <div id="sol-panel-manual">
          <div class="form-group">
            <label class="form-group__label">One-time investment (€) <span class="text-xs text-muted">— build, setup, rollout</span></label>
            <input type="number" id="sol_oneTime" min="0" value="${draft.oneTime ?? 0}"/>
          </div>
          <div class="form-group">
            <label class="form-group__label">Recurring cost (€) <span class="text-xs text-muted">— per year</span></label>
            <input type="number" id="sol_annualCost" min="0" value="${draft.annualCost ?? 0}"/>
          </div>
          <div class="form-group">
            <label class="form-group__label">Recurring benefit (€) <span class="text-xs text-muted">— saving or income, per year</span></label>
            <input type="number" id="sol_annualBenefit" min="0" value="${draft.annualBenefit ?? 0}"/>
          </div>
          <div class="form-row">
            <div class="form-group"><label class="form-group__label">Horizon (years)</label><input type="number" id="sol_horizon" min="1" max="15" value="${draft.horizon ?? 5}"/></div>
            <div class="form-group">
              <label class="form-group__label">Benefit is</label>
              <select id="sol_kind">
                <option value="Saving" ${draft.kind !== 'Income' ? 'selected' : ''}>Saving</option>
                <option value="Income" ${draft.kind === 'Income' ? 'selected' : ''}>Income</option>
              </select>
            </div>
          </div>
        </div>

        <div id="sol-panel-wizard" style="display:none"></div>
      `;

      // ── Sourcing toggle: name field for 3rd party, dev estimator for in-house ──
      function applySourcing() {
        const inHouse = sourcing === 'In-house';
        body.querySelectorAll('#sol_sourcing button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.src === sourcing)));
        body.querySelector('#sol-name-field').style.display = inHouse ? 'none' : 'block';
        body.querySelector('#sol-dev-est').style.display = inHouse ? 'block' : 'none';
      }
      body.querySelectorAll('#sol_sourcing button').forEach(b => {
        b.addEventListener('click', () => { sourcing = b.dataset.src; applySourcing(); });
      });
      applySourcing();

      // ── In-house dev cost estimator ──
      const recomputeDev = () => {
        const total = BCCalc.devEstimate(body.querySelector('#dev_pm').value, body.querySelector('#dev_hrs').value, body.querySelector('#dev_rate').value);
        body.querySelector('#dev_total').textContent = formatCurrency(total);
        return total;
      };
      ['dev_pm', 'dev_hrs', 'dev_rate'].forEach(id => body.querySelector('#' + id).addEventListener('input', recomputeDev));
      body.querySelector('#dev_apply').addEventListener('click', () => {
        body.querySelector('#sol_oneTime').value = Math.round(recomputeDev());
        switchEntryTab('manual');
      });
      recomputeDev();

      // ── Entry mode: manual numbers vs. wizard ──
      function switchEntryTab(which) {
        const manual = which === 'manual';
        body.querySelector('#sol-tab-manual').setAttribute('aria-selected', String(manual));
        body.querySelector('#sol-tab-wizard').setAttribute('aria-selected', String(!manual));
        body.querySelector('#sol-panel-manual').style.display = manual ? 'block' : 'none';
        body.querySelector('#sol-panel-wizard').style.display = manual ? 'none' : 'block';
      }
      body.querySelector('#sol-tab-manual').addEventListener('click', () => switchEntryTab('manual'));
      body.querySelector('#sol-tab-wizard').addEventListener('click', () => switchEntryTab('wizard'));

      BCCalc.mountWizard(body.querySelector('#sol-panel-wizard'), (r) => {
        body.querySelector('#sol_oneTime').value = Math.round(r.oneTime);
        body.querySelector('#sol_annualCost').value = Math.round(r.annualCost);
        body.querySelector('#sol_annualBenefit').value = Math.round(r.annualBenefit);
        body.querySelector('#sol_kind').value = r.kind;
        switchEntryTab('manual');
      });
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `<button class="btn btn--secondary" id="modal-cancel">Cancel</button><button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add Solution'}</button>`;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const v = readSolutionForm(modalBodyEl, sourcing);
        Modal.close();
        onSave(v);
      });
    }
  });
}

/* ── KPIs Tab ── */

function renderKPIsTab(adapter) {
  const { item } = adapter;
  const kpis = item.kpis || [];
  return `
    <div class="card">
      <div class="card__header"><h3 class="card__title">KPIs</h3><span class="badge badge--neutral">Business Case → Target → Measurement</span></div>
      ${kpis.length ? `<div class="kpi-grid">${kpis.map((k, i) => renderKPICard(k, i)).join('')}</div>` : '<p class="text-sm text-muted mb-4">No KPIs defined yet. Every AI use case needs measurable outcomes connecting the business case to realized value.</p>'}
      <button class="btn btn--add mt-4" id="btn-add-kpi">${Icons.plus} Add KPI</button>
    </div>
  `;
}

function renderKPICard(k, i) {
  return `
    <div class="kpi-card">
      <div class="kpi-card__category" style="color:var(--primary)">${k.category || 'General'}</div>
      <div class="kpi-card__name">${k.name}</div>
      <div class="kpi-card__values">
        <div class="kpi-card__value-group"><span class="kpi-card__value-label">Baseline</span><span class="kpi-card__value-number">${k.baseline || '—'}</span></div>
        <div class="kpi-card__value-group"><span class="kpi-card__value-label">Target</span><span class="kpi-card__value-number">${k.target || '—'}</span></div>
      </div>
      <div class="kpi-card__measurement">${k.measurementMethod || 'No measurement method defined'}${k.frequency ? ' · ' + k.frequency : ''}</div>
      <div style="display:flex; gap:var(--space-2); margin-top:var(--space-3)">
        <button class="btn btn--ghost btn--sm btn-edit-kpi" data-idx="${i}">${Icons.edit} Edit</button>
        <button class="btn btn--ghost btn--sm btn-delete-kpi" data-idx="${i}">${Icons.trash} Remove</button>
      </div>
    </div>
  `;
}

function bindKPIsEvents(container, adapter, refresh) {
  const kpis = adapter.item.kpis || [];

  container.querySelector('#btn-add-kpi')?.addEventListener('click', () => {
    showKPIModal(null, (values) => { adapter.update({ kpis: [...kpis, values] }); refresh(); });
  });
  container.querySelectorAll('.btn-edit-kpi').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      showKPIModal(kpis[idx], (values) => {
        adapter.update({ kpis: kpis.map((k, i) => i === idx ? values : k) });
        refresh();
      });
    });
  });
  container.querySelectorAll('.btn-delete-kpi').forEach(btn => {
    btn.addEventListener('click', () => {
      const idx = parseInt(btn.dataset.idx, 10);
      adapter.update({ kpis: kpis.filter((_, i) => i !== idx) });
      refresh();
    });
  });
}

function showKPIModal(existing, onSave) {
  const isEdit = !!existing;
  Modal.open({
    title: isEdit ? 'Edit KPI' : 'Add KPI',
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'KPI Name', name: 'name', required: true, value: existing?.name || '', placeholder: 'e.g., Documentation effort per test case' }));
      body.appendChild(FormHelper.createGroup({ label: 'Category', name: 'category', type: 'select', options: KPI_CATEGORIES, value: existing?.category || KPI_CATEGORIES[0] }));
      body.appendChild(FormHelper.createGroup({ label: 'Baseline', name: 'baseline', value: existing?.baseline || '', placeholder: 'e.g., 45 min' }));
      body.appendChild(FormHelper.createGroup({ label: 'Target', name: 'target', value: existing?.target || '', placeholder: 'e.g., 30 min' }));
      body.appendChild(FormHelper.createGroup({ label: 'Measurement Method / Data Source', name: 'measurementMethod', value: existing?.measurementMethod || '', placeholder: 'e.g., Sampled time measurement' }));
      body.appendChild(FormHelper.createGroup({ label: 'Measurement Frequency', name: 'frequency', type: 'select', options: ['One-time', 'Weekly', 'Monthly', 'Quarterly', 'Continuous'], value: existing?.frequency || 'Monthly' }));
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `<button class="btn btn--secondary" id="modal-cancel">Cancel</button><button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add KPI'}</button>`;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const v = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!v.name) { Toast.warning('KPI name is required'); return; }
        Modal.close();
        onSave(v);
      });
    }
  });
}


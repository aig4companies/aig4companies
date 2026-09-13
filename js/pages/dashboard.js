/* ============================================================
   AI Guide for Companies — Dashboard Page
   ============================================================ */

function renderDashboard(params, container) {
  const metrics = Store.getDashboardMetrics();

  container.innerHTML = `
    <div class="disclaimer-banner disclaimer-banner--desktop-only">
      ${Icons.info}
      <span>Data stored only locally and not uploaded to any server. You can also get a local copy of the site on GitHub: <a href="https://github.com/aig4companies/aig4companies" target="_blank" rel="noopener">github.com/aig4companies/aig4companies</a></span>
    </div>
    <div class="disclaimer-banner disclaimer-banner--desktop-only">
      ${Icons.info}
      <span>No guarantees for correctness.</span>
    </div>
    <div class="disclaimer-banner disclaimer-banner--mobile-only">
      ${Icons.info}
      <span>Mobile view has limited functionality.</span>
    </div>

    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">AI Dashboard</h1>
      </div>
      <div class="page-header__actions">
        <button class="btn btn--secondary" id="btn-reset" title="Reset Data">${Icons.trash} Reset</button>
        <button class="btn btn--secondary" id="btn-export" title="Export Data">${Icons.download} Export</button>
        <button class="btn btn--secondary" id="btn-import" title="Import Data">${Icons.upload} Import</button>
      </div>
    </div>

    <!-- Status Cards -->
    <div class="dashboard-status" id="dashboard-status">
      ${renderStatusCards(metrics)}
    </div>

    <!-- Portfolio Summary -->
    <div class="dashboard-portfolio" id="dashboard-portfolio">
      ${renderPortfolioSummary(metrics)}
    </div>
  `;

  // Event listeners
  bindDashboardEvents(container);
}

function renderStatusCards(metrics) {
  return `
    <!-- Use Cases -->
    <div class="card">
      <div class="status-card__top">
        <div class="metric">
          <span class="metric__value">${metrics.useCases.total}</span>
          <span class="metric__label">AI Use Cases</span>
        </div>
        <div class="card__icon card__icon--primary">${Icons.useCases}</div>
      </div>
      <div class="status-card__metrics">
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">Product opportunities</span>
          <span class="status-card__metric-value">${metrics.useCases.product}</span>
        </div>
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">Internal savings</span>
          <span class="status-card__metric-value">${metrics.useCases.internal}</span>
        </div>
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">With business case</span>
          <span class="status-card__metric-value">${metrics.useCases.withBusinessCase}</span>
        </div>
      </div>
      <div class="progress">
        <div class="progress__fill" style="width: ${metrics.useCases.total > 0 ? (metrics.useCases.withBusinessCase / metrics.useCases.total * 100) : 0}%"></div>
      </div>
    </div>

    <!-- Governance -->
    <div class="card">
      <div class="status-card__top">
        <div class="metric">
          <span class="metric__value">${metrics.governance.total}</span>
          <span class="metric__label">AI Inventory</span>
        </div>
        <div class="card__icon card__icon--warning">${Icons.governance}</div>
      </div>
      <div class="status-card__metrics">
        <div class="status-card__metric-row">
          <span class="status-card__metric-label"><span class="status-dot ${GovernanceScale.dot('green')}"></span> Approved</span>
          <span class="status-card__metric-value">${metrics.governance.green}</span>
        </div>
        <div class="status-card__metric-row">
          <span class="status-card__metric-label"><span class="status-dot ${GovernanceScale.dot('yellow')}"></span> In progress</span>
          <span class="status-card__metric-value">${metrics.governance.yellow}</span>
        </div>
        <div class="status-card__metric-row">
          <span class="status-card__metric-label"><span class="status-dot ${GovernanceScale.dot('white')}"></span> Not assessed</span>
          <span class="status-card__metric-value">${metrics.governance.white}</span>
        </div>
      </div>
      <div class="progress ${metrics.governance.total > 0 && metrics.governance.green / metrics.governance.total > 0.5 ? 'progress--success' : 'progress--warning'}">
        <div class="progress__fill" style="width: ${metrics.governance.total > 0 ? (metrics.governance.green / metrics.governance.total * 100) : 0}%"></div>
      </div>
    </div>

    <!-- Data -->
    <div class="card">
      <div class="status-card__top">
        <div class="metric">
          <span class="metric__value">${metrics.data.total}</span>
          <span class="metric__label">Data Sources</span>
        </div>
        <div class="card__icon card__icon--accent">${Icons.data}</div>
      </div>
      <div class="status-card__metrics">
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">Ready</span>
          <span class="status-card__metric-value text-success">${metrics.data.ready}</span>
        </div>
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">Gaps</span>
          <span class="status-card__metric-value ${metrics.data.gaps > 0 ? 'text-warning' : ''}">${metrics.data.gaps}</span>
        </div>
      </div>
      <div class="progress ${metrics.data.total > 0 && metrics.data.ready / metrics.data.total > 0.7 ? 'progress--success' : 'progress--warning'}">
        <div class="progress__fill" style="width: ${metrics.data.total > 0 ? (metrics.data.ready / metrics.data.total * 100) : 0}%"></div>
      </div>
    </div>

    <!-- Competencies -->
    <div class="card">
      <div class="status-card__top">
        <div class="metric">
          <span class="metric__value">${metrics.competencies.total}</span>
          <span class="metric__label">Competency Items</span>
        </div>
        <div class="card__icon card__icon--success">${Icons.competencies}</div>
      </div>
      <div class="status-card__metrics">
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">Ready</span>
          <span class="status-card__metric-value text-success">${metrics.competencies.ready}</span>
        </div>
        <div class="status-card__metric-row">
          <span class="status-card__metric-label">Gaps</span>
          <span class="status-card__metric-value ${metrics.competencies.gaps > 0 ? 'text-warning' : ''}">${metrics.competencies.gaps}</span>
        </div>
      </div>
      <div class="progress ${metrics.competencies.total > 0 && metrics.competencies.ready / metrics.competencies.total > 0.7 ? 'progress--success' : 'progress--warning'}">
        <div class="progress__fill" style="width: ${metrics.competencies.total > 0 ? (metrics.competencies.ready / metrics.competencies.total * 100) : 0}%"></div>
      </div>
    </div>
  `;
}

function renderPortfolioSummary(metrics) {
  const opportunities = Store.getOpportunities();

  // Total product annual net benefit + one-time investment
  let totalProductNet = 0, totalProductOneTime = 0;
  opportunities.filter(o => o.kind === 'product').forEach(item => {
    const calc = BCCalc.computeItem(item);
    totalProductNet += calc.annualNet;
    totalProductOneTime += calc.oneTime;
  });

  // Total internal annual net benefit + one-time investment
  let totalInternalNet = 0, totalInternalOneTime = 0;
  opportunities.filter(o => o.kind === 'saving').forEach(item => {
    const calc = BCCalc.computeItem(item);
    totalInternalNet += calc.annualNet;
    totalInternalOneTime += calc.oneTime;
  });

  const totalOneTime = totalProductOneTime + totalInternalOneTime;

  return `
    <!-- Value Summary -->
    <div class="card portfolio-summary">
      <div class="card__header">
        <h3 class="card__title">Portfolio Value</h3>
        <span class="badge badge--primary">${Icons.trendingUp} Potential</span>
      </div>
      <div style="display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6); margin: var(--space-4) 0">
        <div class="metric">
          <span class="metric__label">Product annual net benefit</span>
          <span class="metric__value" style="color: var(--primary)">${formatCurrency(totalProductNet)}</span>
        </div>
        <div class="metric">
          <span class="metric__label">Internal annual net benefit</span>
          <span class="metric__value" style="color: var(--accent)">${formatCurrency(totalInternalNet)}</span>
        </div>
      </div>
      <div style="margin-top: var(--space-4); display: grid; grid-template-columns: 1fr 1fr; gap: var(--space-6)">
        <div class="metric">
          <span class="metric__label">Total one-time investment</span>
          <span class="metric__value">${totalOneTime > 0 ? formatCurrency(totalOneTime) : '—'}</span>
        </div>
        <div class="metric">
          <span class="metric__label">Total implementation effort</span>
          <span class="metric__value">${metrics.useCases.totalEffort > 0 ? metrics.useCases.totalEffort + ' person-months' : '—'}</span>
        </div>
      </div>
    </div>
  `;
}

function bindDashboardEvents(container) {
  // Reset
  container.querySelector('#btn-reset')?.addEventListener('click', () => {
    Modal.confirm({
      title: 'Reset all data?',
      message: 'This permanently deletes every use case, data source, competency item, and governance entry stored locally in this browser.',
      subMessage: 'This cannot be undone. Consider exporting a backup first.',
      confirmText: 'Reset',
      confirmClass: 'btn--danger',
      onConfirm: () => {
        Store.resetData();
        Toast.success('All data has been reset');
        renderDashboard({}, container);
      }
    });
  });

  // Export
  container.querySelector('#btn-export')?.addEventListener('click', () => {
    const data = Store.exportData();
    const blob = new Blob([data], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `ai-transformation-export-${new Date().toISOString().slice(0, 10)}.json`;
    a.click();
    URL.revokeObjectURL(url);
    Toast.success('Data exported successfully');
  });

  // Import
  container.querySelector('#btn-import')?.addEventListener('click', () => {
    const input = document.createElement('input');
    input.type = 'file';
    input.accept = '.json';
    input.addEventListener('change', (e) => {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = (ev) => {
        if (Store.importData(ev.target.result)) {
          Toast.success('Data imported successfully');
          renderDashboard({}, container);
        } else {
          Toast.error('Failed to import data — invalid format');
        }
      };
      reader.readAsText(file);
    });
    input.click();
  });
}


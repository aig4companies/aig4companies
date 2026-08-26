/* ============================================================
   AI Guide for Companies — Company Profile Page
   Industry + company size context used to power benchmarks
   ============================================================ */

const CompanySizeBands = [
  { value: 'small', label: 'Small', desc: '< 1,000 employees' },
  { value: 'medium', label: 'Medium', desc: '1,000 – 10,000 employees' },
  { value: 'large', label: 'Large', desc: '10,000 – 50,000 employees' },
  { value: 'enterprise', label: 'Enterprise', desc: '50,000+ employees' }
];

function renderCompanyProfile(params, container) {
  const profile = Store.getCompanyProfile();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Company Profile</h1>
        <p class="page-header__subtitle">Industry and company size context — used to power industry benchmarks across the platform</p>
      </div>
    </div>

    <div class="card mb-6">
      <div class="card__header"><h3 class="card__title">Organization</h3></div>
      <div class="form-row">
        <div id="cp-name-group"></div>
        <div id="cp-region-group"></div>
      </div>
    </div>

    <div class="card mb-6">
      <div class="card__header"><h3 class="card__title">Industry</h3></div>
      <p class="text-sm text-tertiary mb-4">Activates the industry-specific knowledge base used to propose activities, AI opportunities, and effort benchmarks.</p>
      <div class="industry-selector" id="cp-industry-selector">
        ${renderIndustryOptions(profile.industry)}
      </div>
    </div>

    <div class="card">
      <div class="card__header"><h3 class="card__title">Company Size</h3></div>
      <div class="industry-selector" id="cp-size-selector" style="margin-bottom: var(--space-6)">
        ${CompanySizeBands.map(b => `
          <div class="industry-selector__option ${profile.companySize === b.value ? 'selected' : ''}" data-size="${b.value}" style="min-width:150px">
            <span class="industry-selector__label" style="font-weight:var(--font-semibold)">${b.label}</span>
            <span class="text-xs text-muted">${b.desc}</span>
          </div>
        `).join('')}
      </div>
      <div class="form-row">
        <div id="cp-employees-group"></div>
        <div id="cp-revenue-group"></div>
      </div>
    </div>
  `;

  container.querySelector('#cp-name-group').replaceWith(FormHelper.createGroup({ label: 'Organization Name', name: 'name', value: profile.organizationName || '', placeholder: 'e.g., Acme Automotive GmbH' }));
  container.querySelector('#cp-region-group').replaceWith(FormHelper.createGroup({ label: 'Headquarters / Region', name: 'region', value: profile.region || '', placeholder: 'e.g., Germany / EMEA' }));
  container.querySelector('#cp-employees-group').replaceWith(FormHelper.createGroup({ label: 'Number of Employees', name: 'employees', type: 'number', min: 0, value: profile.employees ?? '', placeholder: 'e.g., 8500', help: 'Optional — refines the company size band' }));
  container.querySelector('#cp-revenue-group').replaceWith(FormHelper.createGroup({ label: 'Annual Revenue (€)', name: 'revenue', type: 'number', min: 0, value: profile.revenue ?? '', placeholder: 'e.g., 2500000000' }));

  bindCompanyProfileEvents(container);
}

function renderIndustryOptions(selected) {
  const industries = [
    { key: 'automotive', label: 'Automotive', icon: IndustryTemplates.automotive.icon },
    { key: 'pharma', label: 'Pharma', icon: IndustryTemplates.pharma.icon },
    { key: 'finance', label: 'Finance', icon: IndustryTemplates.finance.icon },
    { key: 'telecom', label: 'Telecom', icon: IndustryTemplates.telecom.icon },
    { key: 'insurance', label: 'Insurance', icon: IndustryTemplates.insurance.icon },
    { key: 'retail', label: 'Retail', icon: IndustryTemplates.retail.icon }
  ];

  return industries.map(ind => `
    <div class="industry-selector__option ${selected === ind.key ? 'selected' : ''}" data-industry="${ind.key}">
      <span class="industry-selector__icon">${ind.icon}</span>
      <span class="industry-selector__label">${ind.label}</span>
    </div>
  `).join('');
}

function bindCompanyProfileEvents(container) {
  container.querySelectorAll('#cp-industry-selector .industry-selector__option').forEach(opt => {
    opt.addEventListener('click', () => {
      Store.updateCompanyProfile({ industry: opt.dataset.industry });
      Toast.success(`Industry set to ${opt.querySelector('.industry-selector__label').textContent}`);
      renderCompanyProfile({}, container);
    });
  });

  container.querySelectorAll('#cp-size-selector .industry-selector__option').forEach(opt => {
    opt.addEventListener('click', () => {
      Store.updateCompanyProfile({ companySize: opt.dataset.size });
      renderCompanyProfile({}, container);
    });
  });

  ['name', 'region', 'employees', 'revenue'].forEach(field => {
    const input = container.querySelector(`#field-${field}`);
    if (!input) return;
    input.addEventListener('change', () => {
      const value = input.type === 'number' ? (input.value ? parseFloat(input.value) : null) : input.value;
      const key = field === 'name' ? 'organizationName' : field;
      Store.updateCompanyProfile({ [key]: value });
      Toast.success('Saved');
    });
  });
}

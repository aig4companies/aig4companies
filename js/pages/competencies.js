/* ============================================================
   AI Guide for Companies — Competencies Page
   Learning Material | Training | Champion Programs
   ============================================================ */

const CompetencyColumns = [
  {
    key: 'learningMaterials',
    title: 'Learning Material',
    desc: 'Self-serve resources for building AI literacy',
    icon: Icons.book,
    color: 'primary',
    addLabel: 'Add Material',
    typeOptions: ['AI Fundamentals', 'Prompting Guide', 'Responsible AI', 'Tooling Guide', 'Best Practices', 'Other']
  },
  {
    key: 'trainings',
    title: 'Training',
    desc: 'Structured training offerings for teams',
    icon: Icons.target,
    color: 'accent',
    addLabel: 'Add Training',
    statusOptions: ['planned', 'scheduled', 'ongoing', 'completed']
  },
  {
    key: 'championPrograms',
    title: 'Champion Programs',
    desc: 'AI multiplier networks embedded in the organization',
    icon: Icons.award,
    color: 'success',
    addLabel: 'Add Program'
  }
];

function renderCompetencies(params, container) {
  const competencies = Store.getCompetencies();

  container.innerHTML = `
    <div class="page-header">
      <div class="page-header__left">
        <h1 class="page-header__title">Competencies</h1>
        <p class="page-header__subtitle">Learning, training and champion networks that support AI adoption</p>
      </div>
    </div>
    <div class="three-col">
      ${CompetencyColumns.map(col => renderColumn(col, competencies[col.key])).join('')}
    </div>
  `;

  bindCompetenciesEvents(container);
}

const CompetencyIconStyles = {
  primary: 'background:hsla(210,88%,56%,0.15);color:var(--primary)',
  accent: 'background:hsla(174,72%,50%,0.15);color:var(--accent)',
  success: 'background:hsla(152,60%,48%,0.15);color:var(--success)'
};

function renderColumn(col, items) {
  return `
    <div class="competency-column">
      <div class="competency-column__header">
        <div style="display:flex;align-items:center;gap:var(--space-3)">
          <div class="competency-column__icon" style="${CompetencyIconStyles[col.color]}">${col.icon}</div>
          <div>
            <div class="card__title">${col.title}</div>
            <div class="card__subtitle">${items.length} item${items.length !== 1 ? 's' : ''}</div>
          </div>
        </div>
      </div>
      <p class="text-sm text-tertiary mb-4">${col.desc}</p>
      <button class="btn btn--add btn-add-item" data-col="${col.key}">${Icons.plus} ${col.addLabel}</button>
      <div class="mt-4">
        ${items.length ? items.map(item => renderItemCard(col, item)).join('') : `
          <div class="empty-state" style="padding: var(--space-8) var(--space-4)">
            <p class="empty-state__text">No items yet</p>
          </div>
        `}
      </div>
    </div>
  `;
}

function renderItemCard(col, item) {
  if (col.key === 'learningMaterials') {
    return `
      <div class="competency-card" data-item="${item.id}" data-col="${col.key}">
        <div class="competency-card__title">${item.name}</div>
        <div class="competency-card__desc">${item.description || ''}</div>
        <div class="competency-card__meta">
          <span class="tag">${item.type || 'General'}</span>
          <span class="tree-item__actions" style="opacity:1">
            ${item.url ? `<a class="btn btn--icon btn--sm" href="${item.url}" target="_blank" rel="noopener" title="Open link">${Icons.externalLink}</a>` : ''}
            <button class="btn btn--icon btn--sm btn-edit-item" title="Edit">${Icons.edit}</button>
            <button class="btn btn--icon btn--sm btn-delete-item" title="Delete">${Icons.trash}</button>
          </span>
        </div>
      </div>
    `;
  }
  if (col.key === 'trainings') {
    return `
      <div class="competency-card" data-item="${item.id}" data-col="${col.key}">
        <div class="competency-card__title">${item.name}</div>
        <div class="competency-card__desc">${item.description || ''}</div>
        <div class="competency-card__meta">
          <span style="display:flex;gap:var(--space-2)">
            ${item.audience ? `<span class="tag">${item.audience}</span>` : ''}
            ${item.duration ? `<span class="tag">${item.duration}</span>` : ''}
            <span class="badge badge--neutral">${item.status || 'planned'}</span>
          </span>
          <span class="tree-item__actions" style="opacity:1">
            <button class="btn btn--icon btn--sm btn-edit-item" title="Edit">${Icons.edit}</button>
            <button class="btn btn--icon btn--sm btn-delete-item" title="Delete">${Icons.trash}</button>
          </span>
        </div>
      </div>
    `;
  }
  // championPrograms
  return `
    <div class="competency-card" data-item="${item.id}" data-col="${col.key}">
      <div class="competency-card__title">${item.name}</div>
      <div class="competency-card__desc">${item.description || ''}</div>
      <div class="competency-card__meta">
        <span style="display:flex;gap:var(--space-2);align-items:center">
          ${item.scope ? `<span class="tag">${item.scope}</span>` : ''}
          ${item.participants ? `<span class="text-xs text-muted">${item.participants} participants</span>` : ''}
        </span>
        <span class="tree-item__actions" style="opacity:1">
          <button class="btn btn--icon btn--sm btn-edit-item" title="Edit">${Icons.edit}</button>
          <button class="btn btn--icon btn--sm btn-delete-item" title="Delete">${Icons.trash}</button>
        </span>
      </div>
    </div>
  `;
}

function bindCompetenciesEvents(container) {
  container.querySelectorAll('.btn-add-item').forEach(btn => {
    btn.addEventListener('click', () => {
      showItemModal(btn.dataset.col, null, () => renderCompetencies({}, container));
    });
  });

  container.querySelectorAll('.competency-card').forEach(card => {
    const colKey = card.dataset.col;
    const itemId = card.dataset.item;
    card.querySelector('.btn-edit-item')?.addEventListener('click', () => {
      const item = Store.getCompetencies()[colKey].find(i => i.id === itemId);
      showItemModal(colKey, item, () => renderCompetencies({}, container));
    });
    card.querySelector('.btn-delete-item')?.addEventListener('click', () => {
      Modal.confirm({
        title: 'Delete Item',
        message: 'Are you sure you want to delete this item?',
        onConfirm: () => {
          deleteCompetencyItem(colKey, itemId);
          Toast.success('Item deleted');
          renderCompetencies({}, container);
        }
      });
    });
  });
}

function deleteCompetencyItem(colKey, id) {
  if (colKey === 'learningMaterials') Store.deleteLearningMaterial(id);
  else if (colKey === 'trainings') Store.deleteTraining(id);
  else Store.deleteChampionProgram(id);
}

function showItemModal(colKey, existing, onDone) {
  const col = CompetencyColumns.find(c => c.key === colKey);
  const isEdit = !!existing;

  Modal.open({
    title: `${isEdit ? 'Edit' : 'Add'} ${col.title === 'Champion Programs' ? 'Champion Program' : col.title.replace(/s$/, '')}`,
    content: (body) => {
      body.appendChild(FormHelper.createGroup({ label: 'Name', name: 'name', required: true, value: existing?.name || '' }));
      body.appendChild(FormHelper.createGroup({ label: 'Description', name: 'description', type: 'textarea', value: existing?.description || '' }));

      if (colKey === 'learningMaterials') {
        body.appendChild(FormHelper.createGroup({ label: 'Type', name: 'type', type: 'select', options: col.typeOptions, value: existing?.type || col.typeOptions[0] }));
        body.appendChild(FormHelper.createGroup({ label: 'URL / Location', name: 'url', value: existing?.url || '', placeholder: 'https://... or internal link' }));
      } else if (colKey === 'trainings') {
        body.appendChild(FormHelper.createGroup({ label: 'Target Audience', name: 'audience', value: existing?.audience || '', placeholder: 'e.g., Engineers, Managers' }));
        body.appendChild(FormHelper.createGroup({ label: 'Duration', name: 'duration', value: existing?.duration || '', placeholder: 'e.g., 2 hours, 1 day' }));
        body.appendChild(FormHelper.createGroup({ label: 'Status', name: 'status', type: 'select', options: col.statusOptions, value: existing?.status || 'planned' }));
      } else {
        body.appendChild(FormHelper.createGroup({ label: 'Scope', name: 'scope', value: existing?.scope || '', placeholder: 'e.g., Engineering-wide, SW-focused' }));
        body.appendChild(FormHelper.createGroup({ label: 'Participants', name: 'participants', type: 'number', min: 0, value: existing?.participants || '' }));
      }
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="modal-cancel">Cancel</button>
        <button class="btn btn--primary" id="modal-save">${isEdit ? Icons.check : Icons.plus} ${isEdit ? 'Save Changes' : 'Add'}</button>
      `;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
      footerEl.querySelector('#modal-save').addEventListener('click', () => {
        const values = FormHelper.getValues(document.querySelector('.modal__body'));
        if (!values.name) { Toast.warning('Name is required'); return; }

        if (isEdit) {
          if (colKey === 'learningMaterials') Store.updateLearningMaterial(existing.id, values);
          else if (colKey === 'trainings') Store.updateTraining(existing.id, values);
          else Store.updateChampionProgram(existing.id, values);
          Toast.success('Saved');
        } else {
          if (colKey === 'learningMaterials') Store.addLearningMaterial(values);
          else if (colKey === 'trainings') Store.addTraining(values);
          else Store.addChampionProgram(values);
          Toast.success(`"${values.name}" added`);
        }
        Modal.close();
        if (onDone) onDone();
      });
    }
  });
}

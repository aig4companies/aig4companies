/* ============================================================
   AI Guide for Companies — UI Component Utilities
   Modal, Toast, Form helpers
   ============================================================ */

// ── Modal System ──
const Modal = (() => {
  let currentOverlay = null;

  function open({ title, content, size = '', footer, onClose }) {
    close(); // Close any existing

    const overlay = document.createElement('div');
    overlay.className = 'modal-overlay';
    overlay.addEventListener('click', (e) => {
      if (e.target === overlay) close();
    });

    const sizeClass = size ? `modal--${size}` : '';
    overlay.innerHTML = `
      <div class="modal ${sizeClass}">
        <div class="modal__header">
          <h3 class="modal__title">${title}</h3>
          <button class="modal__close" id="modal-close-btn">${Icons.close}</button>
        </div>
        <div class="modal__body" id="modal-body"></div>
        ${footer !== false ? '<div class="modal__footer" id="modal-footer"></div>' : ''}
      </div>
    `;

    document.body.appendChild(overlay);
    currentOverlay = overlay;

    overlay.querySelector('#modal-close-btn').addEventListener('click', close);

    const body = overlay.querySelector('#modal-body');
    if (typeof content === 'string') {
      body.innerHTML = content;
    } else if (content instanceof HTMLElement) {
      body.appendChild(content);
    } else if (typeof content === 'function') {
      content(body);
    }

    const footerEl = overlay.querySelector('#modal-footer');
    if (footerEl && footer && typeof footer === 'function') {
      footer(footerEl);
    }

    // Focus trap
    document.addEventListener('keydown', handleEscape);

    return {
      close,
      getBody: () => overlay.querySelector('#modal-body'),
      getFooter: () => overlay.querySelector('#modal-footer')
    };
  }

  function close() {
    if (currentOverlay) {
      currentOverlay.remove();
      currentOverlay = null;
      document.removeEventListener('keydown', handleEscape);
    }
  }

  function handleEscape(e) {
    if (e.key === 'Escape') close();
  }

  function confirm({ title, message, subMessage, confirmText = 'Delete', confirmClass = 'btn--danger', onConfirm }) {
    open({
      title: title || 'Confirm',
      content: `
        <div class="confirm-dialog">
          <div class="confirm-dialog__icon">${Icons.alertTriangle}</div>
          <p class="confirm-dialog__text">${message}</p>
          ${subMessage ? `<p class="confirm-dialog__subtext">${subMessage}</p>` : ''}
        </div>
      `,
      footer: (footerEl) => {
        footerEl.innerHTML = `
          <button class="btn btn--secondary" id="confirm-cancel">Cancel</button>
          <button class="btn ${confirmClass}" id="confirm-ok">${confirmText}</button>
        `;
        footerEl.querySelector('#confirm-cancel').addEventListener('click', close);
        footerEl.querySelector('#confirm-ok').addEventListener('click', () => {
          close();
          if (onConfirm) onConfirm();
        });
      }
    });
  }

  return { open, close, confirm };
})();

// ── Tips & Tricks modal (shared trigger for the page-header tips icon) ──
// Pages with real tip content wire their own button to something else
// (e.g. Governance's EU AI Act Guide); this generic version is for pages
// that don't have page-specific tip content yet.
function openTipsModal(pageTitle) {
  Modal.open({
    title: `${pageTitle} — Tips & Tricks`,
    content: (body) => {
      body.innerHTML = `
        <div style="text-align:center; padding: var(--space-6) 0;">
          <img src="images/tipps.png" class="tips-icon tips-icon--lg" alt="Practical tips" style="margin: 0 auto var(--space-4);"/>
          <p class="text-sm text-muted">No tips yet.</p>
        </div>
      `;
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `<button class="btn btn--secondary" id="modal-cancel">Close</button>`;
      footerEl.querySelector('#modal-cancel').addEventListener('click', Modal.close);
    }
  });
}

// ── Toast System ──
const Toast = (() => {
  let container = null;

  function ensureContainer() {
    if (!container) {
      container = document.createElement('div');
      container.className = 'toast-container';
      document.body.appendChild(container);
    }
  }

  function show(message, type = 'info', duration = 3000) {
    ensureContainer();

    const iconMap = {
      success: Icons.check,
      warning: Icons.alertTriangle,
      error: Icons.close,
      info: Icons.info
    };

    const toast = document.createElement('div');
    toast.className = `toast toast--${type}`;
    toast.innerHTML = `
      <span class="toast__icon">${iconMap[type] || iconMap.info}</span>
      <span class="toast__message">${message}</span>
      <button class="toast__close">${Icons.close}</button>
    `;

    toast.querySelector('.toast__close').addEventListener('click', () => {
      toast.style.animation = 'fadeIn 200ms ease-out reverse';
      setTimeout(() => toast.remove(), 200);
    });

    container.appendChild(toast);

    if (duration > 0) {
      setTimeout(() => {
        if (toast.parentNode) {
          toast.style.animation = 'fadeIn 200ms ease-out reverse';
          setTimeout(() => toast.remove(), 200);
        }
      }, duration);
    }
  }

  return {
    success: (msg, dur) => show(msg, 'success', dur),
    warning: (msg, dur) => show(msg, 'warning', dur),
    error: (msg, dur) => show(msg, 'error', dur),
    info: (msg, dur) => show(msg, 'info', dur)
  };
})();

// ── Form Helpers ──
const FormHelper = {
  createGroup({ label, required, type = 'text', name, value = '', placeholder = '', help = '', options = [], min, max, step }) {
    const div = document.createElement('div');
    div.className = 'form-group';

    const reqClass = required ? 'form-group__label--required' : '';

    let inputHtml;
    if (type === 'select') {
      const optionsHtml = options.map(o => {
        const optVal = typeof o === 'string' ? o : o.value;
        const optLabel = typeof o === 'string' ? o : o.label;
        const selected = optVal === value ? 'selected' : '';
        return `<option value="${optVal}" ${selected}>${optLabel}</option>`;
      }).join('');
      inputHtml = `<select name="${name}" id="field-${name}">${optionsHtml}</select>`;
    } else if (type === 'textarea') {
      inputHtml = `<textarea name="${name}" id="field-${name}" placeholder="${placeholder}">${value}</textarea>`;
    } else {
      const minAttr = min !== undefined ? `min="${min}"` : '';
      const maxAttr = max !== undefined ? `max="${max}"` : '';
      const stepAttr = step !== undefined ? `step="${step}"` : '';
      inputHtml = `<input type="${type}" name="${name}" id="field-${name}" value="${value}" placeholder="${placeholder}" ${minAttr} ${maxAttr} ${stepAttr}/>`;
    }

    div.innerHTML = `
      <label class="form-group__label ${reqClass}" for="field-${name}">${label}</label>
      ${inputHtml}
      ${help ? `<p class="form-group__help">${help}</p>` : ''}
    `;

    return div;
  },

  getValues(container) {
    const values = {};
    container.querySelectorAll('input, select, textarea').forEach(el => {
      if (el.name) {
        if (el.type === 'number') {
          values[el.name] = el.value ? parseFloat(el.value) : null;
        } else if (el.type === 'checkbox') {
          values[el.name] = el.checked;
        } else {
          values[el.name] = el.value;
        }
      }
    });
    return values;
  }
};

// ── Utility: Format Numbers ──
function formatNumber(num, decimals = 0) {
  if (num === null || num === undefined || isNaN(num)) return '—';
  if (Math.abs(num) >= 1e6) return (num / 1e6).toFixed(1) + 'M';
  if (Math.abs(num) >= 1e3) return (num / 1e3).toFixed(1) + 'k';
  return num.toFixed(decimals);
}

function formatCurrency(num, currency = '€') {
  if (num === null || num === undefined || isNaN(num)) return '—';
  if (Math.abs(num) >= 1e6) return currency + (num / 1e6).toFixed(1) + 'M';
  if (Math.abs(num) >= 1e3) return currency + (num / 1e3).toFixed(1) + 'k';
  return currency + num.toFixed(0);
}

function formatPercent(num) {
  if (num === null || num === undefined || isNaN(num)) return '—';
  return num.toFixed(1) + '%';
}

// ── Utility: Status Labels ──
const StatusLabels = {
  'identified': { label: 'Identified', class: 'badge--neutral' },
  'governance-ready': { label: 'Governance Ready', class: 'badge--accent' },
  'data-ready': { label: 'Data Ready', class: 'badge--primary' },
  'competencies-ready': { label: 'Competencies Ready', class: 'badge--info' },
  'piloting': { label: 'Piloting', class: 'badge--warning' },
  'scaling': { label: 'Scaling', class: 'badge--danger' },
  'live': { label: 'Live', class: 'badge--success' }
};

const StageOrder = {
  'identified': 0, 'governance-ready': 1, 'data-ready': 2, 'competencies-ready': 3,
  'piloting': 4, 'scaling': 5, 'live': 6
};

const GovernanceLabels = {
  'white': { label: 'Not Assessed', dotClass: 'status-dot--white' },
  'yellow': { label: 'In Progress', dotClass: 'status-dot--yellow' },
  'green': { label: 'Approved', dotClass: 'status-dot--green' }
};

// ── Simple Donut Chart ──
function createGauge(value, max, size = 80, strokeWidth = 8, color = 'var(--primary)') {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const percent = max > 0 ? Math.min(value / max, 1) : 0;
  const offset = circumference * (1 - percent);

  return `
    <div class="gauge" style="width:${size}px;height:${size}px">
      <svg class="gauge__svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}">
        <circle class="gauge__track" cx="${size/2}" cy="${size/2}" r="${radius}" stroke-width="${strokeWidth}"/>
        <circle class="gauge__fill" cx="${size/2}" cy="${size/2}" r="${radius}" stroke-width="${strokeWidth}" stroke="${color}"
          stroke-dasharray="${circumference}" stroke-dashoffset="${offset}"/>
      </svg>
      <div class="gauge__center">
        <span class="text-sm font-bold">${Math.round(percent * 100)}%</span>
      </div>
    </div>
  `;
}

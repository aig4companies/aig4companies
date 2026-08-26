/* ============================================================
   AI Guide for Companies — EU AI Act Wizard & Result View
   UI layer over js/data/eu-ai-act.js, built on the app's Modal
   component. Adapted from eu_act/index.html's wizard/result UI.
   ============================================================ */

function euaiOptCard(inputType, inputAttrs, title, desc, cite, checked) {
  return `
    <label class="eu-act-opt ${checked ? 'eu-act-opt--checked' : ''}">
      <input type="${inputType}" ${inputAttrs} ${checked ? 'checked' : ''}>
      <span class="eu-act-opt__text">
        <span class="eu-act-opt__title">${title}</span>
        ${desc ? `<span class="eu-act-opt__desc">${desc}</span>` : ''}
        ${cite ? `<span class="eu-act-opt__cite">${cite}</span>` : ''}
      </span>
    </label>
  `;
}

function euaiCheckItem(group, item, checked) {
  return euaiOptCard('checkbox', `data-group="${group}" value="${item.id}"`, item.title, item.desc, item.cite, checked);
}

function euaiCheckRow(flag, title, desc, checked) {
  return euaiOptCard('checkbox', `data-flag="${flag}"`, title, desc, '', checked);
}

function euaiRadioRow(name, value, title, desc, current) {
  return euaiOptCard('radio', `name="${name}" value="${value}"`, title, desc, '', current === value);
}

function euaiIntro(text) {
  return `<p class="text-sm text-secondary mb-4">${text}</p>`;
}

function renderEUAIStepBody(step, answers) {
  const a = answers;
  if (step.key === 'role') {
    return `
      <div class="mb-4">
        <h4 class="mb-2">What is your role for this system?</h4>
        <p class="text-sm text-tertiary mb-3">Obligations differ for providers (who develop/place on the market) and deployers (who use it under their authority).</p>
        ${euaiRadioRow('role', 'provider', 'Provider', 'We develop it or place it on the market under our name/trademark.', a.role)}
        ${euaiRadioRow('role', 'deployer', 'Deployer', 'We use a system developed by someone else, under our authority.', a.role)}
        ${euaiRadioRow('role', 'both', 'Both', 'We build and use it ourselves.', a.role)}
      </div>
      <div class="mb-4">
        <h4 class="mb-2">Do you develop or provide a general-purpose AI (GPAI) model yourself?</h4>
        <p class="text-sm text-tertiary mb-3">Tick this only if you train, develop, or substantially modify / re-brand a general-purpose model. Building on a third-party model such as GPT-5, Claude or Gemini via an API does <strong>not</strong> make you a GPAI provider — use the next question instead.</p>
        ${euaiCheckRow('gpai', 'Yes — we develop / train (or substantially modify) our own general-purpose model', '', a.gpai)}
        <div id="eu-act-gpai-systemic-wrap" style="margin-left:6px;padding-left:14px;border-left:2px solid var(--glass-border);${a.gpai ? '' : 'display:none'}">
          ${euaiCheckRow('gpaiSystemic', 'It has systemic-risk scale', 'Trained with very high compute (indicatively >10²⁵ FLOP) or designated by the Commission.', a.gpaiSystemic)}
        </div>
      </div>
      <div>
        <h4 class="mb-2">Is your system built on top of a third-party GPAI model?</h4>
        <p class="text-sm text-tertiary mb-3">e.g. it calls GPT-5, Claude, Gemini or a similar model via an API or hosted service, without you training the model yourself.</p>
        ${euaiCheckRow('usesThirdPartyGpai', 'Yes — we integrate a third-party GPAI model', '', a.usesThirdPartyGpai)}
      </div>
    `;
  }
  if (step.key === 'prohibited') {
    return euaiIntro('Does the use case involve any of the following prohibited practices? Tick all that apply — leave all unticked if none do.') +
      EUAI_PROHIBITED.map(p => euaiCheckItem('prohibited', p, (a.prohibited || []).includes(p.id))).join('');
  }
  if (step.key === 'annexI') {
    return euaiIntro('Product-safety route to high-risk.') + `
      <h4 class="mb-2">Is the AI a safety component of — or itself — a product covered by EU harmonisation law that requires third-party conformity assessment?</h4>
      <p class="text-sm text-tertiary mb-3">Examples: machinery, toys, lifts, medical devices, in-vitro diagnostics, vehicles, aviation, marine equipment, pressure equipment, radio equipment.</p>
      ${euaiCheckRow('annexI', 'Yes — it falls under Annex I product legislation', '', a.annexI)}
    `;
  }
  if (step.key === 'annexIII') {
    return euaiIntro("Does the system's intended purpose fall into any of these Annex III areas? Tick all that apply.") +
      EUAI_ANNEX_III.map(h => euaiCheckItem('annexIII', h, (a.annexIII || []).includes(h.id))).join('');
  }
  if (step.key === 'exemptions') {
    const chosen = (a.annexIII || []).filter(Boolean);
    if (!chosen.length) {
      return euaiIntro("You didn't select any Annex III area, so the high-risk exemptions don't apply. Continue to the next step.");
    }
    return euaiIntro('Even inside an Annex III area, a system is NOT high-risk if it does not pose a significant risk of harm because it only does one of the following. Tick any that genuinely apply — or leave blank.') +
      EUAI_EXEMPTIONS.map(e => euaiCheckItem('exemptions', e, (a.exemptions || []).includes(e.id))).join('') +
      `<div style="margin-top:14px">${euaiCheckRow('profiling', 'The system performs profiling of natural persons', 'If ticked, no exemption can apply — it stays high-risk (Art. 6(3)).', a.profiling)}</div>`;
  }
  if (step.key === 'transparency') {
    return euaiIntro('These transparency duties (Art. 50) can apply on top of any risk tier. Tick all that apply.') +
      EUAI_TRANSPARENCY.map(t => euaiCheckItem('transparency', t, (a.transparency || []).includes(t.id))).join('');
  }
  return '';
}

function wireEUAIStepBody(bodyEl, answers, onChange) {
  bodyEl.querySelectorAll('input[type=checkbox][data-group]').forEach(cb => {
    cb.addEventListener('change', () => {
      const g = cb.dataset.group;
      answers[g] = answers[g] || [];
      if (cb.checked) { if (!answers[g].includes(cb.value)) answers[g].push(cb.value); }
      else { answers[g] = answers[g].filter(v => v !== cb.value); }
      cb.closest('.eu-act-opt').classList.toggle('eu-act-opt--checked', cb.checked);
    });
  });
  bodyEl.querySelectorAll('input[type=checkbox][data-flag]').forEach(cb => {
    cb.addEventListener('change', () => {
      answers[cb.dataset.flag] = cb.checked;
      cb.closest('.eu-act-opt').classList.toggle('eu-act-opt--checked', cb.checked);
      if (cb.dataset.flag === 'gpai') {
        const wrap = bodyEl.querySelector('#eu-act-gpai-systemic-wrap');
        if (wrap) wrap.style.display = cb.checked ? '' : 'none';
        if (!cb.checked) answers.gpaiSystemic = false;
      }
      if (onChange) onChange();
    });
  });
  bodyEl.querySelectorAll('input[type=radio]').forEach(rb => {
    rb.addEventListener('change', () => {
      answers[rb.name] = rb.value;
      bodyEl.querySelectorAll(`input[name=${rb.name}]`).forEach(o => o.closest('.eu-act-opt').classList.toggle('eu-act-opt--checked', o.checked));
    });
  });
}

function openEUAIActWizard(existingAssessment, onComplete) {
  const answers = existingAssessment ? JSON.parse(JSON.stringify(existingAssessment.answers)) : { role: 'deployer' };
  let stepIndex = 0;

  const modal = Modal.open({
    title: existingAssessment ? 'Re-assess (EU AI Act)' : 'EU AI Act Assessment',
    content: () => {},
    footer: () => {}
  });

  function renderStep() {
    const step = EUAI_STEPS[stepIndex];
    const body = modal.getBody();
    const progress = `<div class="eu-act-steps">${EUAI_STEPS.map((_, i) =>
      `<div class="eu-act-steps__seg ${i < stepIndex ? 'eu-act-steps__seg--done' : ''} ${i === stepIndex ? 'eu-act-steps__seg--active' : ''}"></div>`).join('')}</div>`;
    body.innerHTML = progress + `<div class="text-xs text-tertiary mb-4">${step.label}</div>` + renderEUAIStepBody(step, answers);
    wireEUAIStepBody(body, answers);

    const footer = modal.getFooter();
    footer.innerHTML = `
      <button class="btn btn--secondary" id="eu-act-back" ${stepIndex === 0 ? 'disabled' : ''}>Back</button>
      <div style="flex:1"></div>
      <span class="text-xs text-tertiary">Step ${stepIndex + 1} of ${EUAI_STEPS.length}</span>
      <button class="btn btn--primary" id="eu-act-next">${stepIndex === EUAI_STEPS.length - 1 ? 'See result' : 'Next'}</button>
    `;
    footer.querySelector('#eu-act-back').addEventListener('click', () => { if (stepIndex > 0) { stepIndex--; renderStep(); } });
    footer.querySelector('#eu-act-next').addEventListener('click', () => {
      if (stepIndex < EUAI_STEPS.length - 1) { stepIndex++; renderStep(); }
      else finish();
    });
  }

  function finish() {
    const result = classifyEUAI(answers);
    const assessment = { answers, result, updated: new Date().toISOString().slice(0, 10) };
    modal.close();
    if (onComplete) onComplete(assessment);
  }

  renderStep();
}

function renderEUAIActResultBody(assessment) {
  const r = assessment.result;
  const m = EUAI_TIER_META[r.tier];
  let html = `<div class="eu-act-result-hero eu-act-result-hero--${m.cls}">
    <span class="badge ${m.badge}">${m.label}</span>
    <h3 class="mt-2 mb-1">${m.label}</h3>
    <p class="text-sm">${m.blurb}</p>
  </div>`;

  const reasons = r.why.filter(w => w.tier !== 'note');
  const notes = r.why.filter(w => w.tier === 'note');
  if (reasons.length) {
    html += `<div class="mb-4"><h4 class="mb-2">Why this classification</h4>` +
      reasons.map(w => `<div class="eu-act-why eu-act-why--${w.tier}"><div class="eu-act-why__title">${w.title}</div><div class="eu-act-why__cite">${w.cite}</div></div>`).join('') +
      `</div>`;
  }
  if (notes.length) {
    html += `<div class="mb-4"><h4 class="mb-2">Notes</h4>` +
      notes.map(w => `<div class="eu-act-why"><div class="eu-act-why__title">${w.title}</div><div class="eu-act-why__cite">${w.cite}</div></div>`).join('') +
      `</div>`;
  }
  if (r.tier === 'minimal' && !reasons.length) {
    html += `<div class="mb-4"><div class="eu-act-why eu-act-why--minimal">No prohibited practice, high-risk area, or transparency trigger was selected.</div></div>`;
  }

  const role = assessment.answers.role;
  const obList = (title, items) => `<div class="mb-4"><h4 class="mb-2">${title}</h4><ul class="eu-act-obligations">${items.map(i => `<li>${i}</li>`).join('')}</ul></div>`;
  if (r.obligations.provider.length && (role === 'provider' || role === 'both')) html += obList('Your obligations as provider (high-risk)', r.obligations.provider);
  if (r.obligations.deployer.length && (role === 'deployer' || role === 'both')) html += obList('Your obligations as deployer (high-risk)', r.obligations.deployer);
  if (r.obligations.provider.length && role === 'deployer') html += obList('Note — provider obligations also apply (high-risk)', r.obligations.provider);
  if (r.obligations.transparency.length) html += obList('Transparency obligations (Art. 50)', r.obligations.transparency);
  if (r.obligations.gpai.length) html += obList('GPAI model obligations', r.obligations.gpai);

  html += `<p class="text-xs text-muted">Assessment date: ${assessment.updated || ''}. This is an indicative result — not legal advice. Verify against the official regulation text and seek legal advice for binding conclusions.</p>`;
  return html;
}

function openEUAIActResult(assessment, onReassess) {
  const modal = Modal.open({
    title: 'Assessment result',
    content: (body) => { body.innerHTML = renderEUAIActResultBody(assessment); },
    footer: (footerEl) => {
      footerEl.innerHTML = `
        <button class="btn btn--secondary" id="eu-act-reassess">Re-assess</button>
        <div style="flex:1"></div>
        <button class="btn btn--primary" id="eu-act-result-done">Done</button>
      `;
      footerEl.querySelector('#eu-act-result-done').addEventListener('click', Modal.close);
      footerEl.querySelector('#eu-act-reassess').addEventListener('click', () => {
        Modal.close();
        if (onReassess) onReassess();
      });
    }
  });
}

/* ============================================================
   Timeline & FAQ reference modal
   ============================================================ */
function openEUAIActInfoModal() {
  Modal.open({
    title: 'EU AI Act — key dates & FAQ',
    content: (body) => {
      body.innerHTML = `
        <h4 class="mb-3">Compliance timeline</h4>
        <div class="eu-act-timeline">
          <div class="eu-act-timeline__item eu-act-timeline__item--past">
            <div class="eu-act-timeline__date">1 Aug 2024 <span class="badge badge--success">Done</span></div>
            <div class="eu-act-timeline__body">The AI Act <strong>entered into force</strong>. The dates below stagger when each part actually starts to apply.</div>
          </div>
          <div class="eu-act-timeline__item eu-act-timeline__item--past">
            <div class="eu-act-timeline__date">2 Feb 2025 <span class="badge badge--success">In effect</span></div>
            <div class="eu-act-timeline__body"><strong>Prohibited practices (Art. 5) are banned</strong> — they must be switched off. <strong>AI-literacy duty (Art. 4)</strong> begins: staff who use or oversee AI must be adequately trained.</div>
          </div>
          <div class="eu-act-timeline__item eu-act-timeline__item--past">
            <div class="eu-act-timeline__date">2 Aug 2025 <span class="badge badge--success">In effect</span></div>
            <div class="eu-act-timeline__body"><strong>GPAI model</strong> obligations, the <strong>governance bodies</strong> and <strong>penalties</strong> apply. New general-purpose models placed on the market from now must comply.</div>
          </div>
          <div class="eu-act-timeline__item eu-act-timeline__item--next">
            <div class="eu-act-timeline__date">2 Aug 2026 <span class="badge badge--warning">Next big deadline</span></div>
            <div class="eu-act-timeline__body"><strong>Main application date.</strong> High-risk systems in <strong>Annex III</strong> (HR, credit, education, essential services, etc.) and the <strong>Art. 50 transparency duties</strong> (chatbots, deepfakes) apply.</div>
          </div>
          <div class="eu-act-timeline__item">
            <div class="eu-act-timeline__date">2 Aug 2027 <span class="badge badge--primary">Later</span></div>
            <div class="eu-act-timeline__body">High-risk AI <strong>embedded in regulated products</strong> (Annex I). GPAI models already on the market before Aug 2025 must be fully compliant by now.</div>
          </div>
        </div>
        <p class="text-xs text-muted mb-4">Some large-scale public-sector / legacy IT systems have until 2030. High-risk systems already in use before Aug 2026 generally only need to comply if significantly changed afterwards.</p>

        <h4 class="mb-3">Frequently asked</h4>
        <div class="mb-4">
          <p class="text-sm mb-1"><strong>By when do we have to do what?</strong></p>
          <p class="text-sm text-tertiary mb-2">It depends on your risk tier — not one single deadline. Right now: stop any prohibited practice, and ensure AI literacy for staff. If you provide a GPAI model: since Aug 2025. If you build/use a high-risk (Annex III) system: by 2 Aug 2026. If AI is a safety part of a regulated product (Annex I): by 2 Aug 2027. Limited-risk (chatbots, deepfakes): transparency disclosure from Aug 2026. Minimal-risk: no mandatory deadline.</p>
        </div>
        <div class="mb-4">
          <p class="text-sm mb-1"><strong>Do we have to report every little prototype when an EU audit comes?</strong></p>
          <p class="text-sm text-tertiary mb-2">No. The Act regulates AI that is placed on the market, put into service, or used — not internal experiments. AI developed and used solely for scientific R&amp;D is out of scope (Art. 2(8)). Only high-risk (Annex III) systems must be registered before going live (Art. 49). An auditor looks at your deployed high-risk systems and any GPAI models you provide — not your sandbox tests.</p>
        </div>
        <div>
          <p class="text-sm mb-1"><strong>Is every MS365 / Copilot agent a prototype that needs to be reported?</strong></p>
          <p class="text-sm text-tertiary">No. Classify it by what it does — most are minimal or limited risk, which need no registration. It becomes high-risk (and registrable) only if you point it at an Annex III task — e.g. screening job applicants, credit scoring, evaluating employees. Still applies regardless of tier: AI literacy (Art. 4), and — if high-risk — deployer duties like human oversight and keeping logs.</p>
        </div>
        <p class="text-xs text-muted mt-4">Indicative summary of Regulation (EU) 2024/1689 — not legal advice. Dates reflect Art. 113. Verify against the official text and the Commission's guidance.</p>
      `;
    },
    footer: (footerEl) => {
      footerEl.innerHTML = `<div style="flex:1"></div><button class="btn btn--primary" id="eu-act-info-done">Got it</button>`;
      footerEl.querySelector('#eu-act-info-done').addEventListener('click', Modal.close);
    }
  });
}

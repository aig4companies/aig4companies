/* ============================================================
   AI Guide for Companies — Business Case Calculation
   Shared cash-flow math and derivation wizard used by the
   Business Case tab's solutions comparison table.
   ============================================================ */

const BCCalc = (() => {

  // One-time investment, recurring cost, recurring benefit → net/payback/net-over-horizon.
  function compute(bc) {
    const oneTime = Number(bc && bc.oneTime) || 0;
    const annualCost = Number(bc && bc.annualCost) || 0;
    const annualBenefit = Number(bc && bc.annualBenefit) || 0;
    const horizon = Number(bc && bc.horizon) || 5;
    const annualNet = annualBenefit - annualCost;
    const netOverHorizon = annualNet * horizon - oneTime;

    let payback = null; // null = never pays back
    if (annualNet > 0) payback = oneTime <= 0 ? 0 : oneTime / annualNet;

    return { oneTime, annualCost, annualBenefit, horizon, annualNet, netOverHorizon, payback };
  }

  function paybackLabel(calc) {
    if (calc.payback === null) return 'Never';
    if (calc.payback === 0) return 'Immediate';
    return calc.payback < 1 ? Math.round(calc.payback * 12) + ' mo' : calc.payback.toFixed(1) + ' yrs';
  }

  // The solution driving an item's headline numbers: the one explicitly
  // selected as chosen, or (failing that) the one with the best net over horizon.
  function pickSolution(item) {
    const solutions = (item && item.thirdPartySolutions) || [];
    if (!solutions.length) return null;
    const idx = item.selectedSolutionIndex;
    if (idx != null && solutions[idx]) return solutions[idx];
    let best = null, bestNet = -Infinity;
    solutions.forEach(s => {
      const net = compute(s).netOverHorizon;
      if (net > bestNet) { bestNet = net; best = s; }
    });
    return best;
  }

  function computeItem(item) {
    return compute(pickSolution(item) || {});
  }

  // Month-by-month cumulative cash flow, for charting when break-even happens.
  function computeMonthlySeries(bc) {
    const oneTime = Number(bc && bc.oneTime) || 0;
    const annualCost = Number(bc && bc.annualCost) || 0;
    const annualBenefit = Number(bc && bc.annualBenefit) || 0;
    const horizon = Number(bc && bc.horizon) || 5;
    const monthlyNet = (annualBenefit - annualCost) / 12;
    const months = Math.round(horizon * 12);

    const series = [-oneTime];
    for (let m = 1; m <= months; m++) series.push(series[m - 1] + monthlyNet);

    let breakEvenMonth = series[0] >= 0 ? 0 : null;
    if (breakEvenMonth === null) {
      for (let m = 1; m < series.length; m++) {
        if (series[m - 1] < 0 && series[m] >= 0) { breakEvenMonth = m; break; }
      }
    }

    return { oneTime, horizon, months, series, breakEvenMonth, cumulative: series[months] };
  }

  function breakEvenLabel(monthly) {
    if (monthly.breakEvenMonth === null) return 'No break-even within horizon';
    if (monthly.breakEvenMonth === 0) return 'Break-even: immediate';
    if (monthly.breakEvenMonth % 12 === 0) return `Break-even: year ${monthly.breakEvenMonth / 12}`;
    return `Break-even: month ${monthly.breakEvenMonth}`;
  }

  function renderChart(monthly) {
    const W = 640, H = 220, padL = 8, padR = 8, padT = 14, padB = 24;
    const n = monthly.series.length;
    const xs = i => padL + (i / (n - 1)) * (W - padL - padR);
    const lo = Math.min(0, ...monthly.series), hi = Math.max(0, ...monthly.series);
    const span = (hi - lo) || 1;
    const ys = v => padT + (1 - (v - lo) / span) * (H - padT - padB);
    const posNeg = monthly.cumulative >= 0 ? 'pos' : 'neg';

    const zeroY = ys(0);
    const linePts = monthly.series.map((v, i) => `${xs(i).toFixed(1)},${ys(v).toFixed(1)}`).join(' ');
    const areaPts = `${xs(0).toFixed(1)},${zeroY.toFixed(1)} ${linePts} ${xs(n - 1).toFixed(1)},${zeroY.toFixed(1)}`;

    let g = '';
    for (let y = 0; y <= monthly.horizon; y++) {
      const x = xs(y * 12);
      g += `<line class="bc-chart__grid" x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${H - padB}"/>`;
      g += `<text class="bc-chart__yearlabel" x="${x.toFixed(1)}" y="${H - 6}" text-anchor="middle">Y${y}</text>`;
    }
    g += `<line class="bc-chart__zero" x1="${padL}" y1="${zeroY}" x2="${W - padR}" y2="${zeroY}"/>`;
    g += `<polygon class="bc-chart__area bc-chart__area--${posNeg}" points="${areaPts}"/>`;
    g += `<polyline class="bc-chart__line bc-chart__line--${posNeg}" points="${linePts}"/>`;
    if (monthly.breakEvenMonth !== null) {
      const x = xs(monthly.breakEvenMonth);
      g += `<line class="bc-chart__breakeven" x1="${x.toFixed(1)}" y1="${padT}" x2="${x.toFixed(1)}" y2="${H - padB}"/>`;
    }
    g += `<circle class="bc-chart__dot bc-chart__dot--${posNeg}" cx="${xs(n - 1).toFixed(1)}" cy="${ys(monthly.cumulative).toFixed(1)}" r="4.5"/>`;

    return `<svg class="bc-chart" viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" role="img" aria-label="Cumulative cash flow by month">${g}</svg>`;
  }

  // ---------- Derivation wizard: 5 reusable formula shapes ----------
  const num = (v, d) => { const n = parseFloat(v); return isNaN(n) ? (d || 0) : n; };

  const WIZARD_TYPES = {
    productivity: {
      label: 'Productivity / time saved',
      desc: 'A tool that saves each person a % of their time (e.g. AI coding assistant).',
      kind: 'Saving',
      fields: [
        { k: 'rate', l: 'Fully-loaded hourly rate', money: true, v: 80 },
        { k: 'hours', l: 'Productive hours / person / year', v: 1800 },
        { k: 'pct', l: 'Time saved (%)', v: 5 },
        { k: 'people', l: 'Number of people', v: 100 },
        { k: 'toolPM', l: 'Tool + token cost / person / month', money: true, v: 50 },
        { k: 'build', l: 'One-time build / rollout', money: true, v: 50000 }
      ],
      compute(v) {
        const benefit = num(v.rate) * num(v.hours) * (num(v.pct) / 100) * num(v.people);
        const cost = num(v.toolPM) * 12 * num(v.people);
        return { oneTime: num(v.build), annualCost: cost, annualBenefit: benefit, kind: 'Saving' };
      }
    },
    procurement: {
      label: 'Process + decision saving',
      desc: 'Faster processing plus better decisions on spend (e.g. supplier evaluation).',
      kind: 'Saving',
      fields: [
        { k: 'cases', l: 'Cases / year', v: 500 },
        { k: 'hrsSaved', l: 'Hours saved per case', v: 4 },
        { k: 'rate', l: 'Hourly rate', money: true, v: 80 },
        { k: 'spend', l: 'Addressable annual spend', money: true, v: 10000000 },
        { k: 'savePct', l: 'Sourcing / decision saving (% of spend)', v: 1 },
        { k: 'runPY', l: 'Running cost / year', money: true, v: 24000 },
        { k: 'build', l: 'One-time build', money: true, v: 100000 }
      ],
      compute(v) {
        const eff = num(v.cases) * num(v.hrsSaved) * num(v.rate);
        const sourcing = num(v.spend) * (num(v.savePct) / 100);
        return { oneTime: num(v.build), annualCost: num(v.runPY), annualBenefit: eff + sourcing, kind: 'Saving' };
      }
    },
    revenue: {
      label: 'Revenue / market share',
      desc: 'A feature that wins extra unit sales (e.g. camera pedestrian AI).',
      kind: 'Income',
      fields: [
        { k: 'market', l: 'Market size (units / year)', v: 100000 },
        { k: 'gain', l: 'Market-share gain (points)', v: 2 },
        { k: 'price', l: 'Price per unit', money: true, v: 300 },
        { k: 'margin', l: 'Gross margin (%)', v: 40 },
        { k: 'unitCost', l: 'Added cost per unit (compute/HW)', money: true, v: 20 },
        { k: 'dev', l: 'One-time development', money: true, v: 500000 }
      ],
      compute(v) {
        const units = num(v.market) * (num(v.gain) / 100);
        const benefit = units * num(v.price) * (num(v.margin) / 100);
        const cost = units * num(v.unitCost);
        return { oneTime: num(v.dev), annualCost: cost, annualBenefit: benefit, kind: 'Income' };
      }
    },
    service: {
      label: 'New service / subscription',
      desc: 'A backend service sold per unit (e.g. predictive maintenance for fleets).',
      kind: 'Income',
      fields: [
        { k: 'units', l: 'Subscribed units', v: 1000 },
        { k: 'pricePM', l: 'Price / unit / month', money: true, v: 15 },
        { k: 'servePY', l: 'Cost to serve / unit / year', money: true, v: 30 },
        { k: 'opsPY', l: 'Fixed ops / year', money: true, v: 100000 },
        { k: 'build', l: 'One-time platform build', money: true, v: 400000 }
      ],
      compute(v) {
        const benefit = num(v.units) * num(v.pricePM) * 12;
        const cost = num(v.units) * num(v.servePY) + num(v.opsPY);
        return { oneTime: num(v.build), annualCost: cost, annualBenefit: benefit, kind: 'Income' };
      }
    },
    riskAvoidance: {
      label: 'Risk / loss avoidance',
      desc: 'A tool that reduces losses from fraud, errors, or leakage (e.g. claims fraud detection, shrink reduction).',
      kind: 'Saving',
      fields: [
        { k: 'exposure', l: 'Addressable annual loss exposure', money: true, v: 5000000 },
        { k: 'reductionPct', l: 'Loss reduction (%)', v: 10 },
        { k: 'runPY', l: 'Running cost / year', money: true, v: 60000 },
        { k: 'build', l: 'One-time build', money: true, v: 150000 }
      ],
      compute(v) {
        const benefit = num(v.exposure) * (num(v.reductionPct) / 100);
        return { oneTime: num(v.build), annualCost: num(v.runPY), annualBenefit: benefit, kind: 'Saving' };
      }
    }
  };

  // In-house development cost estimate: person-months × hours/month × hourly rate.
  function devEstimate(personMonths, hoursPerMonth, hourlyRate) {
    return (Number(personMonths) || 0) * (Number(hoursPerMonth) || 0) * (Number(hourlyRate) || 0);
  }

  // Renders the derivation wizard (type picker + fields + derived preview)
  // into `container`. onApply({oneTime, annualCost, annualBenefit, kind})
  // fires when the user clicks "Use these numbers" inside the panel —
  // the caller decides what to do with it (e.g. fill in other fields).
  function mountWizard(container, onApply, allowedKeys) {
    container.innerHTML = `
      <div class="bc-wizard__types" id="wiz-types"></div>
      <div class="bc-wizard__fields" id="wiz-fields"></div>
      <div class="bc-wizard__derived" id="wiz-derived" style="display:none">
        <div class="bc-wizard__derived-title">Derived numbers</div>
        <div class="bc-wizard__drow"><span>One-time investment</span><span class="mono" id="wiz-d-onetime">—</span></div>
        <div class="bc-wizard__drow"><span>Recurring cost / year</span><span class="mono" id="wiz-d-cost">—</span></div>
        <div class="bc-wizard__drow"><span>Recurring benefit / year</span><span class="mono" id="wiz-d-benefit">—</span></div>
        <div class="bc-wizard__drow bc-wizard__drow--total"><span>Annual net</span><span class="mono" id="wiz-d-net">—</span></div>
        <button type="button" class="btn btn--primary btn--sm" id="wiz-apply" style="margin-top:var(--space-3);width:100%">${Icons.check} Use these numbers</button>
      </div>
    `;

    const typesHost = container.querySelector('#wiz-types');
    let vals = {}, currentKey = null, currentPayload = null;

    const keys = (allowedKeys && allowedKeys.length) ? allowedKeys : Object.keys(WIZARD_TYPES);
    keys.forEach(key => {
      const def = WIZARD_TYPES[key];
      if (!def) return;
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'bc-wizard__type';
      b.dataset.key = key;
      b.innerHTML = `<span class="bc-wizard__type-label">${def.label}</span><span class="bc-wizard__type-desc">${def.desc}</span>`;
      b.addEventListener('click', () => selectType(key));
      typesHost.appendChild(b);
    });

    function selectType(key) {
      currentKey = key;
      vals = {};
      typesHost.querySelectorAll('.bc-wizard__type').forEach(b => b.classList.toggle('active', b.dataset.key === key));
      const def = WIZARD_TYPES[key];
      const fieldsHost = container.querySelector('#wiz-fields');
      fieldsHost.innerHTML = '';
      def.fields.forEach(f => {
        vals[f.k] = f.v;
        const wrap = document.createElement('div');
        wrap.className = 'form-group';
        wrap.innerHTML = `<label class="form-group__label">${f.l}${f.money ? ' (€)' : ''}</label><input type="number" step="any" value="${f.v}"/>`;
        const input = wrap.querySelector('input');
        input.addEventListener('input', () => { vals[f.k] = input.value; recompute(); });
        fieldsHost.appendChild(wrap);
      });
      container.querySelector('#wiz-derived').style.display = 'block';
      recompute();
    }

    function recompute() {
      const r = WIZARD_TYPES[currentKey].compute(vals);
      container.querySelector('#wiz-d-onetime').textContent = formatCurrency(r.oneTime);
      container.querySelector('#wiz-d-cost').textContent = formatCurrency(r.annualCost);
      container.querySelector('#wiz-d-benefit').textContent = formatCurrency(r.annualBenefit);
      const net = r.annualBenefit - r.annualCost;
      const netEl = container.querySelector('#wiz-d-net');
      netEl.textContent = formatCurrency(net);
      netEl.className = 'mono ' + (net >= 0 ? 'text-success' : 'text-danger');
      currentPayload = r;
    }

    container.querySelector('#wiz-apply').addEventListener('click', () => {
      if (currentPayload) onApply(currentPayload);
    });
  }

  return { compute, computeItem, paybackLabel, pickSolution, computeMonthlySeries, breakEvenLabel, renderChart, WIZARD_TYPES, devEstimate, mountWizard };
})();

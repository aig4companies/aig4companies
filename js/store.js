/* ============================================================
   AI Guide for Companies — State Store
   Centralized state management with localStorage persistence
   ============================================================ */

const Store = (() => {
  const STORAGE_KEY = 'ai_transformation_platform';
  const listeners = new Map();

  // Default state
  const defaultState = {
    settings: {
      industry: null,
      organizationName: '',
      companySize: null,
      employees: null,
      revenue: null,
      region: ''
    },
    opportunities: [],
    dataSources: [],
    competencies: [],
    governance: {
      additionalAiUses: []
    }
  };

  let state = loadState();

  // Migrates every historical schema shape forward, in order, so old
  // localStorage / export files aren't silently dropped. Each step is
  // guarded and idempotent.
  function migrateLegacyState(parsed) {
    // 1. Old Product Line → Product → AI Feature and Activity → AI Use Case
    //    hierarchies → the (interim) flat productOpportunities/savingOpportunities.
    if (Array.isArray(parsed.productLines) && !Array.isArray(parsed.productOpportunities)) {
      const productOpportunities = [];
      parsed.productLines.forEach(pl => {
        (pl.products || []).forEach(prod => {
          (prod.aiFeatures || []).forEach(feat => {
            productOpportunities.push({ ...feat, productLine: pl.name || '', valueType: feat.valueType || 'revenue' });
          });
        });
      });
      parsed.productOpportunities = productOpportunities;
      delete parsed.productLines;
    }
    if (Array.isArray(parsed.activities) && !Array.isArray(parsed.savingOpportunities)) {
      const savingOpportunities = [];
      parsed.activities.forEach(act => {
        (act.aiUseCases || []).forEach(uc => {
          savingOpportunities.push({ ...uc, discipline: act.name || '', valueType: uc.valueType || 'productivity' });
        });
      });
      parsed.savingOpportunities = savingOpportunities;
      delete parsed.activities;
    }

    // 2. Old Learning Material / Training / Champion Program 3-way competency
    //    split → one flat list; requiredCompetencies [{colKey,id}] → [id].
    if (parsed.competencies && !Array.isArray(parsed.competencies)) {
      const old = parsed.competencies;
      parsed.competencies = [
        ...(old.learningMaterials || []),
        ...(old.trainings || []),
        ...(old.championPrograms || [])
      ];
    }
    ['productOpportunities', 'savingOpportunities'].forEach(key => {
      (parsed[key] || []).forEach(item => {
        if (Array.isArray(item.requiredCompetencies)) {
          item.requiredCompetencies = item.requiredCompetencies.map(r => (r && typeof r === 'object') ? r.id : r);
        }
      });
    });

    // 3. productOpportunities + savingOpportunities → one `opportunities` array
    //    with a `kind` discriminator and a single `groupLabel` (was
    //    productLine / discipline).
    if (!Array.isArray(parsed.opportunities) &&
        (Array.isArray(parsed.productOpportunities) || Array.isArray(parsed.savingOpportunities))) {
      const norm = (o, kind) => {
        const item = { ...o, kind, groupLabel: o.groupLabel ?? o.productLine ?? o.discipline ?? '' };
        delete item.productLine;
        delete item.discipline;
        return item;
      };
      parsed.opportunities = [
        ...(parsed.productOpportunities || []).map(o => norm(o, 'product')),
        ...(parsed.savingOpportunities || []).map(o => norm(o, 'saving'))
      ];
      delete parsed.productOpportunities;
      delete parsed.savingOpportunities;
    }

    // 4. Data source: 8-dimension `readiness` object → single flat `available`.
    (parsed.dataSources || []).forEach(ds => {
      if (ds.readiness && ds.available === undefined) {
        ds.available = ds.readiness.available ?? null;
      }
      delete ds.readiness;
      delete ds.storageType;
    });

    return parsed;
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = migrateLegacyState(JSON.parse(saved));
        // Merge with defaults to handle new fields added in updates
        return deepMerge(defaultState, parsed);
      }
    } catch (e) {
      console.warn('Failed to load state from localStorage:', e);
    }
    return JSON.parse(JSON.stringify(defaultState));
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Failed to save state to localStorage:', e);
    }
  }

  function deepMerge(target, source) {
    const result = { ...target };
    for (const key of Object.keys(source)) {
      if (source[key] && typeof source[key] === 'object' && !Array.isArray(source[key])) {
        result[key] = deepMerge(target[key] || {}, source[key]);
      } else {
        result[key] = source[key];
      }
    }
    return result;
  }

  function generateId() {
    return 'id_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2, 6);
  }

  function emit(event, data) {
    const eventListeners = listeners.get(event) || [];
    eventListeners.forEach(fn => fn(data));
    // Always emit a generic change event
    const changeListeners = listeners.get('change') || [];
    changeListeners.forEach(fn => fn({ event, data }));
  }

  // ── Public API ──

  return {
    // Subscribe to events
    on(event, callback) {
      if (!listeners.has(event)) listeners.set(event, []);
      listeners.get(event).push(callback);
      return () => {
        const arr = listeners.get(event);
        const idx = arr.indexOf(callback);
        if (idx > -1) arr.splice(idx, 1);
      };
    },

    // Get full state (readonly copy)
    getState() {
      return JSON.parse(JSON.stringify(state));
    },

    // ── Company Profile / Settings ──
    getCompanyProfile() { return { ...state.settings }; },
    updateCompanyProfile(data) {
      Object.assign(state.settings, data);
      saveState();
      emit('settings-changed');
      if ('industry' in data) emit('industry-changed', data.industry);
    },

    // ── Opportunities (product + saving, one collection) ──
    getOpportunities() { return JSON.parse(JSON.stringify(state.opportunities)); },

    getOpportunity(id) {
      return JSON.parse(JSON.stringify(state.opportunities.find(o => o.id === id) || null));
    },

    addOpportunity(data) {
      const kind = data.kind === 'product' ? 'product' : 'saving';
      const item = {
        id: generateId(),
        kind,
        name: data.name || (kind === 'product' ? 'New Product Opportunity' : 'New Saving Opportunity'),
        description: data.description || '',
        groupLabel: data.groupLabel || '',
        valueType: data.valueType || (kind === 'product' ? 'revenue' : 'productivity'),
        status: 'identified',
        businessCase: { notes: '' },
        implementation: { resources: [], totalEffort: 0 },
        thirdPartySolutions: [],
        selectedSolutionIndex: null,
        requiredDataSources: [],
        requiredCompetencies: [],
        kpis: [],
        governanceStatus: 'white',
        riskLevel: data.riskLevel || 'not-assessed',
        euActAssessment: data.euActAssessment || null
      };
      state.opportunities.push(item);
      saveState();
      emit('opportunities-changed');
      return item;
    },

    updateOpportunity(id, data) {
      const item = state.opportunities.find(o => o.id === id);
      if (item) {
        if (data.businessCase) {
          item.businessCase = { ...item.businessCase, ...data.businessCase };
          delete data.businessCase;
        }
        if (data.implementation) {
          item.implementation = { ...item.implementation, ...data.implementation };
          delete data.implementation;
        }
        Object.assign(item, data);
        saveState();
        emit('opportunities-changed');
      }
      return item;
    },

    deleteOpportunity(id) {
      state.opportunities = state.opportunities.filter(o => o.id !== id);
      saveState();
      emit('opportunities-changed');
      emit('data-changed');
    },

    // ── Data Sources ──
    getDataSources() { return JSON.parse(JSON.stringify(state.dataSources)); },

    getDataSource(id) {
      return JSON.parse(JSON.stringify(state.dataSources.find(d => d.id === id) || null));
    },

    addDataSource(data) {
      const ds = {
        id: generateId(),
        name: data.name || 'New Data Source',
        description: data.description || '',
        format: data.format || '',
        location: data.location || '',
        available: data.available ?? null   // 'yes' | 'no' | null
      };
      state.dataSources.push(ds);
      saveState();
      emit('data-changed');
      return ds;
    },

    updateDataSource(id, data) {
      const ds = state.dataSources.find(d => d.id === id);
      if (ds) {
        Object.assign(ds, data);
        saveState();
        emit('data-changed');
      }
      return ds;
    },

    deleteDataSource(id) {
      // Remove references from all use cases
      this._unlinkDataSourceFromUseCases(id);
      state.dataSources = state.dataSources.filter(d => d.id !== id);
      saveState();
      emit('data-changed');
    },

    // Link/unlink data sources to opportunities
    linkDataSource(opportunityId, dataSourceId) {
      const item = state.opportunities.find(o => o.id === opportunityId);
      if (item && !item.requiredDataSources.includes(dataSourceId)) {
        item.requiredDataSources.push(dataSourceId);
      }
      saveState();
      emit('data-changed');
      emit('opportunities-changed');
    },

    unlinkDataSource(opportunityId, dataSourceId) {
      const item = state.opportunities.find(o => o.id === opportunityId);
      if (item) {
        item.requiredDataSources = item.requiredDataSources.filter(id => id !== dataSourceId);
      }
      saveState();
      emit('data-changed');
    },

    // Get all opportunities that reference a data source
    getLinkedUseCases(dataSourceId) {
      return state.opportunities
        .filter(item => item.requiredDataSources.includes(dataSourceId))
        .map(item => ({ id: item.id, name: item.name, kind: item.kind, groupLabel: item.groupLabel || '' }));
    },

    // ── Competencies ──
    getCompetencies() { return JSON.parse(JSON.stringify(state.competencies)); },

    getCompetency(id) {
      return JSON.parse(JSON.stringify(state.competencies.find(c => c.id === id) || null));
    },

    addCompetency(data) {
      const item = {
        id: generateId(),
        name: data.name || 'New Competency',
        description: data.description || '',
        readinessStatus: data.readinessStatus || 'white'
      };
      state.competencies.push(item);
      saveState();
      emit('competencies-changed');
      return item;
    },

    updateCompetency(id, data) {
      const item = state.competencies.find(i => i.id === id);
      if (item) { Object.assign(item, data); saveState(); emit('competencies-changed'); }
      return item;
    },

    deleteCompetency(id) {
      this._unlinkCompetencyFromUseCases(id);
      state.competencies = state.competencies.filter(i => i.id !== id);
      saveState();
      emit('competencies-changed');
    },

    // Link/unlink competencies to opportunities
    linkCompetency(opportunityId, competencyId) {
      const item = state.opportunities.find(o => o.id === opportunityId);
      if (item) {
        item.requiredCompetencies = item.requiredCompetencies || [];
        if (!item.requiredCompetencies.includes(competencyId)) {
          item.requiredCompetencies.push(competencyId);
        }
      }
      saveState();
      emit('competencies-changed');
      emit('opportunities-changed');
    },

    unlinkCompetency(opportunityId, competencyId) {
      const item = state.opportunities.find(o => o.id === opportunityId);
      if (item) {
        item.requiredCompetencies = (item.requiredCompetencies || []).filter(id => id !== competencyId);
      }
      saveState();
      emit('competencies-changed');
    },

    // Get all opportunities that reference a competency item
    getLinkedUseCasesForCompetency(competencyId) {
      return state.opportunities
        .filter(item => (item.requiredCompetencies || []).includes(competencyId))
        .map(item => ({ id: item.id, name: item.name, kind: item.kind, groupLabel: item.groupLabel || '' }));
    },

    // ── Governance ──
    getGovernance() { return JSON.parse(JSON.stringify(state.governance)); },

    addGovernanceAIUse(data) {
      const item = {
        id: generateId(),
        name: data.name || '',
        description: data.description || '',
        riskLevel: data.riskLevel || 'not-assessed',
        euActAssessment: data.euActAssessment || null,
        governanceStatus: 'white'
      };
      state.governance.additionalAiUses.push(item);
      saveState();
      emit('governance-changed');
      return item;
    },

    updateGovernanceAIUse(id, data) {
      const item = state.governance.additionalAiUses.find(i => i.id === id);
      if (item) { Object.assign(item, data); saveState(); emit('governance-changed'); }
      return item;
    },

    deleteGovernanceAIUse(id) {
      state.governance.additionalAiUses = state.governance.additionalAiUses.filter(i => i.id !== id);
      saveState();
      emit('governance-changed');
    },

    // ── Aggregation Helpers ──

    // Complete AI inventory: portfolio opportunities + governance-only entries.
    getAIInventory() {
      const portfolio = this.getOpportunities();
      const govOnly = JSON.parse(JSON.stringify(state.governance.additionalAiUses)).map(item => ({
        ...item,
        kind: 'governance-only',
        groupLabel: 'Governance'
      }));
      return [...portfolio, ...govOnly];
    },

    // Dashboard metrics
    getDashboardMetrics() {
      const allUC = this.getOpportunities();
      const dataSources = this.getDataSources();
      const competencies = this.getCompetencies();
      const governance = this.getGovernance();

      // Use case metrics
      const productUC = allUC.filter(uc => uc.kind === 'product');
      const internalUC = allUC.filter(uc => uc.kind === 'saving');
      const withBC = allUC.filter(uc => (uc.thirdPartySolutions || []).length > 0);

      // Total implementation effort
      const totalEffort = allUC.reduce((sum, uc) => sum + (uc.implementation?.totalEffort || 0), 0);

      // Data readiness — a source counts as ready when its traffic-light status is green
      const readyData = dataSources.filter(ds => dataSourceStatus(ds) === 'green');

      // Competency readiness
      const readyCompetencies = competencies.filter(c => (c.readinessStatus || 'white') === 'green');

      // Governance
      const allInventory = this.getAIInventory();
      const govGreen = allInventory.filter(i => i.governanceStatus === 'green').length;
      const govYellow = allInventory.filter(i => i.governanceStatus === 'yellow').length;
      const govWhite = allInventory.filter(i => i.governanceStatus === 'white').length;

      return {
        useCases: {
          total: allUC.length,
          product: productUC.length,
          internal: internalUC.length,
          withBusinessCase: withBC.length,
          totalEffort
        },
        data: {
          total: dataSources.length,
          ready: readyData.length,
          gaps: dataSources.length - readyData.length
        },
        competencies: {
          total: competencies.length,
          ready: readyCompetencies.length,
          gaps: competencies.length - readyCompetencies.length
        },
        governance: {
          total: allInventory.length,
          green: govGreen,
          yellow: govYellow,
          white: govWhite
        }
      };
    },

    // ── Internal Helpers ──
    _unlinkDataSourceFromUseCases(dataSourceId) {
      state.opportunities.forEach(item => {
        item.requiredDataSources = item.requiredDataSources.filter(id => id !== dataSourceId);
      });
    },

    _unlinkCompetencyFromUseCases(competencyId) {
      state.opportunities.forEach(item => {
        item.requiredCompetencies = (item.requiredCompetencies || []).filter(id => id !== competencyId);
      });
    },

    // ── Export / Import ──
    exportData() {
      return JSON.stringify(state, null, 2);
    },

    importData(jsonString) {
      try {
        const imported = migrateLegacyState(JSON.parse(jsonString));
        state = deepMerge(defaultState, imported);
        saveState();
        emit('change', { event: 'import' });
        return true;
      } catch (e) {
        console.error('Import failed:', e);
        return false;
      }
    },

    resetData() {
      state = JSON.parse(JSON.stringify(defaultState));
      saveState();
      emit('change', { event: 'reset' });
    }
  };
})();

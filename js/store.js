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
    productOpportunities: [],
    savingOpportunities: [],
    dataSources: [],
    competencies: [],
    governance: {
      additionalAiUses: []
    }
  };

  let state = loadState();

  // Collapses the old Product Line → Product → AI Feature and Activity →
  // AI Use Case hierarchies (pre-restructure schema) into the flat
  // Product/Saving Opportunity arrays, so existing localStorage data isn't
  // silently dropped when this loads. No-op once already migrated.
  function migrateLegacyState(parsed) {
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
    // Collapses the old Learning Material / Training / Champion Program 3-way
    // competency split into one flat list (removed 2026-08-30 — competencies
    // are no longer typed), and flattens each opportunity's
    // requiredCompetencies from [{colKey,id}] to plain [id]. No-op once
    // already migrated.
    if (parsed.competencies && !Array.isArray(parsed.competencies)) {
      const old = parsed.competencies;
      parsed.competencies = [
        ...(old.learningMaterials || []),
        ...(old.trainings || []),
        ...(old.championPrograms || [])
      ];
      ['productOpportunities', 'savingOpportunities'].forEach(key => {
        (parsed[key] || []).forEach(item => {
          if (Array.isArray(item.requiredCompetencies)) {
            item.requiredCompetencies = item.requiredCompetencies.map(r => (r && typeof r === 'object') ? r.id : r);
          }
        });
      });
    }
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

    // ── Product Opportunities ──
    getProductOpportunities() { return JSON.parse(JSON.stringify(state.productOpportunities)); },

    getProductOpportunity(id) {
      return JSON.parse(JSON.stringify(state.productOpportunities.find(p => p.id === id) || null));
    },

    addProductOpportunity(data) {
      const item = {
        id: generateId(),
        name: data.name || 'New Product Opportunity',
        description: data.description || '',
        productLine: data.productLine || '',
        valueType: data.valueType || 'revenue',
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
      state.productOpportunities.push(item);
      saveState();
      emit('product-opportunities-changed');
      return item;
    },

    updateProductOpportunity(id, data) {
      const item = state.productOpportunities.find(p => p.id === id);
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
        emit('product-opportunities-changed');
      }
      return item;
    },

    deleteProductOpportunity(id) {
      this._unlinkUseCaseFromDataSources(id);
      state.productOpportunities = state.productOpportunities.filter(p => p.id !== id);
      saveState();
      emit('product-opportunities-changed');
      emit('data-changed');
    },

    // ── Saving Opportunities (internal) ──
    getSavingOpportunities() { return JSON.parse(JSON.stringify(state.savingOpportunities)); },

    getSavingOpportunity(id) {
      return JSON.parse(JSON.stringify(state.savingOpportunities.find(s => s.id === id) || null));
    },

    addSavingOpportunity(data) {
      const item = {
        id: generateId(),
        name: data.name || 'New Saving Opportunity',
        description: data.description || '',
        discipline: data.discipline || '',
        valueType: data.valueType || 'productivity',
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
      state.savingOpportunities.push(item);
      saveState();
      emit('saving-opportunities-changed');
      return item;
    },

    updateSavingOpportunity(id, data) {
      const item = state.savingOpportunities.find(s => s.id === id);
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
        emit('saving-opportunities-changed');
      }
      return item;
    },

    deleteSavingOpportunity(id) {
      this._unlinkUseCaseFromDataSources(id);
      state.savingOpportunities = state.savingOpportunities.filter(s => s.id !== id);
      saveState();
      emit('saving-opportunities-changed');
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
        storageType: data.storageType || '',
        location: data.location || '',
        readiness: {
          exists: null,
          available: null,
          accessible: null,
          quality: null,
          ownership: null,
          permissions: null,
          compliance: null,
          integrationReady: null
        }
      };
      state.dataSources.push(ds);
      saveState();
      emit('data-changed');
      return ds;
    },

    updateDataSource(id, data) {
      const ds = state.dataSources.find(d => d.id === id);
      if (ds) {
        if (data.readiness) {
          ds.readiness = { ...ds.readiness, ...data.readiness };
          delete data.readiness;
        }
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

    // Link/unlink data sources to use cases
    linkDataSource(useCaseId, dataSourceId, useCaseType) {
      // useCaseType: 'product' or 'internal'
      const list = useCaseType === 'product' ? state.productOpportunities : state.savingOpportunities;
      const item = list.find(i => i.id === useCaseId);
      if (item && !item.requiredDataSources.includes(dataSourceId)) {
        item.requiredDataSources.push(dataSourceId);
      }
      saveState();
      emit('data-changed');
      emit('product-opportunities-changed');
      emit('saving-opportunities-changed');
    },

    unlinkDataSource(useCaseId, dataSourceId) {
      // Search everywhere
      const item = state.productOpportunities.find(i => i.id === useCaseId) || state.savingOpportunities.find(i => i.id === useCaseId);
      if (item) {
        item.requiredDataSources = item.requiredDataSources.filter(id => id !== dataSourceId);
      }
      saveState();
      emit('data-changed');
    },

    // Get all use cases that reference a data source
    getLinkedUseCases(dataSourceId) {
      const linked = [];
      state.productOpportunities.forEach(item => {
        if (item.requiredDataSources.includes(dataSourceId)) {
          linked.push({ id: item.id, name: item.name, type: 'product', parentName: item.productLine || '' });
        }
      });
      state.savingOpportunities.forEach(item => {
        if (item.requiredDataSources.includes(dataSourceId)) {
          linked.push({ id: item.id, name: item.name, type: 'internal', parentName: item.discipline || '' });
        }
      });
      return linked;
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

    // Link/unlink competencies to use cases
    linkCompetency(useCaseId, competencyId, useCaseType) {
      const list = useCaseType === 'product' ? state.productOpportunities : state.savingOpportunities;
      const item = list.find(i => i.id === useCaseId);
      if (item) {
        item.requiredCompetencies = item.requiredCompetencies || [];
        if (!item.requiredCompetencies.includes(competencyId)) {
          item.requiredCompetencies.push(competencyId);
        }
      }
      saveState();
      emit('competencies-changed');
      emit('product-opportunities-changed');
      emit('saving-opportunities-changed');
    },

    unlinkCompetency(useCaseId, competencyId) {
      const item = state.productOpportunities.find(i => i.id === useCaseId) || state.savingOpportunities.find(i => i.id === useCaseId);
      if (item) {
        item.requiredCompetencies = (item.requiredCompetencies || []).filter(id => id !== competencyId);
      }
      saveState();
      emit('competencies-changed');
    },

    // Get all use cases that reference a competency item
    getLinkedUseCasesForCompetency(competencyId) {
      const linked = [];
      state.productOpportunities.forEach(item => {
        if ((item.requiredCompetencies || []).includes(competencyId)) {
          linked.push({ id: item.id, name: item.name, type: 'product', parentName: item.productLine || '' });
        }
      });
      state.savingOpportunities.forEach(item => {
        if ((item.requiredCompetencies || []).includes(competencyId)) {
          linked.push({ id: item.id, name: item.name, type: 'internal', parentName: item.discipline || '' });
        }
      });
      return linked;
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

    // Get ALL use cases across product + internal
    getAllUseCases() {
      const productItems = state.productOpportunities.map(item => ({
        ...JSON.parse(JSON.stringify(item)),
        type: 'product',
        parentPath: item.productLine || ''
      }));
      const savingItems = state.savingOpportunities.map(item => ({
        ...JSON.parse(JSON.stringify(item)),
        type: 'internal',
        parentPath: item.discipline || ''
      }));
      return [...productItems, ...savingItems];
    },

    // Get complete AI inventory (portfolio + governance-only)
    getAIInventory() {
      const portfolio = this.getAllUseCases();
      const govOnly = JSON.parse(JSON.stringify(state.governance.additionalAiUses)).map(item => ({
        ...item,
        type: 'governance-only',
        parentPath: 'Governance'
      }));
      return [...portfolio, ...govOnly];
    },

    // Dashboard metrics
    getDashboardMetrics() {
      const allUC = this.getAllUseCases();
      const dataSources = this.getDataSources();
      const competencies = this.getCompetencies();
      const governance = this.getGovernance();

      // Use case metrics
      const productUC = allUC.filter(uc => uc.type === 'product');
      const internalUC = allUC.filter(uc => uc.type === 'internal');
      const withBC = allUC.filter(uc => (uc.thirdPartySolutions || []).length > 0);

      // Total implementation effort
      const totalEffort = allUC.reduce((sum, uc) => sum + (uc.implementation?.totalEffort || 0), 0);

      // Data readiness
      const readyData = dataSources.filter(ds => {
        const r = ds.readiness;
        return r.exists === 'yes' && r.available === 'yes' && r.accessible === 'yes';
      });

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
    _unlinkUseCaseFromDataSources(useCaseId) {
      // Nothing to do — data sources don't store back-references
      // The relationship is stored on the use case side
    },

    _unlinkDataSourceFromUseCases(dataSourceId) {
      state.productOpportunities.forEach(item => {
        item.requiredDataSources = item.requiredDataSources.filter(id => id !== dataSourceId);
      });
      state.savingOpportunities.forEach(item => {
        item.requiredDataSources = item.requiredDataSources.filter(id => id !== dataSourceId);
      });
    },

    _unlinkCompetencyFromUseCases(competencyId) {
      state.productOpportunities.forEach(item => {
        item.requiredCompetencies = (item.requiredCompetencies || []).filter(id => id !== competencyId);
      });
      state.savingOpportunities.forEach(item => {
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

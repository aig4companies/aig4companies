/* ============================================================
   AI Guide for Companies — Industry Templates
   Knowledge base of industry-specific activities & AI use cases
   ============================================================ */

const IndustryTemplates = {
  automotive: {
    name: 'Automotive',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0H9m-6-6h15m-6 0V6"/></svg>`,
    benchmarkSources: [
      'McKinsey, "Mapping the automotive software and electronics landscape through 2030" — software is projected to reach ~30% of vehicle value by 2030, up from ~10% in 2010.',
      'Bain &amp; Company automotive R&amp;D analysis — physical testing/validation typically accounts for 60–75% of a vehicle development program\'s cost.'
    ],
    benchmarkCaveat: 'Software\'s share varies widely by OEM vs. Tier-1 supplier and vehicle segment (ADAS-heavy programs skew higher). These are a reasoned effort distribution across functions, not an audited average for any single company.',
    activities: [
      {
        name: 'SW Development',
        description: 'Software design, coding, and maintenance activities',
        suggestedLoad: 28,
        aiUseCases: [
          { name: 'Coding Assistance', description: 'AI pair programming and code completion for faster development', valueType: 'productivity' },
          { name: 'Code Explanation & Documentation', description: 'Automated code understanding and documentation generation', valueType: 'productivity' },
          { name: 'Unit Test Generation', description: 'AI-generated unit tests from source code and requirements', valueType: 'productivity' },
          { name: 'Code Review Automation', description: 'AI-assisted code review for quality and security issues', valueType: 'productivity' },
          { name: 'Legacy Code Analysis', description: 'Understanding and modernizing legacy codebases with AI assistance', valueType: 'productivity' },
          { name: 'Bug Detection & Root Cause Analysis', description: 'AI-powered static analysis and bug prediction', valueType: 'productivity' }
        ]
      },
      {
        name: 'Systems Engineering',
        description: 'System architecture, requirements, and interface definition',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Requirements Analysis', description: 'AI-assisted requirements completeness and consistency checking', valueType: 'productivity' },
          { name: 'Architecture Generation', description: 'AI-supported system architecture proposals and evaluation', valueType: 'productivity' },
          { name: 'Interface Specification', description: 'Automated interface documentation and compatibility checking', valueType: 'productivity' },
          { name: 'Impact Analysis', description: 'AI-driven change impact assessment across system components', valueType: 'productivity' }
        ]
      },
      {
        name: 'Requirements Engineering',
        description: 'Elicitation, documentation, and management of requirements',
        suggestedLoad: 7,
        aiUseCases: [
          { name: 'Requirements Generation', description: 'AI-assisted creation of detailed requirements from high-level needs', valueType: 'productivity' },
          { name: 'Requirements Quality Check', description: 'Automated checking for ambiguity, completeness, and testability', valueType: 'productivity' },
          { name: 'Requirements Traceability', description: 'AI-powered traceability between requirements, design, and tests', valueType: 'productivity' },
          { name: 'Natural Language Processing of Specifications', description: 'Extracting structured requirements from unstructured documents', valueType: 'productivity' }
        ]
      },
      {
        name: 'Verification & Validation',
        description: 'Testing, verification, and validation activities',
        suggestedLoad: 22,
        aiUseCases: [
          { name: 'Test Specification Generation', description: 'AI-generated test cases from requirements and specifications', valueType: 'productivity' },
          { name: 'Test Result Analysis', description: 'Automated analysis and classification of test results', valueType: 'productivity' },
          { name: 'Test Documentation Generation', description: 'AI-assisted test report and documentation creation', valueType: 'productivity' },
          { name: 'Requirements-to-Test Traceability', description: 'Automated traceability matrix generation and gap detection', valueType: 'productivity' },
          { name: 'Test Optimization', description: 'AI-driven test suite optimization and prioritization', valueType: 'productivity' },
          { name: 'Regression Test Selection', description: 'Intelligent selection of relevant regression tests based on changes', valueType: 'productivity' }
        ]
      },
      {
        name: 'Mechanical Design',
        description: 'Mechanical engineering design and CAD activities',
        suggestedLoad: 7,
        aiUseCases: [
          { name: 'Generative Design', description: 'AI-optimized mechanical component design proposals', valueType: 'productivity' },
          { name: 'Design Rule Checking', description: 'Automated manufacturability and compliance verification', valueType: 'productivity' },
          { name: 'Similarity Search', description: 'Finding existing designs similar to new requirements', valueType: 'productivity' },
          { name: 'CAD Documentation', description: 'Automated generation of drawings and documentation from 3D models', valueType: 'productivity' }
        ]
      },
      {
        name: 'EE Development',
        description: 'Electrical/electronic hardware development and PCB design',
        suggestedLoad: 7,
        aiUseCases: [
          { name: 'Circuit Design Assistance', description: 'AI-assisted schematic design and component selection', valueType: 'productivity' },
          { name: 'PCB Layout Optimization', description: 'AI-driven routing and placement optimization', valueType: 'productivity' },
          { name: 'EMC Analysis', description: 'Predictive electromagnetic compatibility assessment', valueType: 'productivity' },
          { name: 'Hardware Fault Prediction', description: 'AI-based reliability prediction and failure mode analysis', valueType: 'productivity' }
        ]
      },
      {
        name: 'Quality',
        description: 'Quality management, auditing, and non-conformance handling',
        suggestedLoad: 5,
        aiUseCases: [
          { name: 'Defect Pattern Analysis', description: 'AI-driven root cause and pattern analysis of quality issues', valueType: 'productivity' },
          { name: 'Audit Preparation', description: 'AI-assisted audit checklist generation and evidence gathering', valueType: 'productivity' },
          { name: 'Supplier Quality Prediction', description: 'Predictive quality assessment of supplier deliveries', valueType: 'procurement' },
          { name: 'Non-Conformance Classification', description: 'Automated categorization and routing of quality issues', valueType: 'productivity' }
        ]
      },
      {
        name: 'Quoting',
        description: 'Customer quotation and bid preparation',
        suggestedLoad: 4,
        aiUseCases: [
          { name: 'Cost Estimation', description: 'AI-assisted cost estimation from specifications and historical data', valueType: 'procurement' },
          { name: 'Quote Document Generation', description: 'Automated proposal and quote document creation', valueType: 'procurement' },
          { name: 'Competitor Analysis', description: 'AI-powered competitive positioning and pricing intelligence', valueType: 'procurement' },
          { name: 'Risk Assessment', description: 'AI-driven project risk scoring during bid evaluation', valueType: 'productivity' }
        ]
      },
      {
        name: 'Purchasing',
        description: 'Procurement and supplier management',
        suggestedLoad: 4,
        aiUseCases: [
          { name: 'Supplier Recommendation', description: 'AI-based supplier matching and recommendation', valueType: 'procurement' },
          { name: 'Contract Analysis', description: 'Automated extraction and risk analysis of contract terms', valueType: 'procurement' },
          { name: 'Spend Analysis', description: 'AI-driven spend categorization and savings identification', valueType: 'procurement' },
          { name: 'Demand Forecasting', description: 'Predictive procurement planning based on project pipelines', valueType: 'procurement' }
        ]
      },
      {
        name: 'Project Management',
        description: 'Project planning, tracking, and reporting',
        suggestedLoad: 4,
        aiUseCases: [
          { name: 'Status Report Generation', description: 'Automated project status report creation from multiple sources', valueType: 'productivity' },
          { name: 'Risk Prediction', description: 'AI-driven early warning for schedule and budget risks', valueType: 'productivity' },
          { name: 'Resource Optimization', description: 'AI-assisted resource allocation and capacity planning', valueType: 'productivity' },
          { name: 'Meeting Summarization', description: 'Automated meeting minutes and action item extraction', valueType: 'productivity' }
        ]
      },
      {
        name: 'Documentation',
        description: 'Technical documentation and knowledge management',
        suggestedLoad: 2,
        aiUseCases: [
          { name: 'Technical Writing Assistance', description: 'AI-assisted creation and review of technical documents', valueType: 'productivity' },
          { name: 'Document Translation', description: 'AI translation of technical documentation across languages', valueType: 'productivity' },
          { name: 'Knowledge Base Generation', description: 'Automated knowledge extraction from documents and wikis', valueType: 'productivity' },
          { name: 'Template Compliance', description: 'Automated checking of documents against corporate templates', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'Predictive Maintenance', description: 'AI-based predictive failure detection for vehicles or components' },
      { name: 'Intelligent Diagnostics', description: 'AI-powered fault diagnosis and repair guidance' },
      { name: 'AI Calibration', description: 'Machine-learning-based parameter calibration and optimization' },
      { name: 'Driver Assistance', description: 'AI-enhanced ADAS features and autonomous driving capabilities' },
      { name: 'Voice / NLU Interface', description: 'Natural language vehicle interaction and voice commands' },
      { name: 'Personalization', description: 'AI-driven user experience personalization in vehicle systems' }
    ]
  },

  pharma: {
    name: 'Pharma',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>`,
    benchmarkSources: [
      'Congressional Budget Office (2021), "Research and Development in the Pharmaceutical Industry" — clinical-phase trials account for roughly 50–69% of overall R&amp;D cost depending on methodology.',
      'Frontiers in Medicine (2021) landscape analysis of R&amp;D costs of new medicines, by phase.'
    ],
    benchmarkCaveat: 'These figures blend R&amp;D-phase cost data with broader commercial-support functions (regulatory, medical affairs, pharmacovigilance, manufacturing quality) that fall outside R&amp;D-only statistics — treat as an illustrative whole-organization effort split, not a published R&amp;D budget statistic.',
    activities: [
      {
        name: 'Drug Discovery',
        description: 'Target identification, hit finding, and lead optimization',
        suggestedLoad: 15,
        aiUseCases: [
          { name: 'Molecule Generation', description: 'AI-driven de novo molecular design and optimization', valueType: 'productivity' },
          { name: 'Target Identification', description: 'AI-assisted identification of drug targets from biological data', valueType: 'productivity' },
          { name: 'ADMET Prediction', description: 'AI-based prediction of drug absorption, distribution, metabolism, excretion, and toxicity', valueType: 'productivity' },
          { name: 'Literature Mining', description: 'Automated extraction of insights from scientific publications', valueType: 'productivity' }
        ]
      },
      {
        name: 'Clinical Trials',
        description: 'Clinical study design, execution, and data management',
        suggestedLoad: 30,
        aiUseCases: [
          { name: 'Patient Recruitment', description: 'AI-optimized patient identification and recruitment strategies', valueType: 'productivity' },
          { name: 'Protocol Design', description: 'AI-assisted clinical trial protocol optimization', valueType: 'productivity' },
          { name: 'Adverse Event Detection', description: 'Automated monitoring and classification of adverse events', valueType: 'productivity' },
          { name: 'Clinical Data Analysis', description: 'AI-powered analysis of clinical trial data', valueType: 'productivity' }
        ]
      },
      {
        name: 'Regulatory Affairs',
        description: 'Regulatory submissions and compliance management',
        suggestedLoad: 15,
        aiUseCases: [
          { name: 'Submission Document Generation', description: 'AI-assisted creation of regulatory submission documents', valueType: 'productivity' },
          { name: 'Regulatory Intelligence', description: 'Automated monitoring of regulatory changes and requirements', valueType: 'productivity' },
          { name: 'Compliance Checking', description: 'AI-driven verification of documentation compliance', valueType: 'productivity' }
        ]
      },
      {
        name: 'Manufacturing & Quality',
        description: 'Drug manufacturing processes and quality control',
        suggestedLoad: 20,
        aiUseCases: [
          { name: 'Process Optimization', description: 'AI-optimized manufacturing process parameters', valueType: 'productivity' },
          { name: 'Quality Prediction', description: 'Predictive quality control using process data', valueType: 'productivity' },
          { name: 'Batch Record Review', description: 'Automated review and verification of batch records', valueType: 'productivity' }
        ]
      },
      {
        name: 'Medical Affairs',
        description: 'Scientific communications and medical information',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Medical Writing', description: 'AI-assisted creation of medical publications and reports', valueType: 'productivity' },
          { name: 'KOL Identification', description: 'AI-powered key opinion leader mapping and analysis', valueType: 'productivity' },
          { name: 'Medical Information Response', description: 'Automated drafting of medical information responses', valueType: 'productivity' }
        ]
      },
      {
        name: 'Pharmacovigilance',
        description: 'Drug safety monitoring and reporting',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Signal Detection', description: 'AI-enhanced safety signal detection from multiple data sources', valueType: 'productivity' },
          { name: 'Case Processing', description: 'Automated processing and classification of safety cases', valueType: 'productivity' },
          { name: 'Periodic Report Generation', description: 'AI-assisted generation of periodic safety update reports', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'Digital Therapeutics', description: 'AI-powered digital health interventions as therapies' },
      { name: 'Companion Diagnostics', description: 'AI-enhanced diagnostic tools for personalized treatment' },
      { name: 'Patient Monitoring', description: 'AI-driven remote patient monitoring and adherence solutions' },
      { name: 'Biomarker Discovery', description: 'AI-identified biomarkers for precision medicine' }
    ]
  },

  finance: {
    name: 'Finance',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="12" y1="1" x2="12" y2="23"/><path d="M17 5H9.5a3.5 3.5 0 0 0 0 7h5a3.5 3.5 0 0 1 0 7H6"/></svg>`,
    benchmarkSources: [
      'McKinsey Digital, "Transforming banks\' IT productivity" — IT costs rose from ~16.5% to ~18.5% of bank expenses (2014–2017).',
      'McKinsey, "The compliance function at an inflection point" — compliance typically runs 2.9–8.7% of non-interest expense.'
    ],
    benchmarkCaveat: 'Cost-based figures understate compliance/risk headcount intensity relative to dollar spend — the split below is a reasoned FTE-effort estimate, not a single published benchmark.',
    activities: [
      {
        name: 'Risk Management',
        description: 'Risk assessment, modeling, and monitoring',
        suggestedLoad: 15,
        aiUseCases: [
          { name: 'Credit Scoring', description: 'AI-enhanced credit risk assessment and scoring', valueType: 'riskAvoidance' },
          { name: 'Market Risk Modeling', description: 'AI-driven market risk prediction and scenario analysis', valueType: 'productivity' },
          { name: 'Fraud Detection', description: 'Real-time AI-based fraud detection and prevention', valueType: 'riskAvoidance' },
          { name: 'Stress Testing', description: 'AI-powered stress testing and scenario generation', valueType: 'productivity' }
        ]
      },
      {
        name: 'Compliance & Regulatory',
        description: 'Regulatory compliance and reporting',
        suggestedLoad: 12,
        aiUseCases: [
          { name: 'KYC/AML Automation', description: 'AI-assisted know-your-customer and anti-money laundering checks', valueType: 'productivity' },
          { name: 'Regulatory Report Generation', description: 'Automated generation of regulatory reports', valueType: 'productivity' },
          { name: 'Transaction Monitoring', description: 'AI-driven suspicious transaction detection', valueType: 'riskAvoidance' },
          { name: 'Policy Compliance Checking', description: 'Automated compliance verification against policies', valueType: 'productivity' }
        ]
      },
      {
        name: 'Trading & Investment',
        description: 'Trading operations and investment management',
        suggestedLoad: 13,
        aiUseCases: [
          { name: 'Algorithmic Trading', description: 'AI-optimized trading strategies and execution', valueType: 'productivity' },
          { name: 'Portfolio Optimization', description: 'AI-driven portfolio construction and rebalancing', valueType: 'productivity' },
          { name: 'Market Sentiment Analysis', description: 'NLP-based analysis of market sentiment from news and social media', valueType: 'productivity' },
          { name: 'Research Summarization', description: 'Automated summarization of analyst reports and research', valueType: 'productivity' }
        ]
      },
      {
        name: 'Customer Service',
        description: 'Customer interactions, support, and relationship management',
        suggestedLoad: 20,
        aiUseCases: [
          { name: 'Conversational Banking', description: 'AI chatbots for customer service and account management', valueType: 'productivity' },
          { name: 'Personalized Recommendations', description: 'AI-driven product and service recommendations', valueType: 'productivity' },
          { name: 'Churn Prediction', description: 'AI-based customer churn prediction and retention', valueType: 'productivity' },
          { name: 'Complaint Analysis', description: 'Automated categorization and routing of customer complaints', valueType: 'productivity' }
        ]
      },
      {
        name: 'Operations',
        description: 'Back-office operations and process management',
        suggestedLoad: 25,
        aiUseCases: [
          { name: 'Document Processing', description: 'Automated extraction and processing of financial documents', valueType: 'productivity' },
          { name: 'Reconciliation', description: 'AI-assisted transaction reconciliation and exception handling', valueType: 'productivity' },
          { name: 'Process Automation', description: 'Intelligent process automation for repetitive tasks', valueType: 'productivity' }
        ]
      },
      {
        name: 'Data & Analytics',
        description: 'Data management, analytics, and reporting',
        suggestedLoad: 15,
        aiUseCases: [
          { name: 'Data Quality', description: 'AI-driven data quality monitoring and remediation', valueType: 'productivity' },
          { name: 'Predictive Analytics', description: 'Advanced predictive models for business insights', valueType: 'productivity' },
          { name: 'Report Generation', description: 'Automated generation of management and client reports', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'Robo Advisory', description: 'AI-powered automated investment advisory services' },
      { name: 'Smart Insurance', description: 'AI-driven personalized insurance products and pricing' },
      { name: 'Predictive Lending', description: 'AI-enhanced lending decisions and dynamic pricing' },
      { name: 'Fraud Protection Services', description: 'AI-based fraud protection as a customer-facing feature' }
    ]
  },

  telecom: {
    name: 'Telecommunication',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><circle cx="12" cy="20" r="1"/></svg>`,
    benchmarkSources: [
      'Omdia Global Telecoms OpEx Tracker / TM Forum — network-related opex is roughly 50% of total telco opex; core network operations (excl. leasing/D&amp;A) rose from ~16.5% to ~18.4% of opex (2016–2023).',
      'Industry OpEx surveys — customer care typically runs 8–15% of total opex; labor costs ~16–17% of opex overall.'
    ],
    benchmarkCaveat: 'Depreciation/amortization and network leasing (large opex line items) are excluded here since they\'re capital/facility costs rather than organizational effort — splits reflect labor/effort allocation across functions.',
    activities: [
      {
        name: 'Network Operations',
        description: 'Network monitoring, management, and optimization',
        suggestedLoad: 28,
        aiUseCases: [
          { name: 'Predictive Network Maintenance', description: 'AI-based prediction of network equipment failures', valueType: 'productivity' },
          { name: 'Network Optimization', description: 'AI-driven optimization of network capacity and performance', valueType: 'productivity' },
          { name: 'Anomaly Detection', description: 'Real-time detection of network anomalies and threats', valueType: 'productivity' },
          { name: 'Traffic Forecasting', description: 'AI-powered network traffic prediction and capacity planning', valueType: 'productivity' }
        ]
      },
      {
        name: 'Customer Experience',
        description: 'Customer service, support, and experience management',
        suggestedLoad: 20,
        aiUseCases: [
          { name: 'Virtual Assistant', description: 'AI chatbot for customer self-service and support', valueType: 'productivity' },
          { name: 'Churn Prevention', description: 'AI-driven customer churn prediction and proactive retention', valueType: 'productivity' },
          { name: 'Personalized Offers', description: 'AI-powered personalized product and plan recommendations', valueType: 'productivity' },
          { name: 'Sentiment Analysis', description: 'Automated analysis of customer feedback and social media', valueType: 'productivity' }
        ]
      },
      {
        name: 'Field Operations',
        description: 'Field technician dispatch and installation activities',
        suggestedLoad: 15,
        aiUseCases: [
          { name: 'Dispatch Optimization', description: 'AI-optimized field technician scheduling and routing', valueType: 'productivity' },
          { name: 'First-Time Fix Rate', description: 'AI-assisted diagnosis to improve first-time resolution', valueType: 'productivity' },
          { name: 'Predictive Maintenance Scheduling', description: 'AI-driven preventive maintenance planning', valueType: 'productivity' }
        ]
      },
      {
        name: 'Revenue Management',
        description: 'Billing, pricing, and revenue assurance',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Dynamic Pricing', description: 'AI-driven dynamic pricing and plan optimization', valueType: 'productivity' },
          { name: 'Revenue Leakage Detection', description: 'AI-based identification of revenue leakage and billing errors', valueType: 'riskAvoidance' },
          { name: 'Fraud Detection', description: 'AI-powered telecom fraud detection and prevention', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Product Development',
        description: 'New product and service development',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Market Analysis', description: 'AI-powered competitive and market analysis', valueType: 'productivity' },
          { name: 'Service Design', description: 'AI-assisted service design and optimization', valueType: 'productivity' }
        ]
      },
      {
        name: 'IT Operations',
        description: 'Internal IT systems and BSS/OSS management',
        suggestedLoad: 17,
        aiUseCases: [
          { name: 'AIOps', description: 'AI-driven IT operations monitoring and incident management', valueType: 'productivity' },
          { name: 'Automated Testing', description: 'AI-assisted testing of BSS/OSS systems', valueType: 'productivity' },
          { name: 'Log Analysis', description: 'AI-powered log analysis and anomaly detection', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'Network-as-a-Service AI', description: 'AI-enhanced network slicing and service quality guarantees' },
      { name: 'Smart Connectivity', description: 'AI-driven adaptive connectivity for IoT and enterprise' },
      { name: 'Security Services', description: 'AI-powered cybersecurity and threat protection services' },
      { name: 'Edge AI Platform', description: 'Edge computing AI services for enterprise customers' }
    ]
  },

  insurance: {
    name: 'Insurance',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/><polyline points="9 12 11 14 15 10"/></svg>`,
    benchmarkSources: [
      'A.M. Best, "Best\'s Review" U.S. P&amp;C industry expense analysis — average underwriting expense ratio was 26.3% of premium in 2021 (down from 28.0% in 2011); general/administrative expense ratio ~6.5%.',
      'McKinsey, "How insurers can improve combined ratios by five percentage points" / "What drives insurance operating costs?" — digital claims transformation can cut loss adjustment expense 25–30% and 3–5 points of indemnity spend.'
    ],
    benchmarkCaveat: 'These are expense-ratio-of-premium figures (cost-based), not a directly published FTE/effort split across underwriting, claims, actuarial, distribution, customer service, compliance, and fraud — the function-level split below is a reasoned effort-share estimate, not an audited average for any single insurer.',
    activities: [
      {
        name: 'Claims Processing & Adjustment',
        description: 'Claim intake, adjustment, and settlement',
        suggestedLoad: 24,
        aiUseCases: [
          { name: 'Claims Triage & Routing', description: 'AI-based routing of claims to the right adjuster or complexity tier', valueType: 'productivity' },
          { name: 'Damage Assessment from Photos/Video', description: 'AI vision-based repair cost estimation from submitted images', valueType: 'productivity' },
          { name: 'Claims Fraud Detection', description: 'AI-driven detection of fraudulent or inflated claims', valueType: 'riskAvoidance' },
          { name: 'Automated Claims Documentation', description: 'AI-generated claim file summaries and correspondence', valueType: 'productivity' }
        ]
      },
      {
        name: 'Underwriting',
        description: 'Risk assessment and policy pricing at point of sale',
        suggestedLoad: 16,
        aiUseCases: [
          { name: 'Risk Scoring & Pricing Assistance', description: 'AI-assisted risk assessment and premium pricing for underwriters', valueType: 'productivity' },
          { name: 'Automated Underwriting for Simple Policies', description: 'Straight-through processing of low-risk policy applications', valueType: 'productivity' },
          { name: 'Document Extraction from Applications', description: 'AI extraction of structured data from submitted application forms', valueType: 'productivity' }
        ]
      },
      {
        name: 'Actuarial & Risk Modeling',
        description: 'Pricing models, reserving, and catastrophe modeling',
        suggestedLoad: 8,
        aiUseCases: [
          { name: 'Predictive Loss Modeling', description: 'AI-accelerated iteration of actuarial loss models', valueType: 'productivity' },
          { name: 'Catastrophe Risk Simulation', description: 'AI-assisted scenario modeling for catastrophe exposure', valueType: 'productivity' }
        ]
      },
      {
        name: 'Fraud Investigation',
        description: 'Dedicated investigation of suspected fraud across claims and applications',
        suggestedLoad: 6,
        aiUseCases: [
          { name: 'Claims Fraud Network Analysis', description: 'AI-driven detection of organized/collusive fraud rings across claims', valueType: 'riskAvoidance' },
          { name: 'Application Fraud Detection', description: 'AI detection of fraudulent policy applications at underwriting stage', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Customer Service',
        description: 'Policyholder support and retention',
        suggestedLoad: 16,
        aiUseCases: [
          { name: 'Virtual Claims Assistant', description: 'AI chatbot for first notice of loss (FNOL) and claims status', valueType: 'productivity' },
          { name: 'Policy Q&A Chatbot', description: 'AI-powered self-service for policy and coverage questions', valueType: 'productivity' },
          { name: 'Churn Prediction & Retention', description: 'AI-based prediction of policy lapse/non-renewal risk', valueType: 'productivity' },
          { name: 'Complaint Analysis & Routing', description: 'Automated categorization and routing of customer complaints', valueType: 'productivity' }
        ]
      },
      {
        name: 'Compliance & Regulatory',
        description: 'Regulatory compliance, filings, and financial crime controls',
        suggestedLoad: 8,
        aiUseCases: [
          { name: 'Regulatory Filing Automation', description: 'AI-assisted preparation of regulatory filings and rate submissions', valueType: 'productivity' },
          { name: 'AML/Sanctions Screening', description: 'AI-driven anti-money-laundering and sanctions screening', valueType: 'riskAvoidance' },
          { name: 'Policy Compliance Checking', description: 'Automated verification of policy documents against regulatory requirements', valueType: 'productivity' }
        ]
      },
      {
        name: 'Distribution & Sales',
        description: 'Agent and broker channel support',
        suggestedLoad: 12,
        aiUseCases: [
          { name: 'Lead Scoring for Agents', description: 'AI-based prioritization of sales leads for agents and brokers', valueType: 'productivity' },
          { name: 'Personalized Policy Recommendations', description: 'AI-assisted coverage recommendations for agents to offer customers', valueType: 'productivity' },
          { name: 'Cross-sell/Upsell Propensity Modeling', description: 'AI prediction of which customers are likely to buy additional coverage', valueType: 'productivity' }
        ]
      },
      {
        name: 'IT Operations',
        description: 'Policy administration systems and internal IT',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Legacy System Modernization Assistance', description: 'AI-assisted migration and refactoring of legacy policy admin systems', valueType: 'productivity' },
          { name: 'IT Incident Anomaly Detection', description: 'AI-powered detection of system anomalies and incidents', valueType: 'productivity' },
          { name: 'Automated Testing for Policy Admin Systems', description: 'AI-assisted test generation for core insurance systems', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'Usage-Based Insurance', description: 'Telematics- or IoT-driven dynamic pricing based on real behavior' },
      { name: 'AI Claims Self-Service App', description: 'Customer-facing app for instant claims filing and settlement' },
      { name: 'Personalized Coverage Recommender', description: 'AI-driven coverage guidance for customers at point of sale' },
      { name: 'Embedded Insurance API', description: 'Insurance-as-a-feature embedded into partner platforms and checkouts' }
    ]
  },

  retail: {
    name: 'Retail',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"/><circle cx="20" cy="21" r="1"/><path d="M1 1h4l2.68 13.39a2 2 0 002 1.61h9.72a2 2 0 002-1.61L23 6H6"/></svg>`,
    benchmarkSources: [
      'National Retail Federation, National Retail Security Survey 2023 — retail shrink averaged ~1.6% of sales, an estimated $112 billion in industry-wide losses in 2022.'
    ],
    benchmarkCaveat: 'Only the shrink figure above is a directly published, sourced number; the rest of the organizational split (merchandising, supply chain, store operations, marketing, e-commerce, customer service, pricing) is a reasoned effort-share estimate based on typical retail SG&amp;A structure, not sourced from a single published FTE breakdown.',
    activities: [
      {
        name: 'Merchandising & Buying',
        description: 'Assortment planning, buying, and vendor management',
        suggestedLoad: 14,
        aiUseCases: [
          { name: 'Demand Forecasting', description: 'AI-driven prediction of product-level demand', valueType: 'productivity' },
          { name: 'Assortment Planning', description: 'AI-assisted optimization of product assortment by store/channel', valueType: 'productivity' },
          { name: 'Automated Purchase Order Generation', description: 'AI-generated purchase orders based on demand and inventory signals', valueType: 'productivity' },
          { name: 'Supplier Negotiation Support', description: 'AI-assisted analysis to support vendor negotiations and terms', valueType: 'procurement' }
        ]
      },
      {
        name: 'Supply Chain & Inventory Management',
        description: 'Logistics, warehousing, and inventory optimization',
        suggestedLoad: 22,
        aiUseCases: [
          { name: 'Inventory Optimization', description: 'AI-driven stock-level optimization across the network', valueType: 'productivity' },
          { name: 'Warehouse Robotics Coordination', description: 'AI coordination of warehouse robotics and pick paths', valueType: 'productivity' },
          { name: 'Delivery Route Optimization', description: 'AI-optimized last-mile delivery routing and scheduling', valueType: 'productivity' },
          { name: 'Supplier Risk Monitoring', description: 'AI-driven monitoring of supplier performance and disruption risk', valueType: 'procurement' }
        ]
      },
      {
        name: 'Store Operations',
        description: 'In-store labor, merchandising execution, and facilities',
        suggestedLoad: 20,
        aiUseCases: [
          { name: 'Labor Scheduling Optimization', description: 'AI-optimized store staff scheduling against footfall forecasts', valueType: 'productivity' },
          { name: 'Planogram Compliance Checking', description: 'Computer-vision auditing of shelf and display compliance', valueType: 'productivity' },
          { name: 'Self-Checkout Anomaly Detection', description: 'AI detection of scan-avoidance and errors at self-checkout', valueType: 'riskAvoidance' },
          { name: 'Store Energy Management', description: 'AI-driven optimization of in-store energy usage', valueType: 'productivity' }
        ]
      },
      {
        name: 'Customer Service & Support',
        description: 'Customer support, returns, and feedback handling',
        suggestedLoad: 12,
        aiUseCases: [
          { name: 'Virtual Shopping Assistant', description: 'AI assistant supporting associates with product/customer queries', valueType: 'productivity' },
          { name: 'Returns Processing Automation', description: 'AI-assisted classification and processing of returns', valueType: 'productivity' },
          { name: 'Customer Sentiment Analysis', description: 'AI analysis of reviews and feedback for sentiment trends', valueType: 'productivity' }
        ]
      },
      {
        name: 'Marketing & Promotions',
        description: 'Campaign planning, segmentation, and content',
        suggestedLoad: 10,
        aiUseCases: [
          { name: 'Promotion Effectiveness Analysis', description: 'AI-driven measurement of promotion and campaign ROI', valueType: 'productivity' },
          { name: 'Customer Segmentation', description: 'AI-based customer segmentation for targeted marketing', valueType: 'productivity' },
          { name: 'Content Generation for Campaigns', description: 'AI-assisted generation of marketing copy and creative variants', valueType: 'productivity' }
        ]
      },
      {
        name: 'E-commerce & Digital',
        description: 'Online storefront, catalog, and digital operations',
        suggestedLoad: 12,
        aiUseCases: [
          { name: 'Product Description Generation', description: 'AI-generated product descriptions and catalog content', valueType: 'productivity' },
          { name: 'Visual Search & Cataloging', description: 'AI-powered visual search and automated product cataloging', valueType: 'productivity' },
          { name: 'Fraud Detection in Online Orders', description: 'AI detection of payment and order fraud in e-commerce', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Loss Prevention',
        description: 'Shrink, theft, and fraud reduction across channels',
        suggestedLoad: 6,
        aiUseCases: [
          { name: 'Shrink & Theft Detection', description: 'Video-analytics-based detection of in-store theft and shrink', valueType: 'riskAvoidance' },
          { name: 'Employee Fraud Detection', description: 'AI detection of internal/employee fraud patterns', valueType: 'riskAvoidance' },
          { name: 'Return Fraud Detection', description: 'AI detection of fraudulent or abusive return patterns', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Pricing & Revenue Management',
        description: 'Price setting, markdowns, and margin management',
        suggestedLoad: 4,
        aiUseCases: [
          { name: 'Dynamic Pricing Optimization', description: 'AI-assisted price optimization support for pricing analysts', valueType: 'productivity' },
          { name: 'Markdown Optimization', description: 'AI-driven markdown timing and depth optimization', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'AI Personal Shopping Assistant', description: 'Customer-facing AI assistant for product discovery and styling' },
      { name: 'Dynamic Pricing Engine', description: 'Pricing-as-a-service offering for marketplace sellers or franchisees' },
      { name: 'Virtual Try-On / AR Fitting', description: 'AR/AI-powered virtual try-on for apparel and accessories' },
      { name: 'Personalized Loyalty & Offers Platform', description: 'AI-driven personalization engine for loyalty offers and rewards' }
    ]
  }
};

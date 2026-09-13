/* ============================================================
   AI Guide for Companies — Industry Templates
   Knowledge base of industry-specific activities & AI use cases
   ============================================================ */

const IndustryTemplates = {
  automotive: {
    name: 'Automotive',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M17 17m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M5 17H3v-6l2-5h9l4 5h1a2 2 0 0 1 2 2v4h-2m-4 0H9m-6-6h15m-6 0V6"/></svg>`,
    activities: [
      {
        name: 'SW Development',
        description: 'Software design, coding, and maintenance activities',
        aiUseCases: [
          { name: 'Coding Assistance', description: 'AI pair programming and code completion for faster development', valueType: 'productivity' },
          { name: 'Code Explanation & Documentation', description: 'Automated code understanding and documentation generation', valueType: 'productivity' },
          { name: 'Unit Test Generation', description: 'AI-generated unit tests from source code and requirements', valueType: 'productivity' },
          { name: 'Code Review Automation', description: 'AI-assisted code review for quality and security issues', valueType: 'productivity' },
          { name: 'Legacy Code Analysis', description: 'Understanding and modernizing legacy codebases with AI assistance', valueType: 'productivity' }
        ]
      },
      {
        name: 'Systems Engineering',
        description: 'System architecture, requirements, and interface definition',
        aiUseCases: [
          { name: 'Requirements Analysis', description: 'AI-assisted requirements completeness and consistency checking', valueType: 'productivity' },
          { name: 'Architecture Generation', description: 'AI-supported system architecture proposals and evaluation', valueType: 'productivity' },
          { name: 'Interface Specification', description: 'Automated interface documentation and compatibility checking', valueType: 'productivity' },
          { name: 'Impact Analysis', description: 'AI-driven change impact assessment across system components', valueType: 'productivity' }
        ]
      },
      {
        name: 'Verification & Validation',
        description: 'Testing, verification, and validation activities',
        aiUseCases: [
          { name: 'Test Specification Generation', description: 'AI-generated test cases from requirements and specifications', valueType: 'productivity' },
          { name: 'Test Result Analysis', description: 'Automated analysis and classification of test results', valueType: 'productivity' },
          { name: 'Requirements-to-Test Traceability', description: 'Automated traceability matrix generation and gap detection', valueType: 'productivity' },
          { name: 'Regression Test Selection', description: 'Intelligent selection of relevant regression tests based on changes', valueType: 'productivity' }
        ]
      },
      {
        name: 'Mechanical Design',
        description: 'Mechanical engineering design and CAD activities',
        aiUseCases: [
          { name: 'Generative Design', description: 'AI-optimized mechanical component design proposals', valueType: 'productivity' },
          { name: 'Design Rule Checking', description: 'Automated manufacturability and compliance verification', valueType: 'productivity' },
          { name: 'CAD Documentation', description: 'Automated generation of drawings and documentation from 3D models', valueType: 'productivity' }
        ]
      },
      {
        name: 'EE Development',
        description: 'Electrical/electronic hardware development and PCB design',
        aiUseCases: [
          { name: 'Circuit Design Assistance', description: 'AI-assisted schematic design and component selection', valueType: 'productivity' },
          { name: 'PCB Layout Optimization', description: 'AI-driven routing and placement optimization', valueType: 'productivity' },
          { name: 'Hardware Fault Prediction', description: 'AI-based reliability prediction and failure mode analysis', valueType: 'productivity' }
        ]
      },
      {
        name: 'Quality',
        description: 'Quality management, auditing, and non-conformance handling',
        aiUseCases: [
          { name: 'Defect Pattern Analysis', description: 'AI-driven root cause and pattern analysis of quality issues', valueType: 'productivity' },
          { name: 'Supplier Quality Prediction', description: 'Predictive quality assessment of supplier deliveries', valueType: 'procurement' },
          { name: 'Non-Conformance Classification', description: 'Automated categorization and routing of quality issues', valueType: 'productivity' }
        ]
      },
      {
        name: 'Purchasing',
        description: 'Procurement and supplier management',
        aiUseCases: [
          { name: 'Supplier Recommendation', description: 'AI-based supplier matching and recommendation', valueType: 'procurement' },
          { name: 'Contract Analysis', description: 'Automated extraction and risk analysis of contract terms', valueType: 'procurement' },
          { name: 'Spend Analysis', description: 'AI-driven spend categorization and savings identification', valueType: 'procurement' }
        ]
      },
      {
        name: 'Project Management',
        description: 'Project planning, tracking, and reporting',
        aiUseCases: [
          { name: 'Status Report Generation', description: 'Automated project status report creation from multiple sources', valueType: 'productivity' },
          { name: 'Risk Prediction', description: 'AI-driven early warning for schedule and budget risks', valueType: 'productivity' },
          { name: 'Meeting Summarization', description: 'Automated meeting minutes and action item extraction', valueType: 'productivity' }
        ]
      }
    ],
    productOpportunities: [
      { name: 'Predictive Maintenance', description: 'AI-based predictive failure detection for vehicles or components' },
      { name: 'Intelligent Diagnostics', description: 'AI-powered fault diagnosis and repair guidance' },
      { name: 'Driver Assistance', description: 'AI-enhanced ADAS features and autonomous driving capabilities' },
      { name: 'Voice / NLU Interface', description: 'Natural language vehicle interaction and voice commands' },
      { name: 'Personalization', description: 'AI-driven user experience personalization in vehicle systems' }
    ]
  },

  pharma: {
    name: 'Pharma',
    icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 2v4m0 12v4M4.93 4.93l2.83 2.83m8.48 8.48l2.83 2.83M2 12h4m12 0h4M4.93 19.07l2.83-2.83m8.48-8.48l2.83-2.83"/><circle cx="12" cy="12" r="4"/></svg>`,
    activities: [
      {
        name: 'Drug Discovery',
        description: 'Target identification, hit finding, and lead optimization',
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
        aiUseCases: [
          { name: 'Submission Document Generation', description: 'AI-assisted creation of regulatory submission documents', valueType: 'productivity' },
          { name: 'Regulatory Intelligence', description: 'Automated monitoring of regulatory changes and requirements', valueType: 'productivity' },
          { name: 'Compliance Checking', description: 'AI-driven verification of documentation compliance', valueType: 'productivity' }
        ]
      },
      {
        name: 'Manufacturing & Quality',
        description: 'Drug manufacturing processes and quality control',
        aiUseCases: [
          { name: 'Process Optimization', description: 'AI-optimized manufacturing process parameters', valueType: 'productivity' },
          { name: 'Quality Prediction', description: 'Predictive quality control using process data', valueType: 'productivity' },
          { name: 'Batch Record Review', description: 'Automated review and verification of batch records', valueType: 'productivity' }
        ]
      },
      {
        name: 'Medical Affairs',
        description: 'Scientific communications and medical information',
        aiUseCases: [
          { name: 'Medical Writing', description: 'AI-assisted creation of medical publications and reports', valueType: 'productivity' },
          { name: 'KOL Identification', description: 'AI-powered key opinion leader mapping and analysis', valueType: 'productivity' },
          { name: 'Medical Information Response', description: 'Automated drafting of medical information responses', valueType: 'productivity' }
        ]
      },
      {
        name: 'Pharmacovigilance',
        description: 'Drug safety monitoring and reporting',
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
    activities: [
      {
        name: 'Risk Management',
        description: 'Risk assessment, modeling, and monitoring',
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
        aiUseCases: [
          { name: 'KYC/AML Automation', description: 'AI-assisted know-your-customer and anti-money laundering checks', valueType: 'productivity' },
          { name: 'Regulatory Report Generation', description: 'Automated generation of regulatory reports', valueType: 'productivity' },
          { name: 'Transaction Monitoring', description: 'AI-driven suspicious transaction detection', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Trading & Investment',
        description: 'Trading operations and investment management',
        aiUseCases: [
          { name: 'Algorithmic Trading', description: 'AI-optimized trading strategies and execution', valueType: 'productivity' },
          { name: 'Portfolio Optimization', description: 'AI-driven portfolio construction and rebalancing', valueType: 'productivity' },
          { name: 'Market Sentiment Analysis', description: 'NLP-based analysis of market sentiment from news and social media', valueType: 'productivity' }
        ]
      },
      {
        name: 'Customer Service',
        description: 'Customer interactions, support, and relationship management',
        aiUseCases: [
          { name: 'Conversational Banking', description: 'AI chatbots for customer service and account management', valueType: 'productivity' },
          { name: 'Personalized Recommendations', description: 'AI-driven product and service recommendations', valueType: 'productivity' },
          { name: 'Churn Prediction', description: 'AI-based customer churn prediction and retention', valueType: 'productivity' }
        ]
      },
      {
        name: 'Operations',
        description: 'Back-office operations and process management',
        aiUseCases: [
          { name: 'Document Processing', description: 'Automated extraction and processing of financial documents', valueType: 'productivity' },
          { name: 'Reconciliation', description: 'AI-assisted transaction reconciliation and exception handling', valueType: 'productivity' },
          { name: 'Process Automation', description: 'Intelligent process automation for repetitive tasks', valueType: 'productivity' }
        ]
      },
      {
        name: 'Data & Analytics',
        description: 'Data management, analytics, and reporting',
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
    activities: [
      {
        name: 'Network Operations',
        description: 'Network monitoring, management, and optimization',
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
        aiUseCases: [
          { name: 'Virtual Assistant', description: 'AI chatbot for customer self-service and support', valueType: 'productivity' },
          { name: 'Churn Prevention', description: 'AI-driven customer churn prediction and proactive retention', valueType: 'productivity' },
          { name: 'Personalized Offers', description: 'AI-powered personalized product and plan recommendations', valueType: 'productivity' }
        ]
      },
      {
        name: 'Field Operations',
        description: 'Field technician dispatch and installation activities',
        aiUseCases: [
          { name: 'Dispatch Optimization', description: 'AI-optimized field technician scheduling and routing', valueType: 'productivity' },
          { name: 'First-Time Fix Rate', description: 'AI-assisted diagnosis to improve first-time resolution', valueType: 'productivity' }
        ]
      },
      {
        name: 'Revenue Management',
        description: 'Billing, pricing, and revenue assurance',
        aiUseCases: [
          { name: 'Dynamic Pricing', description: 'AI-driven dynamic pricing and plan optimization', valueType: 'productivity' },
          { name: 'Revenue Leakage Detection', description: 'AI-based identification of revenue leakage and billing errors', valueType: 'riskAvoidance' },
          { name: 'Fraud Detection', description: 'AI-powered telecom fraud detection and prevention', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'IT Operations',
        description: 'Internal IT systems and BSS/OSS management',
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
    activities: [
      {
        name: 'Claims Processing & Adjustment',
        description: 'Claim intake, adjustment, and settlement',
        aiUseCases: [
          { name: 'Claims Triage & Routing', description: 'AI-based routing of claims to the right adjuster or complexity tier', valueType: 'productivity' },
          { name: 'Damage Assessment from Photos/Video', description: 'AI vision-based repair cost estimation from submitted images', valueType: 'productivity' },
          { name: 'Claims Fraud Detection', description: 'AI-driven detection of fraudulent or inflated claims', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Underwriting',
        description: 'Risk assessment and policy pricing at point of sale',
        aiUseCases: [
          { name: 'Risk Scoring & Pricing Assistance', description: 'AI-assisted risk assessment and premium pricing for underwriters', valueType: 'productivity' },
          { name: 'Automated Underwriting for Simple Policies', description: 'Straight-through processing of low-risk policy applications', valueType: 'productivity' },
          { name: 'Document Extraction from Applications', description: 'AI extraction of structured data from submitted application forms', valueType: 'productivity' }
        ]
      },
      {
        name: 'Actuarial & Risk Modeling',
        description: 'Pricing models, reserving, and catastrophe modeling',
        aiUseCases: [
          { name: 'Predictive Loss Modeling', description: 'AI-accelerated iteration of actuarial loss models', valueType: 'productivity' },
          { name: 'Catastrophe Risk Simulation', description: 'AI-assisted scenario modeling for catastrophe exposure', valueType: 'productivity' }
        ]
      },
      {
        name: 'Fraud Investigation',
        description: 'Dedicated investigation of suspected fraud across claims and applications',
        aiUseCases: [
          { name: 'Claims Fraud Network Analysis', description: 'AI-driven detection of organized/collusive fraud rings across claims', valueType: 'riskAvoidance' },
          { name: 'Application Fraud Detection', description: 'AI detection of fraudulent policy applications at underwriting stage', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Customer Service',
        description: 'Policyholder support and retention',
        aiUseCases: [
          { name: 'Virtual Claims Assistant', description: 'AI chatbot for first notice of loss (FNOL) and claims status', valueType: 'productivity' },
          { name: 'Policy Q&A Chatbot', description: 'AI-powered self-service for policy and coverage questions', valueType: 'productivity' },
          { name: 'Churn Prediction & Retention', description: 'AI-based prediction of policy lapse/non-renewal risk', valueType: 'productivity' }
        ]
      },
      {
        name: 'Compliance & Regulatory',
        description: 'Regulatory compliance, filings, and financial crime controls',
        aiUseCases: [
          { name: 'Regulatory Filing Automation', description: 'AI-assisted preparation of regulatory filings and rate submissions', valueType: 'productivity' },
          { name: 'AML/Sanctions Screening', description: 'AI-driven anti-money-laundering and sanctions screening', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Distribution & Sales',
        description: 'Agent and broker channel support',
        aiUseCases: [
          { name: 'Lead Scoring for Agents', description: 'AI-based prioritization of sales leads for agents and brokers', valueType: 'productivity' },
          { name: 'Personalized Policy Recommendations', description: 'AI-assisted coverage recommendations for agents to offer customers', valueType: 'productivity' },
          { name: 'Cross-sell/Upsell Propensity Modeling', description: 'AI prediction of which customers are likely to buy additional coverage', valueType: 'productivity' }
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
    activities: [
      {
        name: 'Merchandising & Buying',
        description: 'Assortment planning, buying, and vendor management',
        aiUseCases: [
          { name: 'Demand Forecasting', description: 'AI-driven prediction of product-level demand', valueType: 'productivity' },
          { name: 'Assortment Planning', description: 'AI-assisted optimization of product assortment by store/channel', valueType: 'productivity' },
          { name: 'Supplier Negotiation Support', description: 'AI-assisted analysis to support vendor negotiations and terms', valueType: 'procurement' }
        ]
      },
      {
        name: 'Supply Chain & Inventory Management',
        description: 'Logistics, warehousing, and inventory optimization',
        aiUseCases: [
          { name: 'Inventory Optimization', description: 'AI-driven stock-level optimization across the network', valueType: 'productivity' },
          { name: 'Delivery Route Optimization', description: 'AI-optimized last-mile delivery routing and scheduling', valueType: 'productivity' },
          { name: 'Supplier Risk Monitoring', description: 'AI-driven monitoring of supplier performance and disruption risk', valueType: 'procurement' }
        ]
      },
      {
        name: 'Store Operations',
        description: 'In-store labor, merchandising execution, and facilities',
        aiUseCases: [
          { name: 'Labor Scheduling Optimization', description: 'AI-optimized store staff scheduling against footfall forecasts', valueType: 'productivity' },
          { name: 'Planogram Compliance Checking', description: 'Computer-vision auditing of shelf and display compliance', valueType: 'productivity' },
          { name: 'Self-Checkout Anomaly Detection', description: 'AI detection of scan-avoidance and errors at self-checkout', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Customer Service & Support',
        description: 'Customer support, returns, and feedback handling',
        aiUseCases: [
          { name: 'Virtual Shopping Assistant', description: 'AI assistant supporting associates with product/customer queries', valueType: 'productivity' },
          { name: 'Returns Processing Automation', description: 'AI-assisted classification and processing of returns', valueType: 'productivity' }
        ]
      },
      {
        name: 'Marketing & Promotions',
        description: 'Campaign planning, segmentation, and content',
        aiUseCases: [
          { name: 'Customer Segmentation', description: 'AI-based customer segmentation for targeted marketing', valueType: 'productivity' },
          { name: 'Content Generation for Campaigns', description: 'AI-assisted generation of marketing copy and creative variants', valueType: 'productivity' }
        ]
      },
      {
        name: 'E-commerce & Digital',
        description: 'Online storefront, catalog, and digital operations',
        aiUseCases: [
          { name: 'Product Description Generation', description: 'AI-generated product descriptions and catalog content', valueType: 'productivity' },
          { name: 'Visual Search & Cataloging', description: 'AI-powered visual search and automated product cataloging', valueType: 'productivity' },
          { name: 'Fraud Detection in Online Orders', description: 'AI detection of payment and order fraud in e-commerce', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Loss Prevention',
        description: 'Shrink, theft, and fraud reduction across channels',
        aiUseCases: [
          { name: 'Shrink & Theft Detection', description: 'Video-analytics-based detection of in-store theft and shrink', valueType: 'riskAvoidance' },
          { name: 'Return Fraud Detection', description: 'AI detection of fraudulent or abusive return patterns', valueType: 'riskAvoidance' }
        ]
      },
      {
        name: 'Pricing & Revenue Management',
        description: 'Price setting, markdowns, and margin management',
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

/* ============================================================
   AI Guide for Companies — EU AI Act Reference Content & Engine
   Ported from eu_act/index.html (Regulation (EU) 2024/1689).
   Pure data + classification logic — no DOM.
   ============================================================ */

const EUAI_PROHIBITED = [
  { id: "p_manip", title: "Subliminal, manipulative or deceptive techniques",
    desc: "Deploys techniques beyond a person's consciousness or purposefully manipulative/deceptive techniques that materially distort behaviour and cause (or are likely to cause) significant harm.",
    cite: "Art. 5(1)(a)" },
  { id: "p_vuln", title: "Exploiting vulnerabilities",
    desc: "Exploits vulnerabilities due to age, disability or a specific social/economic situation to distort behaviour in a way that causes significant harm.",
    cite: "Art. 5(1)(b)" },
  { id: "p_social", title: "Social scoring",
    desc: "Evaluates or classifies people over time based on social behaviour or personal characteristics, leading to detrimental or unfavourable treatment (in unrelated contexts or that is unjustified/disproportionate).",
    cite: "Art. 5(1)(c)" },
  { id: "p_predpol", title: "Predictive policing on profiling alone",
    desc: "Assesses or predicts the risk of a person committing a criminal offence based solely on profiling or personality traits.",
    cite: "Art. 5(1)(d)" },
  { id: "p_scrape", title: "Untargeted facial-image scraping",
    desc: "Creates or expands facial-recognition databases through untargeted scraping of facial images from the internet or CCTV footage.",
    cite: "Art. 5(1)(e)" },
  { id: "p_emotion", title: "Emotion recognition at work / in education",
    desc: "Infers emotions of people in the workplace or education institutions (except for medical or safety reasons).",
    cite: "Art. 5(1)(f)" },
  { id: "p_biocat", title: "Biometric categorisation of sensitive traits",
    desc: "Categorises people based on biometric data to infer race, political opinions, trade-union membership, religious/philosophical beliefs, sex life or sexual orientation.",
    cite: "Art. 5(1)(g)" },
  { id: "p_rbi", title: "Real-time remote biometric ID in public (law enforcement)",
    desc: "Real-time remote biometric identification in publicly accessible spaces for law-enforcement purposes (outside the narrow, authorised exceptions).",
    cite: "Art. 5(1)(h)" },
];

const EUAI_ANNEX_III = [
  { id: "h_bio", title: "Biometrics",
    desc: "Remote biometric identification, biometric categorisation by sensitive/protected attributes, or emotion recognition — where not otherwise prohibited.",
    cite: "Annex III(1)" },
  { id: "h_infra", title: "Critical infrastructure",
    desc: "Safety component in the management/operation of critical digital infrastructure, road traffic, or supply of water, gas, heating or electricity.",
    cite: "Annex III(2)" },
  { id: "h_edu", title: "Education & vocational training",
    desc: "Determines access/admission, evaluates learning outcomes, assesses the appropriate level of education, or monitors/detects prohibited behaviour during tests.",
    cite: "Annex III(3)" },
  { id: "h_work", title: "Employment & worker management",
    desc: "Used for recruitment/selection, or to make decisions on terms, promotion, termination, task allocation, or to monitor/evaluate performance and behaviour.",
    cite: "Annex III(4)" },
  { id: "h_services", title: "Access to essential services",
    desc: "Determines eligibility for public assistance/benefits, evaluates creditworthiness/credit scoring, risk-assessment & pricing for life/health insurance, or emergency call triage/dispatch.",
    cite: "Annex III(5)" },
  { id: "h_law", title: "Law enforcement",
    desc: "Victimisation risk, polygraphs, evidence-reliability evaluation, offending/re-offending risk, or profiling in the course of detection/investigation/prosecution.",
    cite: "Annex III(6)" },
  { id: "h_migration", title: "Migration, asylum & border control",
    desc: "Polygraphs, risk assessments of entrants, examination of asylum/visa/residence applications, or detection/recognition in migration management.",
    cite: "Annex III(7)" },
  { id: "h_justice", title: "Administration of justice & democratic processes",
    desc: "Assists a judicial authority in researching/interpreting facts and law, or is used to influence the outcome of elections/referenda or voting behaviour.",
    cite: "Annex III(8)" },
];

const EUAI_EXEMPTIONS = [
  { id: "e_narrow", title: "Performs a narrow procedural task",
    desc: "e.g. transforms unstructured data into structured data, classifies incoming documents into categories.", cite: "Art. 6(3)(a)" },
  { id: "e_improve", title: "Improves the result of a completed human activity",
    desc: "e.g. improves the language/style of a document a human already drafted.", cite: "Art. 6(3)(b)" },
  { id: "e_pattern", title: "Detects patterns / deviations, without replacing human review",
    desc: "Flags decision-making patterns or deviations from prior patterns and is not meant to replace or influence the human assessment without proper human review.", cite: "Art. 6(3)(c)" },
  { id: "e_prep", title: "Performs a preparatory task",
    desc: "Performs a preparatory task to an assessment relevant to an Annex III use case.", cite: "Art. 6(3)(d)" },
];

const EUAI_TRANSPARENCY = [
  { id: "t_chatbot", title: "Interacts directly with people",
    desc: "The system is intended to interact directly with natural persons (e.g. a chatbot or voice assistant).",
    cite: "Art. 50(1)", ob: "Inform users they are interacting with an AI system, unless it is obvious from the context." },
  { id: "t_genai", title: "Generates synthetic audio, image, video or text",
    desc: "A generative AI system that produces synthetic content.",
    cite: "Art. 50(2)", ob: "Mark outputs as artificially generated/manipulated in a machine-readable format." },
  { id: "t_emotion", title: "Emotion recognition or biometric categorisation",
    desc: "You operate an emotion-recognition or biometric-categorisation system (and it is not prohibited).",
    cite: "Art. 50(3)", ob: "Inform the natural persons exposed to the system about its operation." },
  { id: "t_deepfake", title: "Creates deepfakes",
    desc: "Generates or manipulates image, audio or video content that appreciably resembles real people/objects/places (a 'deep fake').",
    cite: "Art. 50(4)", ob: "Disclose that the content has been artificially generated or manipulated." },
  { id: "t_publictext", title: "Generates public-interest text",
    desc: "Generates or manipulates text published to inform the public on matters of public interest.",
    cite: "Art. 50(4)", ob: "Disclose that the text was artificially generated/manipulated (unless human-reviewed with editorial responsibility)." },
];

const EUAI_HIGH_RISK_OBLIGATIONS_PROVIDER = [
  "Establish a continuous risk-management system across the lifecycle (Art. 9).",
  "Apply data governance — relevant, representative, error-free training/validation/test data (Art. 10).",
  "Draw up and keep technical documentation (Art. 11 & Annex IV).",
  "Design for automatic logging / record-keeping of events (Art. 12).",
  "Ensure transparency and provide instructions for use to deployers (Art. 13).",
  "Enable effective human oversight (Art. 14).",
  "Ensure appropriate accuracy, robustness and cybersecurity (Art. 15).",
  "Put a quality-management system in place (Art. 17).",
  "Undergo the relevant conformity assessment and affix CE marking (Art. 43 & 48).",
  "Register the system in the EU database before placing on the market (Art. 49 & 71).",
  "Set up post-market monitoring and report serious incidents (Art. 72 & 73).",
];

const EUAI_HIGH_RISK_OBLIGATIONS_DEPLOYER = [
  "Use the system in accordance with the provider's instructions for use (Art. 26).",
  "Assign competent human oversight of the system (Art. 26).",
  "Ensure input data is relevant and sufficiently representative for the intended purpose (Art. 26).",
  "Monitor operation and suspend use / inform the provider on serious incidents or risks (Art. 26 & 72).",
  "Keep the automatically generated logs (Art. 26).",
  "Inform affected workers/representatives before putting a system into use at the workplace (Art. 26).",
  "Where required (public bodies / essential services), carry out a Fundamental Rights Impact Assessment (Art. 27).",
  "Comply with any GDPR data-protection impact assessment obligations.",
];

const EUAI_TIER_META = {
  prohibited: { label: "Prohibited", cls: "prohibited", badge: "badge--danger",
    blurb: "This practice appears to fall under Article 5 and is banned in the EU. It must not be placed on the market, put into service, or used." },
  high: { label: "High risk", cls: "high", badge: "badge--warning",
    blurb: "This use case appears to be a high-risk AI system. It is permitted, but subject to the full set of requirements in Chapter III before and during use." },
  limited: { label: "Limited risk", cls: "limited", badge: "badge--primary",
    blurb: "This use case is not high-risk, but transparency obligations under Article 50 apply." },
  minimal: { label: "Minimal risk", cls: "minimal", badge: "badge--success",
    blurb: "No specific obligations under the AI Act appear to apply. Voluntary codes of conduct are encouraged (Art. 95)." },
  "not-assessed": { label: "Not assessed", cls: "not-assessed", badge: "badge--neutral",
    blurb: "This item hasn't been run through the EU AI Act assessment wizard yet." },
};

// Wizard step list. The source tool's "meta" step (name/description/sector)
// is dropped — this wizard runs against an item that already has its own
// Name/Description, so re-asking would just duplicate existing fields.
const EUAI_STEPS = [
  { key: "role", label: "Your role & the model" },
  { key: "prohibited", label: "Step 1 · Prohibited practices (Art. 5)" },
  { key: "annexI", label: "Step 2 · Product safety (Annex I)" },
  { key: "annexIII", label: "Step 3 · High-risk areas (Annex III)" },
  { key: "exemptions", label: "Step 4 · High-risk exemptions (Art. 6(3))" },
  { key: "transparency", label: "Step 5 · Transparency (Art. 50)" },
];

/* ============================================================
   Classification engine — ported verbatim (logic unchanged)
   ============================================================ */
function classifyEUAI(a) {
  const why = [];
  const obligations = { provider: [], deployer: [], transparency: [], gpai: [] };
  let tier = "minimal";

  // 1. Prohibited
  const prohib = (a.prohibited || []).filter(Boolean);
  if (prohib.length) {
    tier = "prohibited";
    prohib.forEach(id => {
      const item = EUAI_PROHIBITED.find(p => p.id === id);
      if (item) why.push({ tier: "prohibited", title: item.title, cite: item.cite });
    });
  }

  // 2. High-risk (only evaluated if not already prohibited-only; a prohibited system still shows other flags)
  let isHigh = false;
  if (a.annexI) {
    isHigh = true;
    why.push({ tier: "high", title: "Safety component of a regulated product (or is such a product) requiring third-party conformity assessment", cite: "Art. 6(1) & Annex I" });
  }
  const annex3 = (a.annexIII || []).filter(Boolean);
  if (annex3.length) {
    const ex = (a.exemptions || []).filter(Boolean);
    // Exemption cannot apply if the system profiles natural persons
    const exemptApplies = ex.length > 0 && !a.profiling;
    annex3.forEach(id => {
      const item = EUAI_ANNEX_III.find(h => h.id === id);
      if (!item) return;
      if (exemptApplies) {
        why.push({ tier: "note", title: item.title + " — falls in Annex III but you indicated an Art. 6(3) exemption applies", cite: item.cite });
      } else {
        isHigh = true;
        why.push({ tier: "high", title: item.title, cite: item.cite });
      }
    });
    if (annex3.length && a.profiling && ex.length) {
      why.push({ tier: "high", title: "Exemption disallowed: the system performs profiling of natural persons, so it remains high-risk", cite: "Art. 6(3) last subpara." });
    }
  }

  if (isHigh && tier !== "prohibited") tier = "high";
  if (isHigh) {
    obligations.provider = EUAI_HIGH_RISK_OBLIGATIONS_PROVIDER;
    obligations.deployer = EUAI_HIGH_RISK_OBLIGATIONS_DEPLOYER;
  }

  // 3. Transparency (Art. 50) — orthogonal, can co-exist
  const trans = (a.transparency || []).filter(Boolean);
  trans.forEach(id => {
    const item = EUAI_TRANSPARENCY.find(t => t.id === id);
    if (item) {
      obligations.transparency.push(item.ob + "  (" + item.cite + ")");
      why.push({ tier: "limited", title: item.title, cite: item.cite });
    }
  });
  if (tier === "minimal" && trans.length) tier = "limited";

  // 3b. Built on a third-party GPAI model (informational — obligations stay with the model provider)
  if (a.usesThirdPartyGpai && !a.gpai) {
    why.push({ tier: "note", title: "Your system integrates a third-party GPAI model (e.g. GPT-5, Claude, Gemini). You are a downstream provider/deployer of an AI system — the GPAI model obligations (Chapter V) rest with the model's provider, who must supply you documentation to help you comply. If you substantially modify the model or place it on the market under your own name, you may become its provider (Art. 25).", cite: "Art. 25 · Art. 53(1)(b) · Recital 85" });
  }

  // 4. GPAI (you provide the model)
  if (a.gpai) {
    why.push({ tier: "gpai", title: "General-purpose AI model", cite: "Chapter V" });
    obligations.gpai = [
      "Draw up and maintain technical documentation of the model (Art. 53 & Annex XI).",
      "Provide information & documentation to downstream providers who integrate the model (Art. 53 & Annex XII).",
      "Put in place a policy to comply with EU copyright law (Art. 53).",
      "Publish a sufficiently detailed summary of the content used for training (Art. 53).",
    ];
    if (a.gpaiSystemic) {
      obligations.gpai.push(
        "Perform model evaluations, including adversarial testing (Art. 55).",
        "Assess and mitigate systemic risks at Union level (Art. 55).",
        "Track, document and report serious incidents to the AI Office (Art. 55).",
        "Ensure an adequate level of cybersecurity for the model and its infrastructure (Art. 55)."
      );
    }
  }

  return { tier, why, obligations };
}

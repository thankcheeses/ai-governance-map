// Canonical data layer for the AI Governance Map.
// Frameworks/obligations/timeline/heatmap/NHID content ported from the
// original static index.html; control definitions ported from the richer
// complianceData previously embedded in pages/GovernanceMap.tsx, merged with
// the status/automation fields from index.html's controls list (zipped by
// CCM domain order — both lists share the same 27-control sequence).

export interface Framework {
  slug: string;
  shortCode: 'EU' | 'ISO' | 'NIST' | 'CAISSI' | 'OECD' | 'SG' | 'OWASP' | 'CO' | 'HIPAA' | 'CA' | 'IL' | 'NY' | 'TX' | 'UT' | 'KR' | 'CN' | 'IN' | 'GDPR' | 'COE' | 'UNESCO' | 'FDA' | 'ONC' | 'WHO' | 'CHAI' | 'TCPA' | 'TN' | 'TFAIA' | 'AICM' | 'IEEE' | 'VN' | 'NHID'
    | 'KZ' | 'PE' | 'SV' | 'IT' | 'DE' | 'IE' | 'PL' | 'FI' | 'RAISE' | 'NYAC' | 'CA243' | 'CA1120' | 'ILWOPR' | 'IL315' | 'UTMH' | 'COCAI' | 'CT' | 'GA' | 'WA' | 'OR' | 'IA' | 'ID' | 'HI' | 'RI' | 'ME' | 'NV' | 'MD'
    | 'CA2905' | 'CA3030' | 'CA489' | 'CA316' | 'PA' | 'PA99' | 'AZ' | 'TX815' | 'NE' | 'INHB' | 'WA5395' | 'AL' | 'NYMIN' | 'CA1119';
  name: string;
  type: string;
  jurisdiction: string;
  version: string;
  coverage: number;
  summary: string;
}

export const FRAMEWORKS: Framework[] = [
  {
    slug: 'eu-ai-act', shortCode: 'EU', name: 'EU Artificial Intelligence Act',
    type: 'Regulation (Binding)', jurisdiction: 'EU', version: 'Regulation (EU) 2024/1689', coverage: 72,
    summary: 'Risk-based legal framework. Prohibited practices from Feb 2025 and GPAI rules from Aug 2025 are in force. Article 50 transparency has applied since 2 Aug 2026. Annex III high-risk application was deferred to 2 Dec 2027, and product-integrated high-risk to 2 Aug 2028, by Regulation (EU) 2026/1744.',
  },
  {
    slug: 'iso-iec-42001', shortCode: 'ISO', name: 'ISO/IEC 42001:2023',
    type: 'Standard (Voluntary)', jurisdiction: 'Global', version: '2023 Edition', coverage: 58,
    summary: 'AI management system standard — Clauses 4-10 cover context, leadership, planning, support, operation, evaluation, improvement.',
  },
  {
    slug: 'nist-ai-rmf', shortCode: 'NIST', name: 'NIST AI RMF 1.0',
    type: 'Framework (Voluntary)', jurisdiction: 'US / Global', version: '1.0 (Jan 2023)', coverage: 65,
    summary: 'Four-function risk framework: Govern · Map · Measure · Manage. Lifecycle-oriented and iterative.',
  },
  {
    slug: 'si-incident-key-practices', shortCode: 'CAISSI', name: 'Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation',
    type: 'Joint Agency Guidance (Voluntary)', jurisdiction: 'US / Global', version: 'PP-26-4396 · Ver 1.0 (16 Oct 2026)', coverage: 0,
    summary: 'Ten voluntary practices for managing "SI control incidents" — occurrences in which one or more agents take significant uninstructed actions that compromise the policies, controls or security measures an operator imposed to scope the task or keep human oversight. Published jointly by NIST CAISSI, NSA SISC and CISA and organised into five lifecycle stages (prepare, detect, respond, recover, report), with explicit NIST CSF 2.0 subcategory references throughout. Aimed at organisations training or evaluating highly capable agents on long-horizon tasks with limited supervision. Voluntary guidance only: it creates no legal obligation and carries its own disclaimer of endorsement. Coverage reads 0% because none of the 27 CCM controls in this register cites it yet — the practices govern incident management during training and evaluation, not CCM control domains.',
  },
  {
    slug: 'oecd-ai-principles', shortCode: 'OECD', name: 'OECD AI Principles',
    type: 'Principles (Voluntary)', jurisdiction: 'Global', version: '2019 / Updated 2024', coverage: 50,
    summary: '5 values-based principles + 5 policy recommendations. Human rights, transparency, robustness, accountability.',
  },
  {
    slug: 'singapore-model-ai-gov', shortCode: 'SG', name: 'Singapore Model AI Governance Framework',
    type: 'Framework (Voluntary)', jurisdiction: 'Singapore', version: 'Gen AI Framework, 2nd Ed. (2024)', coverage: 40,
    summary: 'IMDA/AIVerify guidance for traditional and generative AI — testing & assurance, content provenance, incident reporting, security.',
  },
  {
    slug: 'owasp-atlas', shortCode: 'OWASP', name: 'OWASP Top 10 for LLM Apps / MITRE ATLAS',
    type: 'Security Framework (Voluntary)', jurisdiction: 'Global', version: 'OWASP LLM 2025 · ATLAS v4', coverage: 45,
    summary: 'Application-security taxonomy for LLM-specific risks (prompt injection, insecure output handling) paired with MITRE ATLAS adversarial ML tactics/techniques.',
  },
  {
    slug: 'colorado-ai-act', shortCode: 'CO', name: 'Colorado AI Act (SB 26-189)',
    type: 'Regulation (Binding)', jurisdiction: 'Colorado, USA', version: 'SB 26-189 (repeals & replaces SB 24-205)', coverage: 35,
    summary: 'Enacted 14 May 2026, repealing and replacing SB 24-205 before that Act became operative. The operative regime is now a narrower ADMT (automated decision-making technology) transparency framework rather than the original high-risk / algorithmic-discrimination risk-management model. Substantive obligations begin 1 January 2027.',
  },
  {
    slug: 'hipaa-security-rule', shortCode: 'HIPAA', name: 'HIPAA Security Rule',
    type: 'Regulation (Binding)', jurisdiction: 'US', version: '45 CFR §164.312 (Technical Safeguards)', coverage: 30,
    summary: 'Binding US healthcare privacy law. Scoped here to the Technical Safeguards — access control, audit controls, integrity, authentication, and transmission security for systems that touch ePHI.',
  },
  {
    slug: 'california-ai-transparency-act', shortCode: 'CA', name: 'California AI Transparency Act (SB 942, as amended by SB 1000)',
    type: 'Regulation (Binding)', jurisdiction: 'California, USA', version: 'SB 942, as amended by SB 1000 (Ch. 861, Stats. 2026)', coverage: 32,
    summary: 'State-level binding law requiring covered GenAI providers to offer free AI-content detection tools and embed latent/visible disclosures in AI-generated image, video, and audio content. Amended by SB 1000, chaptered 30 September 2026 as Chapter 861, Statutes of 2026, which carried an urgency clause and so took effect immediately. SB 1000 amends Business and Professions Code sections 22757.1 to 22757.5 and adds section 22757.4.1; the substance of those amendments has not been read against the chaptered text, so treat the detail of the current duties as unverified here and read the code sections.',
  },
  {
    slug: 'california-tfaia', shortCode: 'TFAIA', name: 'California Transparency in Frontier Artificial Intelligence Act (SB 53)',
    type: 'Regulation (Binding)', jurisdiction: 'California, USA', version: 'Ch. 138, Stats. 2025 — BPC ch. 25.1 (§22757.10 et seq.)', coverage: 30,
    summary: 'Binding California statute for large developers of frontier AI models. Chaptered 29 September 2025 as Chapter 138, Statutes of 2025, adding Chapter 25.1 to the Business and Professions Code (sections 22757.10 to 22757.16), Government Code section 11546.8, and Chapter 5.1 to Part 3 of Division 2 of the Labor Code (section 1107). The bill carried no urgency clause, so California\u2019s default operative date applies and it has been in force since 1 January 2026. Scope is frontier-model developers above a size threshold \u2014 transparency and safety-framework publication, incident reporting, and whistleblower protection \u2014 and it is separate from the SB 942 content-marking regime above.',
  },
  {
    slug: 'illinois-hb3773', shortCode: 'IL', name: 'Illinois HB 3773 (AI in Employment)',
    type: 'Regulation (Binding)', jurisdiction: 'Illinois, USA', version: 'HB 3773 (amends Human Rights Act)', coverage: 28,
    summary: 'State-level binding law restricting employer use of AI in employment decisions where it has a discriminatory effect, and requiring notice when AI is used for that purpose.',
  },
  {
    slug: 'nyc-local-law-144', shortCode: 'NY', name: 'NYC Local Law 144 (Automated Employment Decision Tools)',
    type: 'Regulation (Binding)', jurisdiction: 'New York City, USA', version: 'Local Law 144 of 2021', coverage: 30,
    summary: 'Binding municipal law requiring an independent bias audit of automated employment decision tools within one year before use, public posting of audit results, and advance candidate notice.',
  },
  {
    slug: 'texas-traiga', shortCode: 'TX', name: 'Texas Responsible AI Governance Act (TRAIGA)',
    type: 'Regulation (Binding)', jurisdiction: 'Texas, USA', version: 'TRAIGA (HB 149)', coverage: 27,
    summary: 'State-level binding law prohibiting specified harmful AI uses (e.g. manipulation, unlawful discrimination) and imposing disclosure duties on state agencies and certain AI developers/deployers.',
  },
  {
    slug: 'utah-ai-policy-act', shortCode: 'UT', name: 'Utah Artificial Intelligence Policy Act',
    type: 'Regulation (Binding)', jurisdiction: 'Utah, USA', version: 'S.B. 149', coverage: 25,
    summary: 'State-level binding law requiring clear disclosure when generative AI is used in consumer interactions involving regulated professions, with disclosure obligations triggered upon consumer request or proactively in high-risk contexts.',
  },
  {
    slug: 'korea-ai-basic-act', shortCode: 'KR', name: 'South Korea AI Basic Act',
    type: 'Regulation (Binding)', jurisdiction: 'South Korea', version: 'In effect Jan 22, 2026', coverage: 24,
    summary: 'Binding national law requiring disclosure for high-impact and generative AI, risk management and human-oversight duties for high-impact AI operators, and a domestic-representative requirement for large foreign providers. A grace period defers most enforcement and fines through 2026 except for serious harms.',
  },
  {
    slug: 'china-genai-interim-measures', shortCode: 'CN', name: 'China Generative AI Services Interim Measures',
    type: 'Regulation (Binding)', jurisdiction: 'China', version: 'Effective Aug 15, 2023 (2025 labeling & standards additions)', coverage: 26,
    summary: 'Binding national rules for public-facing generative AI services: algorithm registration and security assessment with the Cyberspace Administration of China, content governance, and — from Sept 1, 2025 — mandatory AI-generated content labeling.',
  },
  {
    slug: 'india-it-rules-synthetic-media', shortCode: 'IN', name: 'India IT Rules Amendment, 2026 (Synthetic Media)',
    type: 'Regulation (Binding)', jurisdiction: 'India', version: 'G.S.R. 120(E), in force Feb 20, 2026', coverage: 20,
    summary: 'Binding amendment to the IT Rules 2021 (delegated under the IT Act, 2000) targeting AI-generated/synthetic content: mandatory labelling and provenance metadata, a 3-hour takedown duty for unlabeled synthetic media, and loss of intermediary safe-harbor for noncompliance.',
  },
  // ── International / EU normative layer (verified mid-2026; see docs/AI-GOVERNANCE-LIBRARY.md) ──
  {
    slug: 'gdpr', shortCode: 'GDPR', name: 'General Data Protection Regulation (EU 2016/679)',
    type: 'Regulation (Binding)', jurisdiction: 'EU', version: 'Regulation (EU) 2016/679, applicable 25 May 2018', coverage: 30,
    summary: 'Binding EU data-protection law with AI-relevant provisions: Art 22 restricts solely-automated decisions with legal/significant effects, and Arts 13–15 require meaningful information about the logic and consequences of automated processing. Enforced by DPAs with fines up to €20M or 4% of global turnover.',
  },
  {
    slug: 'coe-ai-convention', shortCode: 'COE', name: 'Council of Europe Framework Convention on AI (CETS 225)',
    type: 'Treaty (Binding)', jurisdiction: 'Council of Europe + signatories', version: 'CETS No. 225, opened for signature 5 Sep 2024; not yet in force', coverage: 18,
    summary: 'First international treaty on AI intended to be legally binding, not yet in force: two of the five ratifications it needs were recorded as of 13 Nov 2026. It requires Parties to ensure AI-lifecycle activities are consistent with human rights, democracy, and the rule of law. As a framework convention it binds ratifying states (implemented via national law) rather than regulating private actors directly.',
  },
  {
    slug: 'unesco-ai-ethics', shortCode: 'UNESCO', name: 'UNESCO Recommendation on the Ethics of AI',
    type: 'Recommendation (Voluntary)', jurisdiction: 'Global', version: 'Adopted 23 Nov 2021 by 193 member states', coverage: 22,
    summary: 'First global standard-setting instrument on AI ethics, adopted by all 193 UNESCO member states. Non-binding; states commit to implementing values (human rights/dignity, transparency, fairness, human oversight, sustainability) via national policy and tools like the Ethical Impact Assessment.',
  },
  // ── Healthcare & voice-AI sector (verified mid-2026; see docs/AI-GOVERNANCE-LIBRARY.md) ──
  {
    slug: 'fda-ai-pccp', shortCode: 'FDA', name: 'FDA AI-Enabled Device Software — PCCP Guidance',
    type: 'Guidance (Non-binding)', jurisdiction: 'US', version: 'Final guidance, originally issued 4 Dec 2024 (under FD&C Act §515C / FDORA 2022)', coverage: 20,
    summary: 'FDA final guidance on Predetermined Change Control Plans for AI-enabled medical device software: manufacturers can pre-specify and obtain authorization for future model changes. The guidance is non-binding but rests on binding statute (FD&C Act §515C).',
  },
  {
    slug: 'onc-hti-1-dsi', shortCode: 'ONC', name: 'ONC HTI-1 — Decision Support Intervention Transparency',
    type: 'Regulation (Binding)', jurisdiction: 'US', version: '89 FR 1192, effective 11 Mar 2024 (DSI compliance by 1 Jan 2025)', coverage: 25,
    summary: 'Binding HHS/ASTP-ONC rule requiring certified health IT to disclose "source attributes" for Decision Support Interventions — 31 attributes for Predictive DSIs (training data, fairness, validity, intended use) — and to implement intervention risk management practices.',
  },
  {
    slug: 'who-ai-health-lmm', shortCode: 'WHO', name: 'WHO Ethics & Governance of AI for Health (LMM Guidance)',
    type: 'Guidance (Non-binding)', jurisdiction: 'Global', version: 'Released 18 Jan 2024 (extends 2021 report)', coverage: 18,
    summary: 'Voluntary WHO guidance on large multi-modal models in health: identifies five health application areas and associated risks, with 40+ recommendations to governments, developers, and providers. No legal force.',
  },
  {
    slug: 'chai-assurance', shortCode: 'CHAI', name: 'Coalition for Health AI (CHAI) Assurance Standards',
    type: 'Framework (Voluntary)', jurisdiction: 'US', version: 'Assurance Standards Guide v1.0, 26 Jun 2024', coverage: 20,
    summary: 'Voluntary, consensus-based responsible-AI framework for healthcare from a multi-stakeholder non-profit: assurance standards across the AI lifecycle (usefulness, fairness, safety, transparency, privacy) plus reporting checklists. Not a regulation.',
  },
  {
    slug: 'tcpa-ai-voice', shortCode: 'TCPA', name: 'TCPA — FCC AI-Voice Declaratory Ruling',
    type: 'Regulation (Binding)', jurisdiction: 'US', version: 'FCC 24-17, effective 8 Feb 2024 (47 U.S.C. §227)', coverage: 22,
    summary: 'Binding FCC ruling confirming AI-generated/cloned voices are "artificial voice" under the TCPA, requiring prior express (written, for marketing) consent before such calls, with caller-identification and opt-out duties. Enforceable by the FCC, state AGs, and private plaintiffs.',
  },
  {
    slug: 'tn-elvis-act', shortCode: 'TN', name: 'Tennessee ELVIS Act (Voice & Likeness)',
    type: 'Regulation (Binding)', jurisdiction: 'US (Tennessee)', version: 'Public Chapter 2024, effective 1 Jul 2024', coverage: 18,
    summary: 'First US law to add "voice" to the right of publicity to target AI voice cloning/deepfakes. Prohibits unauthorized commercial use of a person\'s voice/likeness (incl. AI simulations) and distribution of tools whose primary purpose is unauthorized replication. Civil and criminal liability.',
  },
  // ── Control matrix (reference only — catalog text not reproduced; © CSA, non-commercial license) ──
  {
    slug: 'csa-aicm', shortCode: 'AICM', name: 'CSA AI Controls Matrix (AICM)',
    type: 'Control Matrix (Voluntary)', jurisdiction: 'Global', version: 'v1.1 — 247 control objectives / 18 domains (2025)', coverage: 28,
    summary: 'Cloud Security Alliance AI-specific control framework: 247 control objectives across 18 domains (CCM v4\'s 17 domains plus a new Model Security domain), cross-walked to ISO/IEC 42001, ISO/IEC 27001, NIST AI RMF + 600-1, EU AI Act, and BSI AIC4. Referenced here as the candidate control spine — the AICM catalog is © CSA under a non-commercial, no-redistribution license, so its control text is not reproduced in this open-source dataset.',
  },
  // ── Ethical engineering standard ──
  {
    slug: 'ieee-7000', shortCode: 'IEEE', name: 'IEEE 7000-2021 (Ethical System Design)',
    type: 'Standard (Voluntary)', jurisdiction: 'Global', version: 'IEEE Std 7000-2021 (Sept 2021)', coverage: 20,
    summary: 'International standard giving a model process for addressing ethical concerns during system design — eliciting stakeholder values and translating them into traceable ethical value requirements and design characteristics across the engineering lifecycle. Complements NIST AI RMF and ISO/IEC 42001 (which focus on risk and management systems) by operationalizing ethics at the requirements/design stage. Voluntary.',
  },
  // ── National binding AI statute (verified mid-2026) ──
  {
    slug: 'vietnam-ai-law', shortCode: 'VN', name: 'Vietnam Law on Artificial Intelligence (No. 134/2025/QH15)',
    type: 'Regulation (Binding)', jurisdiction: 'Vietnam', version: 'Law No. 134/2025/QH15, in force 1 Mar 2026', coverage: 22,
    summary: 'Binding, risk-based national AI statute applying to domestic and foreign entities across the AI lifecycle. Per the Government Portal\'s summary of the Law, high-risk AI is subject to impact assessment and a mandatory conformity assessment before use, AI interaction and AI-generated content must be identifiable and labelled, and listed acts are prohibited. The Law\'s own text was not read for this register, so penalties and transition periods are not stated here.',
  },
  // ── Researched Dec 2026: national, EU member-state and US state AI statutes ──
  {
    slug: "kazakhstan-ai-law", shortCode: "KZ", name: "Kazakhstan Law on Artificial Intelligence (No. 230-VIII ZRK)",
    type: 'Regulation (Binding)', jurisdiction: "Kazakhstan", version: "Law No. 230-VIII ZRK of 17 Nov 2025, in force 18 Jan 2026", coverage: 0,
    summary: "Comprehensive national AI statute. Owners and holders of AI systems must manage risk across the lifecycle, keep documentation and secure their systems; listed manipulative, discriminatory and non-consensual emotion-recognition uses are prohibited; and synthetic AI output may only be distributed with a machine-readable mark and a visible warning.",
  },
  {
    slug: "peru-ai-regulation", shortCode: "PE", name: "Peru AI Regulation (Supreme Decree 115-2025-PCM, under Law 31814)",
    type: 'Regulation (Binding)', jurisdiction: "Peru", version: "D.S. 115-2025-PCM, published 9 Sep 2025, in force 22 Jan 2026", coverage: 0,
    summary: "Regulation made under Law 31814. It prohibits listed AI uses (deceptive manipulation, unlawful mass surveillance, sensitive biometric inference, predictive policing by profiling) and requires private developers and implementers of high-risk AI to keep records, adopt governance policies, give advance transparency and keep trained human oversight, phased in by sector from September 2026 to 2029. It creates no AI-specific sanctions: enforcement runs through existing regulators.",
  },
  {
    slug: "el-salvador-ai-law", shortCode: "SV", name: "El Salvador Law on the Promotion of AI and Technologies (D.L. 234)",
    type: 'Regulation (Binding)', jurisdiction: "El Salvador", version: "Decreto Legislativo 234, D.O. 3 Mar 2025, in force 11 Mar 2025", coverage: 0,
    summary: "Mainly a promotional statute that creates a National AI Agency and register. Its direct duty on businesses: anyone using AI commercially, or to give access to rights or services, must tell users whether a decision was taken or driven by AI. No specific sanction for breach was found.",
  },
  {
    slug: "italy-ai-law", shortCode: "IT", name: "Italy Law No. 132/2025 on Artificial Intelligence",
    type: 'Regulation (Binding)', jurisdiction: "Italy (EU member state)", version: "Legge 23 settembre 2025, n. 132, in force 10 Oct 2025", coverage: 0,
    summary: "Italian national AI framework law that sits on top of the EU AI Act. It covers AI use in healthcare, employment, the professions and public administration, adds criminal provisions on harmful AI-generated content, and delegates further rules to Government; Legislative Decree 179/2026 designates the national market surveillance authorities.",
  },
  {
    slug: "germany-ki-mig", shortCode: "DE", name: "Germany AI Market Surveillance and Innovation Act (KI-MIG)",
    type: 'Regulation (Binding)', jurisdiction: "Germany (EU member state)", version: "BGBl. 2026 I Nr. 223, in force 29 Jul 2026", coverage: 0,
    summary: "Implements the EU AI Act in Germany: the Bundesnetzagentur is the central market surveillance authority, with sectoral regulators such as BaFin, a coordination centre, at least one AI regulatory sandbox and national fine procedures. It adds enforcement machinery rather than new duties beyond the AI Act.",
  },
  {
    slug: "ireland-ai-act-2026", shortCode: "IE", name: "Ireland Regulation of Artificial Intelligence Act 2026",
    type: 'Regulation (Binding)', jurisdiction: "Ireland (EU member state)", version: "Act No. 31 of 2026, commenced 31 Jul 2026 (S.I. 403/2026)", coverage: 0,
    summary: "Gives domestic effect to the EU AI Act, creating the AI Office of Ireland to coordinate the sectoral market surveillance authorities and giving them administrative sanction powers.",
  },
  {
    slug: "poland-ai-systems-act", shortCode: "PL", name: "Poland Act on Artificial Intelligence Systems",
    type: 'Regulation (Binding)', jurisdiction: "Poland (EU member state)", version: "Act of 3 Jul 2026, Dz.U. 2026 poz. 1003; supervision chapters from 28 Oct 2026", coverage: 0,
    summary: "Implements the EU AI Act in Poland, creating the Commission for the Development and Security of AI (KRiBSI) as market surveillance authority, with complaint and sandbox procedures.",
  },
  {
    slug: "finland-ai-supervision", shortCode: "FI", name: "Finland Act on the Supervision of Certain AI Systems (1377/2025)",
    type: 'Regulation (Binding)', jurisdiction: "Finland (EU member state)", version: "Act 1377/2025, in force 1 Jan 2026", coverage: 0,
    summary: "Sets decentralised national supervision of the EU AI Act, giving existing market surveillance authorities enforcement and penalty powers.",
  },
  {
    slug: "ny-raise-act", shortCode: "RAISE", name: "New York RAISE Act (frontier AI models)",
    type: 'Regulation (Binding)', jurisdiction: "New York, USA", version: "L.2025 ch. 699, amended by L.2026 ch. 96; duties from 1 Jan 2027", coverage: 0,
    summary: "Developers of frontier models (trained with more than 10^26 operations) must publish transparency information; large frontier developers must also adopt and publish a safety framework and report safety incidents to a state oversight office. Enforced by the Attorney General.",
  },
  {
    slug: "ny-ai-companion-models", shortCode: "NYAC", name: "New York AI Companion Models law (GBL art. 47)",
    type: 'Regulation (Binding)', jurisdiction: "New York, USA", version: "N.Y. Gen. Bus. Law §§1700-1704 (FY2026 budget, Part U)", coverage: 0,
    summary: "Operators of AI companions must keep a protocol to detect suicidal ideation and self-harm and refer users to crisis services, and must tell users they are not talking to a human at the start and at least every three hours. Enforced by the Attorney General.",
  },
  {
    slug: "ca-sb-243", shortCode: "CA243", name: "California SB 243 (companion chatbots)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Stats. 2025, ch. 677, in force 1 Jan 2026", coverage: 0,
    summary: "Operators of companion chatbots must disclose that the chatbot is not human, and publish a suicide and self-harm prevention protocol. SB 1119 (Adam's Law, 2026) removes SB 243's known-minor duties and replaces them with its own child-safety regime. Annual reporting to the Office of Suicide Prevention starts 1 Jul 2027; there is a private right of action.",
  },
  {
    slug: "ny-ai-companion-minors", shortCode: "NYMIN", name: "New York unsafe AI companion features for minors (GBL art. 48)",
    type: 'Regulation (Binding)', jurisdiction: "New York, USA", version: "S9051-B / A10379-C (2025-26), signed by the Governor; in force 1 Jan 2027", coverage: 0,
    summary: "Operators of AI companions may not offer features the law treats as unsafe for minors (such as sexually explicit interactions or design that simulates a relationship) to users unless they have determined, using permitted age-assurance methods, that the user is not a minor. Enforced by the Attorney General, who may make rules.",
  },
  {
    slug: "ca-sb-1119", shortCode: "CA1119", name: "California SB 1119, Adam's Law (companion chatbots: children's safety)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Stats. 2026, ch. 190 (Bus. & Prof. Code §§21810-21818); duties from 1 Jul 2027", coverage: 0,
    summary: "Operators of companion chatbots must assess the age of users, run and document a child-safety risk assessment before launching or substantially changing a chatbot, and for child users apply crisis protocols, parent-only default settings (memory and push notifications off, one hour per session, two hours a day), recurring AI disclosures and limits on harmful outputs, advertising and data use. Independent child-safety audits follow. Public prosecutors and harmed children can sue.",
  },
  {
    slug: "ca-sb-1120", shortCode: "CA1120", name: "California SB 1120 (AI in health-plan utilization review)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Stats. 2024, ch. 879, in force 1 Jan 2025", coverage: 0,
    summary: "Health plans and insurers that use AI or algorithmic tools in utilization review must meet fairness, transparency and oversight standards, and only a licensed clinician may deny, delay or modify care on medical-necessity grounds.",
  },
  {
    slug: "il-wopr-act", shortCode: "ILWOPR", name: "Illinois Wellness and Oversight for Psychological Resources Act (HB 1806)",
    type: 'Regulation (Binding)', jurisdiction: "Illinois, USA", version: "Public Act 104-0054 (2025)", coverage: 0,
    summary: "Therapy or psychotherapy may not be provided or advertised through AI unless a licensed professional conducts it; licensed professionals may use AI only for administrative and supplementary support.",
  },
  {
    slug: "il-ai-safety-measures-act", shortCode: "IL315", name: "Illinois Artificial Intelligence Safety Measures Act (SB 315)",
    type: 'Regulation (Binding)', jurisdiction: "Illinois, USA", version: "Public Act 104-0538, in force 1 Jan 2027", coverage: 0,
    summary: "Large frontier developers must publish and follow a frontier AI framework, update it annually and report critical safety incidents; whistleblowers are protected. Enforced by Attorney General civil penalties.",
  },
  {
    slug: "utah-hb-452", shortCode: "UTMH", name: "Utah HB 452 (mental health chatbots)",
    type: 'Regulation (Binding)', jurisdiction: "Utah, USA", version: "Laws of Utah 2025, ch. 269 (Utah Code 13-72a), in force 7 May 2025", coverage: 0,
    summary: "Suppliers of mental health chatbots must disclose that the chatbot is AI and may not sell or share Utah users' identifiable health information or input; advertising inside conversations is restricted.",
  },
  {
    slug: "colorado-hb26-1263", shortCode: "COCAI", name: "Colorado HB 26-1263 (conversational AI services)",
    type: 'Regulation (Binding)', jurisdiction: "Colorado, USA", version: "Session Laws 2026, ch. 208", coverage: 0,
    summary: "Operators of conversational AI services must disclose that the service is AI, keep a suicide and self-harm protocol and report on it to the Attorney General, and give known minors age estimation, parental tools and content safeguards.",
  },
  {
    slug: "connecticut-pa-26-15", shortCode: "CT", name: "Connecticut Public Act 26-15 (AI companions and automated employment decisions)",
    type: 'Regulation (Binding)', jurisdiction: "Connecticut, USA", version: "Public Act 26-15 (SB 5), approved 27 May 2026", coverage: 0,
    summary: "Operators of AI companions must keep crisis-detection protocols, give recurring non-human disclosures and protect minors (from 1 Jan 2027). Deployers of automated employment decision technology must notify employees and applicants (tools deployed from 1 Oct 2027). Enforced by the Attorney General.",
  },
  {
    slug: "georgia-sb-540", shortCode: "GA", name: "Georgia SB 540 (AI companion chatbots)",
    type: 'Regulation (Binding)', jurisdiction: "Georgia, USA", version: "Act 518 (2026), in force 1 Jul 2027", coverage: 0,
    summary: "Operators of AI companion chatbots must disclose that the service is AI, verify age where required, limit features for minors and keep crisis-response protocols. Enforced by the Attorney General.",
  },
  {
    slug: "washington-hb-2225", shortCode: "WA", name: "Washington HB 2225 (AI companion chatbots)",
    type: 'Regulation (Binding)', jurisdiction: "Washington, USA", version: "Laws of 2026, ch. 168 (RCW 19.440), in force 1 Jan 2027", coverage: 0,
    summary: "Operators of AI companion chatbots must give recurring non-human disclosures and keep crisis protocols, and must not use manipulative engagement techniques; extra safeguards apply to minors. Attorney General enforcement and a private right of action.",
  },
  {
    slug: "oregon-sb-1546", shortCode: "OR", name: "Oregon SB 1546 (AI companions)",
    type: 'Regulation (Binding)', jurisdiction: "Oregon, USA", version: "Oregon Laws 2026, ch. 85", coverage: 0,
    summary: "Operators of AI companions must give non-human notices, keep a suicide and self-harm protocol with crisis referrals, and publish an annual report on referrals; private right of action.",
  },
  {
    slug: "iowa-sf-2417", shortCode: "IA", name: "Iowa SF 2417 (conversational AI services)",
    type: 'Regulation (Binding)', jurisdiction: "Iowa, USA", version: "2026 Iowa Acts, ch. 1068; duties apply from 1 Jul 2027", coverage: 0,
    summary: "Operators of conversational AI services must give recurring AI disclosures, protect minors and keep crisis-response protocols. Enforced by Attorney General civil penalties.",
  },
  {
    slug: "idaho-s-1297", shortCode: "ID", name: "Idaho Conversational AI Safety Act (S 1297)",
    type: 'Regulation (Binding)', jurisdiction: "Idaho, USA", version: "2026 Idaho Sess. Laws (Idaho Code Title 48, ch. 21), in force 1 Jul 2027", coverage: 0,
    summary: "Operators of conversational AI services must meet disclosure requirements, protect minors and keep crisis-response protocols. Enforced by the Attorney General.",
  },
  {
    slug: "hawaii-act-248", shortCode: "HI", name: "Hawaii Act 248 (2026) on AI companions",
    type: 'Regulation (Binding)', jurisdiction: "Hawaii, USA", version: "Act 248 (2026), SB 3001", coverage: 0,
    summary: "Operators of AI companions and conversational AI services must make disclosures, keep suicide and self-harm response protocols and report annually to the Department of Health. Violations are unfair or deceptive practices.",
  },
  {
    slug: "rhode-island-ch-376", shortCode: "RI", name: "Rhode Island AI Companion Models law",
    type: 'Regulation (Binding)', jurisdiction: "Rhode Island, USA", version: "P.L. 2026, ch. 376 (R.I. Gen. Laws ch. 6-64)", coverage: 0,
    summary: "An AI companion may not be offered without protocols for suicidal ideation and self-harm, and operators must give recurring non-human notifications. Enforced by the Attorney General as a deceptive trade practice.",
  },
  {
    slug: "maine-chatbot-disclosure", shortCode: "ME", name: "Maine AI chatbot disclosure law (LD 1727)",
    type: 'Regulation (Binding)', jurisdiction: "Maine, USA", version: "P.L. 2025, ch. 294 (10 M.R.S. §1500-DD)", coverage: 0,
    summary: "A business may not use an AI chatbot in trade or commerce in a way that could make a reasonable consumer think they are dealing with a human unless it clearly discloses that they are not. Violations are unfair trade practices.",
  },
  {
    slug: "nevada-ab-406", shortCode: "NV", name: "Nevada AB 406 (AI in mental and behavioral health care)",
    type: 'Regulation (Binding)', jurisdiction: "Nevada, USA", version: "2025 Statutes of Nevada (NRS ch. 433 and 629), in force 1 Jul 2025", coverage: 0,
    summary: "AI providers may not offer, or claim to offer, an AI system that performs professional mental or behavioral health care in Nevada; licensed providers may use AI only for administrative support and must review its output.",
  },
  {
    slug: "maryland-hb-820", shortCode: "MD", name: "Maryland HB 820 (AI in health-insurance utilization review)",
    type: 'Regulation (Binding)', jurisdiction: "Maryland, USA", version: "2025 Md. Laws ch. 747, in force 1 Oct 2025", coverage: 0,
    summary: "Carriers, PBMs and private review agents that use AI in utilization review must meet statutory standards, and carriers must report quarterly whether AI was used in adverse decisions.",
  },
  {
    slug: "ca-ab-2905", shortCode: "CA2905", name: "California AB 2905 (AI voices in robocalls)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Ch. 316, Stats. 2024; Pub. Util. Code §2874; effective 1 Jan 2025", coverage: 0,
    summary: "Amends California’s automatic dialing-announcing device law. The live opening announcement that must precede a prerecorded message now also has to tell the person called if the message uses an artificial voice, meaning one generated or significantly altered using AI.",
  },
  {
    slug: "ca-ab-3030", shortCode: "CA3030", name: "California AB 3030 (generative AI in patient communications)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Health & Safety Code §1339.75; effective 1 Jan 2025", coverage: 0,
    summary: "Health facilities, clinics and physician offices that use generative AI to write or voice patient communications about clinical information must include an AI disclaimer and say how to reach a human. On calls, the disclaimer is spoken at the start and at the end. Messages read and reviewed by a licensed provider are exempt, and scheduling, billing and other administrative matters are outside it.",
  },
  {
    slug: "ca-ab-489", shortCode: "CA489", name: "California AB 489 (AI posing as licensed health professionals)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Chaptered 11 Oct 2025; Bus. & Prof. Code §§4999.8–4999.9; operative 1 Jan 2026", coverage: 0,
    summary: "An AI or generative AI system may not use terms, letters or phrases, in its advertising or in how it works, that indicate or imply its care or advice comes from a licensed health professional. Each licensing board enforces it against whoever develops or deploys the system.",
  },
  {
    slug: "ca-ab-316", shortCode: "CA316", name: "California AB 316 (no “the AI did it” defense)",
    type: 'Regulation (Binding)', jurisdiction: "California, USA", version: "Ch. 672, Stats. 2025; Civ. Code §1714.46; operative 1 Jan 2026", coverage: 0,
    summary: "In a civil action over harm allegedly caused by AI, a defendant who developed, modified or used it may not argue that the AI acted autonomously. It removes a defense; it does not create a new duty.",
  },
  {
    slug: "pa-act-47-2026", shortCode: "PA", name: "Pennsylvania Act 47 of 2026 (robocalls and synthetic messaging)",
    type: 'Regulation (Binding)', jurisdiction: "Pennsylvania, USA", version: "SB 992, approved 20 Jul 2026; amends the Telemarketer Registration Act; effective after 90 days", coverage: 0,
    summary: "Rewrites the state telemarketing law. A robocall now covers calls that deliver prerecorded or artificial-voice messages, robocalls need the called party’s prior express written consent, and using synthetic or computer-generated messaging to defraud, deceive or mislead a subscriber is unlawful.",
  },
  {
    slug: "pa-ai-deceptive-advertising", shortCode: "PA99", name: "Pennsylvania Artificial Intelligence Deceptive Advertising Act (Act 99 of 2026)",
    type: 'Regulation (Binding)', jurisdiction: "Pennsylvania, USA", version: "SB 806, approved 22 Oct 2026; effective after 60 days (21 Dec 2026)", coverage: 0,
    summary: "An advertiser may not run an ad that uses AI-generated or significantly AI-modified content, audio included, in a way that creates a false impression about what is advertised, unless it clearly discloses the AI. Spoken disclosures must be loud and slow enough to hear and understand. Fiction, parody and text-only content are excepted.",
  },
  {
    slug: "az-sb-1295", shortCode: "AZ", name: "Arizona SB 1295 (fraudulent computer-generated voices)",
    type: 'Regulation (Binding)', jurisdiction: "Arizona, USA", version: "Laws 2025, ch. 184; A.R.S. §13-2006", coverage: 0,
    summary: "Makes it criminal impersonation to use a computer-generated voice recording, image or video of another person with intent to defraud.",
  },
  {
    slug: "tx-sb-815", shortCode: "TX815", name: "Texas SB 815 (AI in utilization review)",
    type: 'Regulation (Binding)', jurisdiction: "Texas, USA", version: "89th Leg. (R) 2025; Ins. Code §4201.156; effective 1 Sep 2025", coverage: 0,
    summary: "A utilization review agent may not use an automated decision system to make, wholly or partly, an adverse determination. The Department of Insurance may audit how an agent uses such systems.",
  },
  {
    slug: "ne-lb-77", shortCode: "NE", name: "Nebraska LB 77 (AI in prior authorization)",
    type: 'Regulation (Binding)', jurisdiction: "Nebraska, USA", version: "Ensuring Transparency in Prior Authorization Act; signed 4 Jun 2025; effective 1 Jan 2026", coverage: 0,
    summary: "AI output may not be the sole basis for denying, delaying or modifying health care services on medical-necessity grounds, and AI use in utilization review must be disclosed.",
  },
  {
    slug: "in-hb-1271", shortCode: "INHB", name: "Indiana HB 1271 (AI in claims and downcoding)",
    type: 'Regulation (Binding)', jurisdiction: "Indiana, USA", version: "P.L. 88-2026; effective 1 Jul 2026", coverage: 0,
    summary: "Insurers may not use AI as the sole basis to downcode a claim without human review of the medical record, and must disclose AI use in prior-authorization adverse determinations and downcoding.",
  },
  {
    slug: "wa-sb-5395", shortCode: "WA5395", name: "Washington SB 5395 (AI in prior authorization)",
    type: 'Regulation (Binding)', jurisdiction: "Washington, USA", version: "Laws of 2026, ch. 157; effective 11 Jun 2026, two sections from 1 Jan 2027", coverage: 0,
    summary: "AI may not be the sole means of denying, delaying or modifying health care services, and medical-necessity denials need review by a licensed provider.",
  },
  {
    slug: "al-sb-63", shortCode: "AL", name: "Alabama SB 63 (AI in utilization review)",
    type: 'Regulation (Binding)', jurisdiction: "Alabama, USA", version: "Act 2026-589; effective 1 Oct 2026", coverage: 0,
    summary: "A licensed physician or other qualified professional who can evaluate any AI recommendation must make medical-necessity denials of prior authorization, and plans must disclose AI use in utilization review.",
  },
  {
    slug: 'nhid-clinical', shortCode: 'NHID', name: 'NHID-Clinical v1.3',
    type: 'Reference Implementation (Voluntary)', jurisdiction: 'Healthcare voice / Global', version: 'v1.3 — public comment NIST-2025-0035-0026', coverage: 0,
    summary: 'Open behavioral baseline for AI voice agents on B2B healthcare payer–provider administrative calls — identity disclosure before any protected data, no claim of human status, human handoff on request, and an audit trace. Scope is administrative calls only: patient-facing calls and clinical decision support are expressly out of scope. A voluntary, testable proposal (CC BY 4.0) — not law, not an official standard, not a certification, and not a general healthcare AI mandate. Reference-implementation, evaluation and audit-event work has continued past the published v1.3 baseline; v1.3 remains the citable public-comment artifact. Orthogonal to CCM: it governs voice-channel behavior, not CCM control domains. Conflict of interest: authored by the same person who built this register, disclosed here and at the top of its panel rather than in a footnote. Listed here as one framework among the rest, not first, and its reference module is off by default. Coverage reads 0%: none of the register\u2019s 27 controls maps to any of its five v1.3 controls by code; two cite its Layer 3 authentication layer, which is not one of the five. It previously read 100% only because its own module supplied its own controls.',
  },
];

// ---------------------------------------------------------------------------
// Provenance layer
//
// A compliance date is only as good as the document behind it. Every dated row
// may carry a SourceRef naming what it was taken from. `tier` classifies the
// *document cited* — not how carefully it was read — and `checked` records when
// the row was last reconciled against it. Rows with no SourceRef render as
// "no source recorded" rather than inheriting the credibility of the sourced
// ones, so the coverage figures below are deliberately unflattering: an
// unsourced row is a known gap, not a silent assumption.
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Topic tags: a second way into the register.
//
// A reader building an AI voice agent does not think in jurisdictions first.
// They think "what rules reach a phone call made by a machine?". Tags answer
// that across every jurisdiction at once, without a second hand-kept list of
// laws: a tag only points at instruments the register already carries.
//
// A tag means the instrument's text reaches that kind of system. It does not
// mean the instrument applies to a given deployment; that turns on facts this
// map does not have.
// ---------------------------------------------------------------------------

export type FrameworkTag = 'voice' | 'payer';

export const FRAMEWORK_TAG_LABEL: Record<FrameworkTag, string> = {
  voice: 'Voice AI',
  payer: 'Payer AI',
};

export const FRAMEWORK_TAG_DESCRIPTION: Record<FrameworkTag, string> = {
  voice: 'Its text reaches AI voices on calls: consent, disclosure, voice cloning or AI posing as a person.',
  payer: 'Its text reaches health insurers using AI in claims, prior authorization or utilization review.',
};

/** Words a reader might search with, per tag. */
export const FRAMEWORK_TAG_TERMS: Record<FrameworkTag, string[]> = {
  voice: ['voice', 'voice ai', 'voice agent', 'robocall', 'phone call', 'calls', 'caller', 'telemarketing', 'voice clone', 'deepfake audio'],
  payer: ['payer', 'prior auth', 'prior authorization', 'utilization review', 'claims denial', 'health insurer', 'insurer ai'],
};

export const FRAMEWORK_TAGS: Record<string, FrameworkTag[]> = {
  'tcpa-ai-voice': ['voice'],
  'tn-elvis-act': ['voice'],
  'eu-ai-act': ['voice'],
  'utah-ai-policy-act': ['voice'],
  'china-genai-interim-measures': ['voice'],
  'ca-ab-2905': ['voice'],
  'ca-ab-3030': ['voice'],
  'ca-ab-489': ['voice'],
  'pa-act-47-2026': ['voice'],
  'pa-ai-deceptive-advertising': ['voice'],
  'az-sb-1295': ['voice'],
  'ca-sb-1120': ['payer'],
  'maryland-hb-820': ['payer'],
  'tx-sb-815': ['payer'],
  'ne-lb-77': ['payer'],
  'in-hb-1271': ['payer'],
  'wa-sb-5395': ['payer'],
  'al-sb-63': ['payer'],
};

export const frameworkTags = (slug: string): FrameworkTag[] => FRAMEWORK_TAGS[slug] ?? [];

export type EvidenceTier = 'primary' | 'official-guidance' | 'secondary';

export interface SourceRef {
  /** Class of the cited document, not a judgement about how it was verified. */
  tier: EvidenceTier;
  /** Full legal or documentary citation, written out. */
  citation: string;
  /** Specific article/section the row rests on, where one applies. */
  provision?: string;
  /** Official landing page for the cited document, when a public one exists. */
  url?: string;
  /** ISO date this row was last reconciled against the cited document. */
  checked: string;
  /** Caveats — above all, when the row rests on a summary of the text. */
  note?: string;
}

export const EVIDENCE_TIER_LABEL: Record<EvidenceTier, string> = {
  primary: 'Primary text',
  'official-guidance': 'Official guidance',
  secondary: 'Secondary report',
};

export const EVIDENCE_TIER_DESCRIPTION: Record<EvidenceTier, string> = {
  primary: 'The enacted legal instrument itself (Official Journal, statute book).',
  'official-guidance': 'Published by the regulator or enforcing authority, but not the law.',
  secondary: 'Law-firm notes, trade press or other third-party reporting.',
};

const OJ_AI_ACT = 'https://eur-lex.europa.eu/eli/reg/2024/1689/oj';
const EC_ART50_FAQ = 'https://digital-strategy.ec.europa.eu/en/faqs/transparency-obligations-under-article-50-ai-act';
const OMNIBUS_RECONCILED =
  'Deferral dates reconciled against Commission guidance and legal commentary on Regulation (EU) 2026/1744; the Official Journal text was not re-read for this row.';

export interface Obligation {
  id: string;
  title: string;
  framework: Framework['shortCode'];
  topic: string;
  type: 'mandatory' | 'recommended';
  effective: string;
  severity: 'critical' | 'high' | 'medium';
  summary: string;
  source?: SourceRef;
}

export const OBLIGATIONS: Obligation[] = [
  // In force since 2026-08-02 (EU AI Act Art. 50 transparency obligations applicable).
  { id: 'obl1', title: 'Disclose AI interaction at first contact', framework: 'EU', topic: 'Transparency', type: 'mandatory', effective: '2026-08-02', severity: 'high', summary: 'In force since 2 Aug 2026. Art. 50 transparency: providers must ensure people are informed they are interacting with an AI system unless it is obvious to a reasonably well-informed person, and AI-generated content must be marked machine-readably.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689 (AI Act)', provision: 'Art. 50(1)', url: OJ_AI_ACT, checked: '2026-10-01' } },
  { id: 'obl-art50-mark', title: 'Machine-readable marking grace ends', framework: 'EU', topic: 'Transparency', type: 'mandatory', effective: '2026-12-02', severity: 'high', summary: 'Article 50(2) marking applies now to generative systems placed on the market from 2 Aug 2026. Systems already on the market before that date have until 2 Dec 2026. Not legal advice.', source: { tier: 'official-guidance', citation: 'European Commission — Transparency obligations under Article 50 of the AI Act (FAQ)', provision: 'Art. 50(2)', url: EC_ART50_FAQ, checked: '2026-10-01', note: 'The Commission FAQ states the grace period applies only to systems placed on the market before 2 Aug 2026 and only to the Art. 50(2) marking and detection duty.' } },
  { id: 'obl2', title: 'Implement appropriate human oversight', framework: 'EU', topic: 'Human Oversight', type: 'mandatory', effective: '2027-12-02', severity: 'critical', summary: 'High-risk AI systems must include measures enabling appropriate human oversight.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689, as deferred by Regulation (EU) 2026/1744', provision: 'Art. 14', url: OJ_AI_ACT, checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { id: 'obl3', title: 'Maintain logging for traceability', framework: 'EU', topic: 'Logging', type: 'mandatory', effective: '2027-12-02', severity: 'critical', summary: 'High-risk systems must log activity to support traceability and compliance review.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689, as deferred by Regulation (EU) 2026/1744', provision: 'Art. 12', url: OJ_AI_ACT, checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { id: 'obl4', title: 'Risk management system for high-risk AI', framework: 'EU', topic: 'Risk Management', type: 'mandatory', effective: '2027-12-02', severity: 'critical', summary: 'Continuous, iterative risk management process throughout the AI system lifecycle.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689, as deferred by Regulation (EU) 2026/1744', provision: 'Art. 9', url: OJ_AI_ACT, checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { id: 'obl5', title: 'Data governance & quality for high-risk', framework: 'EU', topic: 'Data Governance', type: 'mandatory', effective: '2027-12-02', severity: 'high', summary: 'Training, validation, and testing datasets must meet quality and governance standards.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689, as deferred by Regulation (EU) 2026/1744', provision: 'Art. 10', url: OJ_AI_ACT, checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { id: 'obl6', title: 'Technical documentation for high-risk', framework: 'EU', topic: 'Documentation', type: 'mandatory', effective: '2027-12-02', severity: 'high', summary: 'Comprehensive technical documentation must be maintained and provided to authorities.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689, as deferred by Regulation (EU) 2026/1744', provision: 'Art. 11 & Annex IV', url: OJ_AI_ACT, checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { id: 'obl7', title: 'GPAI model transparency obligations', framework: 'EU', topic: 'GPAI', type: 'mandatory', effective: '2025-08-02', severity: 'high', summary: 'General-purpose AI model providers must disclose training data summaries and comply with copyright rules.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689 (AI Act)', provision: 'Art. 53', url: OJ_AI_ACT, checked: '2026-10-01' } },
  { id: 'obl8', title: 'Prohibited practices screening', framework: 'EU', topic: 'Prohibited Practices', type: 'mandatory', effective: '2025-02-02', severity: 'critical', summary: 'Screen for 8 banned practices: manipulation, exploitation, social scoring, certain biometric uses, etc.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689 (AI Act)', provision: 'Art. 5', url: OJ_AI_ACT, checked: '2026-10-01' } },
  { id: 'obl9', title: 'Control documented information', framework: 'ISO', topic: 'Documentation', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Documented information must be created, updated, controlled, retained, and protected per Clause 7.5.' },
  { id: 'obl10', title: 'Establish AIMS scope & context', framework: 'ISO', topic: 'Governance', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Understand internal/external issues, interested parties, and define AIMS scope per Clause 4.' },
  { id: 'obl11', title: 'Leadership commitment & AI policy', framework: 'ISO', topic: 'Governance', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Top management must demonstrate leadership and establish an AI policy per Clause 5.' },
  { id: 'obl12', title: 'Internal audit & management review', framework: 'ISO', topic: 'Monitoring', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Conduct internal audits and management reviews per Clause 9.' },
  { id: 'obl13', title: 'Maintain AI governance inventory & roles', framework: 'NIST', topic: 'Risk Management', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'GOVERN 1.6: mechanisms are in place to inventory AI systems. GOVERN 2.1: roles, responsibilities and lines of communication for mapping, measuring and managing AI risks are documented and clear across the organization.', source: { tier: 'official-guidance', citation: 'NIST AI 100-1, Artificial Intelligence Risk Management Framework (AI RMF 1.0), January 2023', provision: 'GOVERN 1.6; GOVERN 2.1', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf', checked: '2026-11-14', note: 'Voluntary framework published by NIST; subcategory text read in the published PDF.' } },
  { id: 'obl14', title: 'Map system context & stakeholders', framework: 'NIST', topic: 'Risk Management', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'MAP 1.1: intended purposes, context-specific laws, norms and expectations, and prospective deployment settings are understood and documented, including the types of users and potential impacts. MAP 5.2: practices for regular engagement with relevant AI actors and for integrating their feedback are in place.', source: { tier: 'official-guidance', citation: 'NIST AI 100-1, Artificial Intelligence Risk Management Framework (AI RMF 1.0), January 2023', provision: 'MAP 1.1; MAP 5.2', url: 'https://nvlpubs.nist.gov/nistpubs/ai/NIST.AI.100-1.pdf', checked: '2026-11-14', note: 'Voluntary framework published by NIST; subcategory text read in the published PDF.' } },
  { id: 'obl15', title: 'Provide transparency & responsible disclosure', framework: 'OECD', topic: 'Transparency', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Principle 1.3: AI actors should commit to transparency and responsible disclosure, providing meaningful information about capabilities and limitations, making people aware of their interactions with AI systems, and enabling those adversely affected to challenge an output.', source: { tier: 'primary', citation: 'OECD, Recommendation of the Council on Artificial Intelligence, OECD/LEGAL/0449 (adopted 22 May 2019; amended 8 Nov 2023 and 3 May 2024)', provision: 'Principle 1.3 (Transparency and explainability)', url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449', checked: '2026-11-14', note: 'A non-binding OECD legal instrument; text read as amended 3 May 2024.' } },
  { id: 'obl16', title: 'Ensure robustness, security & safety', framework: 'OECD', topic: 'Cybersecurity', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Principle 1.4: AI systems should be robust, secure and safe throughout their lifecycle, with mechanisms so that systems risking undue harm can be overridden, repaired or decommissioned safely.', source: { tier: 'primary', citation: 'OECD, Recommendation of the Council on Artificial Intelligence, OECD/LEGAL/0449 (adopted 22 May 2019; amended 8 Nov 2023 and 3 May 2024)', provision: 'Principle 1.4 (Robustness, security and safety)', url: 'https://legalinstruments.oecd.org/en/instruments/OECD-LEGAL-0449', checked: '2026-11-14', note: 'A non-binding OECD legal instrument; text read as amended 3 May 2024.' } },
  // Reclassified: NHID-Auth v2 is a voluntary reference implementation, not an EU
  // mandate. It was previously encoded as framework 'EU' / mandatory / critical with
  // a 2026-06-11 compliance date, which over-claimed a voluntary spec as binding law.
  { id: 'obl17', title: 'Caller Authorization Verification (NHID-Auth v2)', framework: 'NHID', topic: 'Voice Agent & Non-Human Identity', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Optional NHID-Auth v2 layer (Layer 3): Ed25519 agent passports, NPI binding, scoped delegation, revocation and call binding, verified offline against a trust anchor the deployer configures. Separate from the five NHID-Clinical controls; identity verification is not authorization to receive data. Voluntary reference implementation — not a regulatory requirement.', source: { tier: 'primary', citation: 'NHID-Clinical repository README, "NHID-Auth v2" (reference implementation; code Apache-2.0, specification and documents CC BY 4.0)', provision: 'NHID-Auth v2; DLG-01 Delegated Authority (opt-in)', url: 'https://github.com/NHID-Clinical/NHID-Clinical', checked: '2026-11-14', note: 'The author\'s own voluntary project, cited to its own repository. Read in the repository README on 14 Nov 2026. An earlier version of this row said "DPoP nonce binding"; the README describes call-SID binding and does not mention DPoP.' } },
  { id: 'obl18', title: 'Generative AI testing & assurance guidance', framework: 'SG', topic: 'Testing & Evaluation', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Dimension 5 (Testing and Assurance): provide external validation and added trust through third-party testing, and develop common AI testing standards for consistency (Model AI Governance Framework for Generative AI, 2024).', source: { tier: 'official-guidance', citation: 'IMDA and AI Verify Foundation (Singapore), Model AI Governance Framework for Generative AI (finalised 30 May 2024)', provision: 'Dimension 5, Testing and Assurance', url: 'https://aiverifyfoundation.sg/resources/mgf-gen-ai/', checked: '2026-11-14', note: 'Reconciled against the nine dimension summaries on the publisher\'s framework page; the full PDF was not read. An earlier version of this row called it the "2nd Ed": the second edition is the separate 2020 framework for traditional AI.' } },
  { id: 'obl19', title: 'Content provenance & incident reporting', framework: 'SG', topic: 'Transparency', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Dimension 7 (Content Provenance): transparency about where content comes from, as a useful signal for end-users. Dimension 4 (Incident Reporting): an incident management system for timely notification, remediation and continuous improvement.', source: { tier: 'official-guidance', citation: 'IMDA and AI Verify Foundation (Singapore), Model AI Governance Framework for Generative AI (finalised 30 May 2024)', provision: 'Dimension 4, Incident Reporting; Dimension 7, Content Provenance', url: 'https://aiverifyfoundation.sg/resources/mgf-gen-ai/', checked: '2026-11-14', note: 'Reconciled against the nine dimension summaries on the publisher\'s framework page; the full PDF was not read. An earlier version of this row called it the "2nd Ed": the second edition is the separate 2020 framework for traditional AI.' } },
  { id: 'obl20', title: 'Mitigate OWASP LLM Top 10 risks', framework: 'OWASP', topic: 'Application Security', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Address the 2025 list, including prompt injection (LLM01), sensitive information disclosure (LLM02), data and model poisoning (LLM04), improper output handling (LLM05) and excessive agency (LLM06).', source: { tier: 'primary', citation: 'OWASP Gen AI Security Project, OWASP Top 10 for LLM Applications 2025', provision: 'LLM01:2025 to LLM10:2025', url: 'https://genai.owasp.org/llm-top-10/', checked: '2026-11-14', note: 'A voluntary community list, cited to its publisher; "primary" here means the issuing body\'s own text, not law. The ten entry names were read; the per-entry guidance was not. Entry names updated from the earlier edition to the 2025 list.' } },
  { id: 'obl21', title: 'Map adversarial TTPs to MITRE ATLAS', framework: 'OWASP', topic: 'Threat Modeling', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Use MITRE ATLAS, a living knowledge base of adversary tactics and techniques involving AI based on real-world attacks and red-team demonstrations, to model threats to AI-enabled systems.', source: { tier: 'primary', citation: 'MITRE ATLAS (Adversarial Threat Landscape for Artificial-Intelligence Systems) knowledge base', provision: 'ATLAS matrix of tactics and techniques', url: 'https://atlas.mitre.org/', checked: '2026-11-14', note: 'A voluntary knowledge base, cited to its publisher. Only the home-page description was read; the matrix itself did not load, so the tactic names in an earlier version of this row were removed rather than left unchecked.' } },
  // SUPERSEDED REGIME: SB 24-205's high-risk / algorithmic-discrimination risk-management
  // duties were repealed and replaced by SB 26-189 (signed 14 May 2026) before taking effect.
  // Both Colorado obligations now reflect the narrower ADMT transparency framework, which
  // begins 1 Jan 2027. Severities left unchanged (no basis in the data model to re-rank).
  { id: 'obl22', title: 'ADMT developer documentation duties (SB 26-189)', framework: 'CO', topic: 'Transparency', type: 'mandatory', effective: '2027-01-01', severity: 'critical', summary: 'SB 26-189 repealed and re-enacted the SB 24-205 provisions with new requirements for automated decision-making technology (ADMT). On and after 1 January 2027 a developer must make available to each deployer of a covered ADMT documentation of its intended uses, categories of training data, known limitations and instructions for appropriate use and human review, and must notify deployers of material updates.', source: { tier: 'primary', citation: 'Colorado Senate Bill 26-189, Automated Decision-Making Technology (signed 14 May 2026; Session Laws 2026, ch. 131)', provision: 'C.R.S. § 6-1-1702(1)', url: 'https://leg.colorado.gov/bills/sb26-189', checked: '2026-11-14', note: 'Read in the signed act and the legislature\'s enacted-bill summary. The act applies to consequential decisions made on or after 1 January 2027.' } },
  { id: 'obl23', title: 'ADMT consumer disclosure (SB 26-189)', framework: 'CO', topic: 'Transparency', type: 'mandatory', effective: '2027-01-01', severity: 'high', summary: 'Before using a covered ADMT to materially influence a consequential decision, a deployer must give the consumer a clear and conspicuous notice. Where the decision is adverse, the deployer must provide, within 30 days, a plain-language description of the decision and the role the ADMT played, and a way to request more information. Applies to consequential decisions made on or after 1 January 2027.', source: { tier: 'primary', citation: 'Colorado Senate Bill 26-189, Automated Decision-Making Technology (signed 14 May 2026; Session Laws 2026, ch. 131)', provision: 'C.R.S. § 6-1-1704(1) and (3)', url: 'https://leg.colorado.gov/bills/sb26-189', checked: '2026-11-14', note: 'Read in the signed act. The Attorney General must adopt rules on the post-adverse-outcome disclosure by 1 January 2027 (§ 6-1-1704). The act applies to consequential decisions made on or after 1 January 2027.' } },
  { id: 'obl24', title: 'Implement access control for ePHI systems', framework: 'HIPAA', topic: 'Access Control', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(a)(1) (standard): Implement technical policies and procedures for information systems that maintain electronic PHI to allow access only to persons or software programs that have been granted access rights.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(a)(1)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). This paragraph is a standard; the Required/Addressable labels attach only to implementation specifications.' } },
  { id: 'obl25', title: 'Assign unique user identification', framework: 'HIPAA', topic: 'Access Control', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(a)(2)(i) (required): Assign a unique name and/or number for identifying and tracking user identity.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(a)(2)(i)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Required)" in the text, so it must be implemented (§ 164.306(d)(2)).' } },
  { id: 'obl26', title: 'Define emergency access procedure', framework: 'HIPAA', topic: 'Access Control', type: 'mandatory', effective: '2005-04-20', severity: 'high', summary: '§164.312(a)(2)(ii) (required): Establish (and implement as needed) procedures for obtaining necessary electronic PHI during an emergency.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(a)(2)(ii)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Required)" in the text, so it must be implemented (§ 164.306(d)(2)).' } },
  { id: 'obl27', title: 'Enforce automatic logoff', framework: 'HIPAA', topic: 'Access Control', type: 'mandatory', effective: '2005-04-20', severity: 'medium', summary: '§164.312(a)(2)(iii) (addressable): Implement electronic procedures that terminate an electronic session after a predetermined time of inactivity.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(a)(2)(iii)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Addressable)" in the text. Addressable is not optional: under § 164.306(d)(3) the entity must assess the specification, then either implement it or document why it is not reasonable and appropriate and implement an equivalent alternative.' } },
  { id: 'obl28', title: 'Encrypt and decrypt ePHI', framework: 'HIPAA', topic: 'Encryption', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(a)(2)(iv) (addressable): Implement a mechanism to encrypt and decrypt electronic PHI.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(a)(2)(iv)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Addressable)" in the text. Addressable is not optional: under § 164.306(d)(3) the entity must assess the specification, then either implement it or document why it is not reasonable and appropriate and implement an equivalent alternative.' } },
  { id: 'obl29', title: 'Maintain audit controls', framework: 'HIPAA', topic: 'Audit & Logging', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(b) (standard): Implement hardware, software, and/or procedural mechanisms that record and examine activity in information systems that contain or use electronic PHI.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(b)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). This paragraph is a standard; the Required/Addressable labels attach only to implementation specifications.' } },
  { id: 'obl30', title: 'Protect ePHI integrity', framework: 'HIPAA', topic: 'Data Integrity', type: 'mandatory', effective: '2005-04-20', severity: 'high', summary: '§164.312(c)(1) (standard): Implement policies and procedures to protect electronic PHI from improper alteration or destruction.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(c)(1)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). This paragraph is a standard; the Required/Addressable labels attach only to implementation specifications.' } },
  { id: 'obl31', title: 'Authenticate ePHI has not been altered', framework: 'HIPAA', topic: 'Data Integrity', type: 'mandatory', effective: '2005-04-20', severity: 'medium', summary: '§164.312(c)(2) (addressable): Implement electronic mechanisms to corroborate that ePHI has not been altered or destroyed in an unauthorized manner.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(c)(2)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Addressable)" in the text. Addressable is not optional: under § 164.306(d)(3) the entity must assess the specification, then either implement it or document why it is not reasonable and appropriate and implement an equivalent alternative.' } },
  { id: 'obl32', title: 'Authenticate persons or entities seeking ePHI access', framework: 'HIPAA', topic: 'Authentication', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(d) (standard): Implement procedures to verify that a person or entity seeking access to electronic PHI is the one claimed.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(d)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). This paragraph is a standard; the Required/Addressable labels attach only to implementation specifications.' } },
  { id: 'obl33', title: 'Guard against unauthorized access during transmission', framework: 'HIPAA', topic: 'Transmission Security', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(e)(1) (standard): Implement technical security measures to guard against unauthorized access to electronic PHI that is being transmitted over an electronic communications network.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(e)(1)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). This paragraph is a standard; the Required/Addressable labels attach only to implementation specifications.' } },
  { id: 'obl34', title: 'Apply transmission integrity controls', framework: 'HIPAA', topic: 'Transmission Security', type: 'mandatory', effective: '2005-04-20', severity: 'medium', summary: '§164.312(e)(2)(i) (addressable): Implement security measures to ensure that electronically transmitted electronic PHI is not improperly modified without detection until disposed of.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(e)(2)(i)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Addressable)" in the text. Addressable is not optional: under § 164.306(d)(3) the entity must assess the specification, then either implement it or document why it is not reasonable and appropriate and implement an equivalent alternative.' } },
  { id: 'obl35', title: 'Encrypt ePHI in transit', framework: 'HIPAA', topic: 'Transmission Security', type: 'mandatory', effective: '2005-04-20', severity: 'critical', summary: '§164.312(e)(2)(ii) (addressable): Implement a mechanism to encrypt electronic PHI whenever deemed appropriate.', source: { tier: 'primary', citation: '45 CFR § 164.312 (HIPAA Security Rule, technical safeguards), 68 FR 8376 (20 Feb 2003) as amended at 78 FR 5694 (25 Jan 2013)', provision: '§ 164.312(e)(2)(ii)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-C/part-164/subpart-C/section-164.312', checked: '2026-11-14', note: 'Read on eCFR, current to 10 Nov 2026. The date is the § 164.318 compliance date: 20 April 2005 (20 April 2006 for small health plans). Marked "(Addressable)" in the text. Addressable is not optional: under § 164.306(d)(3) the entity must assess the specification, then either implement it or document why it is not reasonable and appropriate and implement an equivalent alternative.' } },
  // Covered-provider duties operative 2 Aug 2026 (was previously dated 2026-01-01 here).
  { id: 'obl36', title: 'Latent disclosure in AI-generated media', framework: 'CA', topic: 'Transparency', type: 'mandatory', effective: '2026-08-02', severity: 'high', summary: 'Operative since 2 Aug 2026. To the extent technically feasible, a covered provider must include a latent disclosure in image, video or audio content created or altered, except by minor modification, by its GenAI system. The disclosure conveys the provider\'s name, the system\'s name and version, the time and date, a unique identifier, and whether the system created or altered the content. The provider must also make a disclosure verification tool available at no cost (California AI Transparency Act, SB 942 as amended).', source: { tier: 'primary', citation: 'California Business and Professions Code, Division 8, Chapter 25 (California AI Transparency Act), added by Stats. 2024, ch. 291 (SB 942); amended by Stats. 2025, ch. 674 (AB 853) and Stats. 2026, ch. 861 (SB 1000)', provision: '§§ 22757.2(a), 22757.3(a), 22757.6', url: 'https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=BPC&division=8.&title=&part=&chapter=25.&article=', checked: '2026-11-14', note: 'Read on the California Legislature\'s code site as amended by SB 1000. § 22757.6: the chapter became operative on 2 August 2026. The section as now in force contains no separate visible-disclosure duty, so that clause was removed from this row. A further element, on assistive technology, applies from 1 January 2029 (§ 22757.3(a)(1)(F)).' } },
  { id: 'obl37', title: 'Notice for AI-driven employment decisions', framework: 'IL', topic: 'Employment', type: 'mandatory', effective: '2026-01-01', severity: 'high', summary: 'It is a civil rights violation for an employer to use AI that has the effect of subjecting employees to discrimination on the basis of protected classes, or to use zip codes as a proxy for protected classes, in recruitment, hiring, promotion, discipline, discharge and other employment decisions; or to fail to provide notice to an employee that it is using AI for those purposes (Illinois HB 3773).', source: { tier: 'primary', citation: 'Illinois Public Act 103-0804 (HB 3773), amending the Illinois Human Rights Act', provision: '775 ILCS 5/2-102(L)', url: 'https://www.ilga.gov/Legislation/publicacts/view/103-0804', checked: '2026-11-14', note: 'Read on the Illinois General Assembly site. Section 99: the Act takes effect 1 January 2026.' } },
  { id: 'obl38', title: 'Independent bias audit of hiring AI', framework: 'NY', topic: 'Employment', type: 'mandatory', effective: '2023-07-05', severity: 'critical', summary: 'An employer or employment agency may not use an automated employment decision tool unless it has had a bias audit no more than one year before use and a summary of the results is public on its website. Candidates and employees who live in the city must be notified at least ten business days before use, in a notice that allows a candidate to request an alternative selection process or accommodation (NYC Local Law 144).', source: { tier: 'primary', citation: 'New York City Local Law 144 of 2021 (Int. 1894-2020), adding Administrative Code Title 20, Chapter 5, Subchapter 25', provision: 'N.Y.C. Admin. Code § 20-871(a) and (b)', url: 'https://legistar.council.nyc.gov/LegislationDetail.aspx?ID=4344524&GUID=B051915D-A9AC-451E-81F8-6596032FA3F9&Options=ID%7CText%7C&Search=', checked: '2026-11-14', note: 'Law text read on the City Council legislation site. The local law took effect 1 January 2023; the date on this row is the start of enforcement, 5 July 2023, as stated by the Department of Consumer and Worker Protection. The law gives no general opt-out: the notice must allow a candidate to request an alternative selection process or accommodation.' } },
  { id: 'obl39', title: 'Prohibited harmful AI uses', framework: 'TX', topic: 'Prohibited Practices', type: 'mandatory', effective: '2026-01-01', severity: 'critical', summary: 'A person may not develop or deploy an AI system that intentionally aims to incite or encourage physical self-harm, harm to another person, or criminal activity; with the sole intent to infringe constitutional rights; or with the intent to unlawfully discriminate against a protected class. Governmental entities may not use AI for social scoring, or to identify a specific individual from biometric data or gathered images without consent where the gathering would infringe a right under the constitutions or law (Texas TRAIGA).', source: { tier: 'primary', citation: 'Texas H.B. 149, 89th Legislature (Texas Responsible Artificial Intelligence Governance Act), adding Business & Commerce Code ch. 552', provision: 'Bus. & Com. Code §§ 552.052, 552.055, 552.056(b); §§ 552.053, 552.054 (governmental entities)', url: 'https://capitol.texas.gov/tlodocs/89R/billtext/html/HB00149F.htm', checked: '2026-11-14', note: 'Read in the enrolled bill. Section 10: the Act takes effect 1 January 2026. An earlier version of this row applied the biometric-identification restriction to all developers and deployers; § 552.054 binds governmental entities only, and only where the gathering would infringe a right. That § 552.052 also covers harm to another person and criminal activity rests on a second reviewer\'s read of the same URL on 2026-11-14.' } },
  { id: 'obl40', title: 'Disclose generative AI in regulated interactions', framework: 'UT', topic: 'Transparency', type: 'mandatory', effective: '2025-05-07', severity: 'high', summary: 'As in force from 7 May 2025: an individual providing services in a regulated occupation must prominently disclose generative AI use where it is a high-risk AI interaction, verbally at the start of a verbal interaction and in writing before a written one. A supplier using generative AI in a consumer transaction must disclose it when clearly and unambiguously asked (Utah AI Policy Act as amended).', source: { tier: 'primary', citation: 'Utah Code § 13-77-103, Required disclosures; enacted as § 13-75-103 by S.B. 226 (2025 General Session), Artificial Intelligence Consumer Protection Amendments, and since renumbered', provision: 'Utah Code § 13-77-103(1)-(3)', url: 'https://le.utah.gov/xcode/Title13/Chapter77/13-77-S103.html', checked: '2026-11-14', note: 'This row describes the text in force from 7 May 2025, read in the enrolled S.B. 226 (https://le.utah.gov/Session/2025/bills/enrolled/SB0226.pdf). The renumbering to § 13-77-103 and the codified page rest on a second reviewer\'s read of the same URL on 2026-11-14; the codified page was not re-read here. A generative-AI disclosure duty first applied on 1 May 2024 under S.B. 149 (2024), former § 13-2-12, which had no high-risk limit and no "clear and unambiguous" request test; that earlier text was not read and is not what this row describes.' } },
  { id: 'obl41', title: 'Disclose high-impact or generative AI use', framework: 'KR', topic: 'Transparency', type: 'mandatory', effective: '2026-01-22', severity: 'high', summary: 'AI business operators providing products or services that use high-impact or generative AI must notify users in advance that they are AI-based, indicate that generative AI output is AI-generated, and clearly indicate AI-generated sound, images or video that may be hard to distinguish from authentic ones (AI Basic Act, Art. 31).', source: { tier: 'secondary', citation: 'Framework Act on the Development of Artificial Intelligence and Establishment of Trust (Republic of Korea), Act No. 20676, promulgated 21 January 2025, in force 22 January 2026', provision: 'Article 31(1)-(3)', url: 'https://cset.georgetown.edu/wp-content/uploads/t0625_south_korea_ai_law_EN.pdf', checked: '2026-11-14', note: 'The official Korean Law Information Center site was under maintenance and the Korea Legislation Research Institute translation would not load, so this row rests on an unofficial English translation published by Georgetown CSET. The Korean text was not read.' } },
  { id: 'obl42', title: 'Risk management & human oversight for high-impact AI', framework: 'KR', topic: 'Risk Management', type: 'mandatory', effective: '2026-01-22', severity: 'critical', summary: 'Operators providing high-impact AI must, as prescribed by Presidential Decree, establish and operate a risk management plan, plan to explain AI outputs where technically feasible, operate user protection measures, provide human management and supervision, and keep documents showing the measures taken.', source: { tier: 'secondary', citation: 'Framework Act on the Development of Artificial Intelligence and Establishment of Trust (Republic of Korea), Act No. 20676, promulgated 21 January 2025, in force 22 January 2026', provision: 'Article 34(1)', url: 'https://cset.georgetown.edu/wp-content/uploads/t0625_south_korea_ai_law_EN.pdf', checked: '2026-11-14', note: 'The official Korean Law Information Center site was under maintenance and the Korea Legislation Research Institute translation would not load, so this row rests on an unofficial English translation published by Georgetown CSET. The Korean text was not read. An earlier version of this row described a grace period for fines; the Act as translated contains none, so that sentence was removed.' } },
  { id: 'obl43', title: 'Appoint a domestic representative', framework: 'KR', topic: 'Governance', type: 'mandatory', effective: '2026-01-22', severity: 'medium', summary: 'AI business operators with no address or place of business in Korea that meet user and revenue thresholds set by Presidential Decree must designate a domestic representative in writing and report it to the Minister of Science and ICT.', source: { tier: 'secondary', citation: 'Framework Act on the Development of Artificial Intelligence and Establishment of Trust (Republic of Korea), Act No. 20676, promulgated 21 January 2025, in force 22 January 2026', provision: 'Article 36(1)', url: 'https://cset.georgetown.edu/wp-content/uploads/t0625_south_korea_ai_law_EN.pdf', checked: '2026-11-14', note: 'The official Korean Law Information Center site was under maintenance and the Korea Legislation Research Institute translation would not load, so this row rests on an unofficial English translation published by Georgetown CSET. The Korean text was not read. An earlier version of this row stated KRW revenue and user thresholds as if they were in the Act. Article 36 leaves the thresholds to Presidential Decree; the Enforcement Decree was not read, so the figures were removed.' } },
  { id: 'obl44', title: 'File generative AI algorithms and run a security assessment', framework: 'CN', topic: 'Governance', type: 'mandatory', effective: '2023-08-15', severity: 'critical', summary: 'Article 17: providers of generative AI services with public-opinion attributes or social-mobilisation capability must carry out a security assessment under the relevant state provisions and complete algorithm filing (and changes or cancellation of filing) under the algorithm-recommendation provisions. In force 15 August 2023.', source: { tier: 'primary', citation: 'Interim Measures for the Management of Generative Artificial Intelligence Services (生成式人工智能服务管理暂行办法), Order No. 15 of the Cyberspace Administration of China and six other bodies', provision: 'Article 17; Article 24', url: 'https://www.cac.gov.cn/2023-07/13/c_1690898327029107.htm', checked: '2026-11-14', note: 'Reconciled against the Chinese original on the CAC site; no official English text exists. An earlier version of this row applied the duty to all public-facing services and said the assessment must be passed before launch; Article 17 covers services with public-opinion attributes or social-mobilisation capability and refers to the relevant state provisions.' } },
  { id: 'obl45', title: 'Label AI-generated content', framework: 'CN', topic: 'Transparency', type: 'mandatory', effective: '2025-09-01', severity: 'high', summary: 'Service providers must add explicit labels that users can clearly perceive to generated or synthetic content in the cases the deep-synthesis provisions specify, and implicit labels in file metadata recording the content\'s nature, the provider and a content number. In force 1 September 2025.', source: { tier: 'primary', citation: 'Measures for Labelling AI-Generated and Synthetic Content (人工智能生成合成内容标识办法), Guo Xin Ban Tong Zi [2025] No. 2, Cyberspace Administration of China and three other bodies', provision: 'Articles 3, 4, 5, 14', url: 'https://www.cac.gov.cn/2025-03/14/c_1743654684782215.htm', checked: '2026-11-14', note: 'Reconciled against the Chinese original on the CAC site; no official English text exists.' } },
  { id: 'obl46', title: 'Label and embed provenance metadata for synthetic media', framework: 'IN', topic: 'Transparency', type: 'mandatory', effective: '2026-02-20', severity: 'high', summary: 'An intermediary whose computer resource enables the creation of synthetically generated information must ensure it is prominently labelled (or carries a prefixed audio disclosure) and, to the extent technically feasible, is embedded with permanent metadata including a unique identifier, and must not enable removal of the label or metadata.', source: { tier: 'primary', citation: 'Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended by G.S.R. 120(E) dated 10 February 2026 (Ministry of Electronics and Information Technology)', provision: 'Rule 3(3)(a)(ii) and (b)', url: 'https://www.meity.gov.in/static/uploads/2026/03/0b576f2071694b52e4cd6bb1b6dfab1e.pdf', checked: '2026-11-14', note: 'Rule text read in the consolidated text published by MeitY. The commencement date, "the 20th day of February, 2026", is stated in the Gazette notification (https://egazette.gov.in/WriteReadData/2026/269993.pdf), per a second reviewer\'s read on 2026-11-14.' } },
  { id: 'obl47', title: 'Remove unlawful content within 3 hours of actual knowledge', framework: 'IN', topic: 'Content Moderation', type: 'mandatory', effective: '2026-02-20', severity: 'critical', summary: 'On receiving actual knowledge, which arises only from a court order or a government intimation, that its computer resource hosts information used to commit an unlawful act, an intermediary must remove or disable access to it within three hours. Under rule 2(1A), "information" in this context includes synthetically generated information.', source: { tier: 'primary', citation: 'Information Technology (Intermediary Guidelines and Digital Media Ethics Code) Rules, 2021, as amended by G.S.R. 120(E) dated 10 February 2026 (Ministry of Electronics and Information Technology)', provision: 'Rule 3(1)(d)', url: 'https://www.meity.gov.in/static/uploads/2026/03/0b576f2071694b52e4cd6bb1b6dfab1e.pdf', checked: '2026-11-14', note: 'Rule text read in the consolidated text published by MeitY. An earlier version of this row said unlabelled AI-generated content must be removed within 3 hours; the three-hour limit runs from actual knowledge of unlawful information and is not specific to unlabelled synthetic content. The commencement date, "the 20th day of February, 2026", is stated in the Gazette notification (https://egazette.gov.in/WriteReadData/2026/269993.pdf); that, and the point that actual knowledge arises only from a court order or government intimation, rest on a second reviewer\'s read of the Gazette on 2026-11-14.' } },
  // GDPR
  { id: 'obl48', title: 'Right not to be subject to solely automated decisions', framework: 'GDPR', topic: 'Automated Decision-Making', type: 'mandatory', effective: '2018-05-25', severity: 'high', summary: 'Art 22: individuals have the right not to be subject to decisions based solely on automated processing (incl. profiling) with legal or similarly significant effects, absent consent, contractual necessity, or law — with safeguards including human intervention and the right to contest.', source: { tier: 'primary', citation: 'Regulation (EU) 2016/679 (General Data Protection Regulation), OJ L 119, 4.5.2016, p. 1', provision: 'Article 22(1)-(3)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj', checked: '2026-11-14', note: 'EUR-Lex could not be reached from the checking environment, so the article text was read on gdpr-info.eu, an unofficial mirror of the Official Journal text. Article 99(2): the Regulation applies from 25 May 2018.' } },
  { id: 'obl49', title: 'Meaningful information about automated processing', framework: 'GDPR', topic: 'Transparency', type: 'mandatory', effective: '2018-05-25', severity: 'medium', summary: 'Arts 13–15: where automated decision-making exists, controllers must disclose its existence and provide meaningful information about the logic involved and the significance and consequences for the data subject.', source: { tier: 'primary', citation: 'Regulation (EU) 2016/679 (General Data Protection Regulation), OJ L 119, 4.5.2016, p. 1', provision: 'Articles 13(2)(f) and 15(1)(h)', url: 'https://eur-lex.europa.eu/eli/reg/2016/679/oj', checked: '2026-11-14', note: 'EUR-Lex could not be reached from the checking environment, so the article text was read on gdpr-info.eu, an unofficial mirror of the Official Journal text. Article 99(2): the Regulation applies from 25 May 2018. Article 14(2)(g), which this row also relies on, was not read.' } },
  // Council of Europe AI Convention
  { id: 'obl50', title: 'Bind AI lifecycle to human rights & rule of law', framework: 'COE', topic: 'Fundamental Rights', type: 'mandatory', effective: 'Not yet in force', severity: 'high', summary: 'Once the Convention is in force for it, each Party must adopt or maintain measures so that activities within the AI lifecycle are consistent with human-rights obligations and are not used to undermine democratic institutions and processes (implemented via national law). Not yet in force.', source: { tier: 'primary', citation: 'Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law (CETS No. 225), opened for signature at Vilnius, 5 September 2024', provision: 'Articles 1, 4, 5; Article 30(3)', url: 'https://www.coe.int/en/web/conventions/full-list?module=treaty-detail&treatynum=225', checked: '2026-11-14', note: 'Convention text read in the Council of Europe PDF; status read from the Treaty Office chart of signatures and ratifications, as of 13 Nov 2026: two ratifications (European Union, 15 May 2026; Bosnia and Herzegovina, 28 Oct 2026) and no entry-into-force date. Article 30(3) requires five, including at least three member States. An earlier version of this row gave an in-force date of 1 November 2025, which the Treaty Office record does not support.' } },
  { id: 'obl51', title: 'Transparency, oversight, accountability & remedies', framework: 'COE', topic: 'Accountability', type: 'mandatory', effective: 'Not yet in force', severity: 'medium', summary: 'Once the Convention is in force for it, each Party must adopt or maintain transparency and oversight requirements (including identification of AI-generated content), accountability for adverse impacts, accessible and effective remedies, and procedural safeguards for affected persons. Not yet in force.', source: { tier: 'primary', citation: 'Council of Europe Framework Convention on Artificial Intelligence and Human Rights, Democracy and the Rule of Law (CETS No. 225), opened for signature at Vilnius, 5 September 2024', provision: 'Articles 8, 9, 14, 15; Article 30(3)', url: 'https://www.coe.int/en/web/conventions/full-list?module=treaty-detail&treatynum=225', checked: '2026-11-14', note: 'Convention text read in the Council of Europe PDF; status read from the Treaty Office chart of signatures and ratifications, as of 13 Nov 2026: two ratifications (European Union, 15 May 2026; Bosnia and Herzegovina, 28 Oct 2026) and no entry-into-force date. Article 30(3) requires five, including at least three member States. An earlier version of this row gave an in-force date of 1 November 2025, which the Treaty Office record does not support.' } },
  // UNESCO
  { id: 'obl52', title: 'Implement AI-ethics principles via national policy', framework: 'UNESCO', topic: 'AI Ethics', type: 'recommended', effective: '2021-11-23', severity: 'medium', summary: 'Member states are encouraged to translate the Recommendation\'s values (human rights/dignity, transparency, fairness, safety, accountability, human oversight, sustainability) into domestic law and policy across 11 action areas.', source: { tier: 'primary', citation: 'UNESCO, Recommendation on the Ethics of Artificial Intelligence (adopted by the General Conference, Paris, 23 November 2021)', provision: 'Operative paragraph 2; Policy Areas 1-11', url: 'https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence', checked: '2026-11-14', note: 'A non-binding recommendation: Member States are to apply it on a voluntary basis.' } },
  { id: 'obl53', title: 'Conduct Ethical Impact Assessments', framework: 'UNESCO', topic: 'Impact Assessment', type: 'recommended', effective: '2021-11-23', severity: 'medium', summary: 'Member States should introduce impact-assessment frameworks such as ethical impact assessment (para. 50) and credibly and transparently monitor and evaluate their AI-ethics policies (para. 131); UNESCO supports this with its Ethical Impact Assessment and Readiness Assessment methodologies (paras. 49, 131).', source: { tier: 'primary', citation: 'UNESCO, Recommendation on the Ethics of Artificial Intelligence (adopted by the General Conference, Paris, 23 November 2021)', provision: 'Paragraphs 49, 50, 131', url: 'https://www.unesco.org/en/legal-affairs/recommendation-ethics-artificial-intelligence', checked: '2026-11-14', note: 'A non-binding recommendation. An earlier version of this row said Member States periodically report; paragraph 131 speaks of monitoring and evaluating policies.' } },
  // FDA AI/ML SaMD — PCCP
  { id: 'obl54', title: 'Include a Predetermined Change Control Plan', framework: 'FDA', topic: 'Change Management', type: 'recommended', effective: '2024-12-04', severity: 'high', summary: 'FDA recommends that a PCCP in a marketing submission contain a Description of Modifications, a Modification Protocol and an Impact Assessment, so that the planned AI modifications can be implemented without a new submission for each.', source: { tier: 'official-guidance', citation: 'U.S. Food and Drug Administration, Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions: Guidance for Industry and FDA Staff (originally issued 4 December 2024; reissued 18 August 2025), Docket FDA-2022-D-2628', provision: 'Sections V to VIII', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence', checked: '2026-11-14', note: 'Non-binding guidance; read in the guidance PDF. Original issue date corrected from 3 to 4 December 2024.' } },
  { id: 'obl55', title: 'Transparency when a device has an authorized PCCP', framework: 'FDA', topic: 'Transparency', type: 'recommended', effective: '2024-12-04', severity: 'medium', summary: 'FDA recommends that labeling state that the device has an authorized PCCP, and that labeling be updated as modifications are implemented so users are aware of changes that affect use of the device.', source: { tier: 'official-guidance', citation: 'U.S. Food and Drug Administration, Marketing Submission Recommendations for a Predetermined Change Control Plan for Artificial Intelligence-Enabled Device Software Functions: Guidance for Industry and FDA Staff (originally issued 4 December 2024; reissued 18 August 2025), Docket FDA-2022-D-2628', provision: 'Section V.C', url: 'https://www.fda.gov/regulatory-information/search-fda-guidance-documents/marketing-submission-recommendations-predetermined-change-control-plan-artificial-intelligence', checked: '2026-11-14', note: 'Non-binding guidance; read in the guidance PDF. Original issue date corrected from 3 to 4 December 2024.' } },
  // ONC HTI-1
  { id: 'obl56', title: 'Make source attributes available for Predictive DSIs', framework: 'ONC', topic: 'Algorithm Transparency', type: 'mandatory', effective: '2025-01-01', severity: 'critical', summary: 'Certified health IT must enable a limited set of identified users to access the source attributes listed for each Predictive Decision Support Intervention the developer supplies, in nine categories: details and output, purpose, cautioned out-of-scope use, development and input features, fairness process, external validation, quantitative performance measures, ongoing maintenance, and update schedule.', source: { tier: 'primary', citation: '45 CFR § 170.315(b)(11), Decision support interventions (ONC HTI-1 Final Rule, 89 FR 1192, 9 Jan 2024)', provision: '§ 170.315(b)(11)(iv)(B) and (v)(A)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-D/part-170/subpart-C/section-170.315', checked: '2026-11-14', note: 'Categories read on eCFR. The "limited set of identified users" wording in (v)(A)(1), and its limit to interventions supplied by the developer, rest on a second reviewer\'s read of the same URL on 2026-11-14. The 1 January 2025 date reflects the expiry of the predecessor criterion, § 170.315(a)(9); it was read once on eCFR and could not be re-read to confirm. The attribute count ("31") in an earlier version of this row could not be confirmed and was replaced with the nine categories the text lists.' } },
  { id: 'obl57', title: 'Implement Intervention Risk Management practices', framework: 'ONC', topic: 'Risk Management', type: 'mandatory', effective: '2025-01-01', severity: 'high', summary: 'Risk analysis, risk mitigation and governance practices must be applied for each Predictive DSI a developer supplies as part of its Health IT Module, and summary information about those practices must be publicly accessible by hyperlink.', source: { tier: 'primary', citation: '45 CFR § 170.315(b)(11), Decision support interventions (ONC HTI-1 Final Rule, 89 FR 1192, 9 Jan 2024)', provision: '§ 170.315(b)(11)(vi); 45 CFR § 170.523(f)(1)(xxi)', url: 'https://www.ecfr.gov/current/title-45/subtitle-A/subchapter-D/part-170/subpart-C/section-170.315', checked: '2026-11-14', note: 'Read on eCFR. The public-summary duty sits in § 170.523(f)(1)(xxi): summary information is submitted via a publicly accessible hyperlink.' } },
  // WHO health-AI / LMM
  { id: 'obl58', title: 'Government oversight & assurance for health LMMs', framework: 'WHO', topic: 'Governance', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'WHO recommends that governments assign a regulatory agency to assess and approve health LMMs, require impact assessments audited by an independent third party, and introduce mandatory post-release auditing and impact assessments when an LMM is deployed at large scale.', source: { tier: 'official-guidance', citation: 'World Health Organization, Ethics and governance of artificial intelligence for health: guidance on large multi-modal models (2024), ISBN 978-92-4-008475-9', provision: 'Sections 5.2 and 6.4, recommendations to governments', url: 'https://www.who.int/publications/i/item/9789240084759', checked: '2026-11-14', note: 'Non-binding WHO guidance; recommendations read in the published PDF.' } },
  { id: 'obl59', title: 'Developer transparency & stakeholder engagement for LMMs', framework: 'WHO', topic: 'Transparency', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'WHO recommends that developers engage potential users and stakeholders, including health-care professionals and patients, from the early stages of design; design LMMs to perform well-defined tasks with the necessary accuracy and reliability; and be transparent about training data.', source: { tier: 'official-guidance', citation: 'World Health Organization, Ethics and governance of artificial intelligence for health: guidance on large multi-modal models (2024), ISBN 978-92-4-008475-9', provision: 'Section 4.4, recommendations to developers', url: 'https://www.who.int/publications/i/item/9789240084759', checked: '2026-11-14', note: 'Non-binding WHO guidance; recommendations read in the published PDF.' } },
  // CHAI
  { id: 'obl60', title: 'Complete assurance reporting across the AI lifecycle', framework: 'CHAI', topic: 'Assurance', type: 'recommended', effective: '2024-06-26', severity: 'medium', summary: 'CHAI\'s draft Assurance Reporting Checklists give criteria for evaluating health-AI solutions across the lifecycle, from use-case definition to deployment and monitoring, for use by independent reviewers and adopting organizations. Released as a draft for public comment.', source: { tier: 'primary', citation: 'Coalition for Health AI, "CHAI Releases Draft Responsible Health AI Framework for Public Comment" (26 June 2024), announcing the draft Assurance Standards Guide and Assurance Reporting Checklists', provision: 'Draft Assurance Reporting Checklists', url: 'https://www.chai.org/blog/chai-releases-draft-responsible-health-ai-framework-for-public-comment', checked: '2026-11-14', note: 'A voluntary industry document, cited to its publisher. Only CHAI\'s announcement was read; the Guide and the Checklists themselves were not. They were released as drafts for public comment, which an earlier version of this row did not say.' } },
  { id: 'obl61', title: 'Establish AI governance, monitoring & bias mitigation', framework: 'CHAI', topic: 'Governance', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'CHAI\'s draft Responsible AI Guide addresses organizational AI governance, ongoing monitoring after deployment, fairness across subgroups, security and privacy controls, and education or training for end users.', source: { tier: 'primary', citation: 'Coalition for Health AI, Responsible AI Guide, v0.3 (Draft 3), 26 June 2024', provision: 'Sections 4, 5.2 and 7', url: 'https://www.chai.org/workgroup/responsible-ai/responsible-ai-guide-raig-and-raig-executive-summary', checked: '2026-11-14', note: 'A voluntary industry document, cited to its publisher, and a draft. Passages on governance, monitoring, fairness, security and privacy, and end-user training were read in the PDF; the 187-page guide was not read in full.' } },
  // TCPA — FCC AI-voice ruling
  { id: 'obl62', title: 'Obtain prior express consent before AI-voice calls', framework: 'TCPA', topic: 'Consent', type: 'mandatory', effective: '2024-02-08', severity: 'critical', summary: 'The FCC confirmed that the TCPA\'s restrictions on "artificial or prerecorded voice" calls cover AI technologies that generate human voices, so such calls require the called party\'s prior express consent (prior express written consent for advertising or telemarketing) absent an emergency purpose or exemption.', source: { tier: 'primary', citation: 'FCC Declaratory Ruling, Implications of Artificial Intelligence Technologies on Protecting Consumers from Unwanted Robocalls and Robotexts, FCC 24-17, CG Docket No. 23-362 (adopted 2 Feb 2024; released 8 Feb 2024); 47 CFR § 64.1200', provision: 'Declaratory Ruling; 47 CFR § 64.1200(a)(1)-(3)', url: 'https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf', checked: '2026-11-14', note: 'Ruling read in the FCC PDF and the rule on eCFR. The ruling was effective upon release.' } },
  { id: 'obl63', title: 'Identify caller and provide opt-out for AI-voice calls', framework: 'TCPA', topic: 'Disclosure', type: 'mandatory', effective: '2024-02-08', severity: 'high', summary: 'Every artificial or prerecorded voice message must state at the beginning the identity of the entity responsible for the call and give its telephone number. Where the message is advertising or telemarketing, it must also offer an automated opt-out mechanism.', source: { tier: 'primary', citation: 'FCC Declaratory Ruling, Implications of Artificial Intelligence Technologies on Protecting Consumers from Unwanted Robocalls and Robotexts, FCC 24-17, CG Docket No. 23-362 (adopted 2 Feb 2024; released 8 Feb 2024); 47 CFR § 64.1200', provision: 'Declaratory Ruling; 47 CFR § 64.1200(b)(1)-(3)', url: 'https://docs.fcc.gov/public/attachments/FCC-24-17A1.pdf', checked: '2026-11-14', note: 'Ruling read in the FCC PDF and the rule on eCFR. An earlier version of this row implied the opt-out mechanism applies to every artificial-voice call; § 64.1200(b)(3) requires it where the message is advertising or telemarketing, or made under a residential-line exemption.' } },
  // Tennessee ELVIS Act
  { id: 'obl64', title: 'No unauthorized use of a person\'s voice/likeness', framework: 'TN', topic: 'Right of Publicity', type: 'mandatory', effective: '2024-07-01', severity: 'critical', summary: 'A person is liable to a civil action for knowingly using an individual\'s name, photograph, voice or likeness for advertising, fundraising or solicitation without consent, or for making an individual\'s voice or likeness available to the public knowing the use was not authorized. "Voice" includes a simulation of the individual\'s voice.', source: { tier: 'primary', citation: 'Tennessee Public Chapter No. 588 (2024), House Bill 2091 / Senate Bill 2096, Ensuring Likeness, Voice, and Image Security (ELVIS) Act of 2024', provision: 'Tenn. Code Ann. § 47-25-1105(a)(1)-(2); § 47-25-1102 ("voice")', url: 'https://publications.tnsosfiles.com/acts/113/pub/pc0588.pdf', checked: '2026-11-14', note: 'Read in the public chapter on the Tennessee Secretary of State site. Takes effect 1 July 2024. An earlier version of this row described a general prohibition; the text creates civil liability for the specific knowing uses described here.' } },
  { id: 'obl65', title: 'No distribution of unauthorized voice-cloning tools', framework: 'TN', topic: 'Secondary Liability', type: 'mandatory', effective: '2024-07-01', severity: 'high', summary: 'A person is liable to a civil action for distributing or making available an algorithm, software, tool or other technology whose primary purpose or function is producing a particular, identifiable individual\'s photograph, voice or likeness, with knowledge that doing so was not authorized.', source: { tier: 'primary', citation: 'Tennessee Public Chapter No. 588 (2024), House Bill 2091 / Senate Bill 2096, Ensuring Likeness, Voice, and Image Security (ELVIS) Act of 2024', provision: 'Tenn. Code Ann. § 47-25-1105(a)(3)', url: 'https://publications.tnsosfiles.com/acts/113/pub/pc0588.pdf', checked: '2026-11-14', note: 'Read in the public chapter on the Tennessee Secretary of State site. Takes effect 1 July 2024.' } },
  // IEEE 7000-2021
  { id: 'obl66', title: 'Translate stakeholder values into ethical value requirements', framework: 'IEEE', topic: 'Value-Based Design', type: 'recommended', effective: '2021-09-15', severity: 'medium', summary: 'IEEE 7000 sets out processes for eliciting and prioritizing ethical values with stakeholders during concept exploration and development, and for carrying them into ethical requirements.', source: { tier: 'primary', citation: 'IEEE Std 7000-2021, IEEE Standard Model Process for Addressing Ethical Concerns during System Design (approved 16 June 2021; published 15 September 2021)', provision: 'Abstract', url: 'https://standards.ieee.org/ieee/7000/6781/', checked: '2026-11-14', note: 'Only the abstract on the IEEE Standards Association page was read; the clauses of the standard were not. The abstract supports the general process described here but not any clause-level detail.' } },
  { id: 'obl67', title: 'Maintain an ethical-values traceability record', framework: 'IEEE', topic: 'Documentation', type: 'recommended', effective: '2021-09-15', severity: 'medium', summary: 'IEEE 7000 describes processes that provide traceability of ethical values through the concept of operations, ethical requirements and ethical risk-based design.', source: { tier: 'primary', citation: 'IEEE Std 7000-2021, IEEE Standard Model Process for Addressing Ethical Concerns during System Design (approved 16 June 2021; published 15 September 2021)', provision: 'Abstract', url: 'https://standards.ieee.org/ieee/7000/6781/', checked: '2026-11-14', note: 'Only the abstract on the IEEE Standards Association page was read; the clauses of the standard were not. The abstract supports the general process described here but not any clause-level detail.' } },
  // Vietnam Law on AI
  { id: 'obl68', title: 'Impact and conformity assessment for high-risk AI', framework: 'VN', topic: 'Risk Management', type: 'mandatory', effective: '2026-03-01', severity: 'critical', summary: 'Operators of high-risk AI systems must carry out an impact assessment, identify risks and publish the assessment report (confidential content excepted); high-risk systems need a mandatory conformity assessment before being put into use; providers must self-classify medium- and high-risk systems and notify the competent authority.', source: { tier: 'official-guidance', citation: 'Law on Artificial Intelligence No. 134/2025/QH15 (Viet Nam), passed by the National Assembly 10 December 2025, in force 1 March 2026', url: 'https://xaydungchinhsach.chinhphu.vn/nhung-noi-dung-dang-chu-y-cua-luat-tri-tue-nhan-tao-119260212091614393.htm', checked: '2026-11-14', note: 'No official English text was found. This row rests on a Vietnamese-language summary of the Law published by the Government Portal (chinhphu.vn, 12 February 2026); the Law itself, published at vanban.chinhphu.vn, was not read, so no article numbers are given. Details in an earlier version of this row that the summary does not state (grace periods to 2027, logging, reporting to the regulator) were removed.' } },
  { id: 'obl69', title: 'Transparency, labelling & prohibited acts', framework: 'VN', topic: 'Transparency', type: 'mandatory', effective: '2026-03-01', severity: 'high', summary: 'Interaction with AI must be identifiable and AI-generated content labelled. The Law also provides for incident management and prohibits, among other acts, using fabricated or simulated real people or events to deceive or manipulate, exploiting vulnerable groups, and obstructing human oversight of AI systems.', source: { tier: 'official-guidance', citation: 'Law on Artificial Intelligence No. 134/2025/QH15 (Viet Nam), passed by the National Assembly 10 December 2025, in force 1 March 2026', url: 'https://xaydungchinhsach.chinhphu.vn/nhung-noi-dung-dang-chu-y-cua-luat-tri-tue-nhan-tao-119260212091614393.htm', checked: '2026-11-14', note: 'No official English text was found. This row rests on a Vietnamese-language summary of the Law published by the Government Portal (chinhphu.vn, 12 February 2026); the Law itself, published at vanban.chinhphu.vn, was not read, so no article numbers are given. Details in an earlier version of this row that the summary does not state (grace periods to 2027, logging, reporting to the regulator) were removed.' } },
  // NHID-Clinical (author's own voluntary proposal) — listed last, like any other voluntary entry.
  { id: 'obl-nhid-idg', title: 'IDG-01 · Identity Disclosure Gate — disclose non-human identity before any PHI exchange', framework: 'NHID', topic: 'Voice Agent & Non-Human Identity', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Voluntary NHID-Clinical baseline: the calling agent discloses that it is not human before any PHI exchange, and a disclosure counts only if it was heard. It shows the agent said it is automated, not that its other claims are true.', source: { tier: 'primary', citation: 'NHID-Clinical v1.3 baseline specification (public-comment artifact NIST-2025-0035-0026), CC BY 4.0', provision: 'IDG-01', url: 'https://nhid-clinical.org/', checked: '2026-10-01', note: 'Voluntary proposal, not law and not a certification. Reference-implementation work has continued past the published v1.3 baseline; v1.3 remains the citable public artifact.' } },
  { id: 'obl-nhid-pdx', title: 'PDX-01 · Pre-Data Exchange Gate — no protected data until identity is disclosed', framework: 'NHID', topic: 'Voice Agent & Non-Human Identity', type: 'recommended', effective: 'Ongoing', severity: 'high', summary: 'Voluntary NHID-Clinical baseline: no protected data is exchanged until the agent has disclosed its identity, which closes the impersonation-latency window. A disclosure and a request in the same turn still fails. Disclosure is not authorization: authority to receive the data is a separate check.', source: { tier: 'primary', citation: 'NHID-Clinical v1.3 baseline specification (public-comment artifact NIST-2025-0035-0026), CC BY 4.0', provision: 'PDX-01', url: 'https://nhid-clinical.org/', checked: '2026-10-01', note: 'Voluntary proposal, not law and not a certification. Reference-implementation work has continued past the published v1.3 baseline; v1.3 remains the citable public artifact.' } },
  { id: 'obl-nhid-dbc', title: 'DBC-01 · Deceptive Behavior Check — no claim of human status or licensed-professional standing', framework: 'NHID', topic: 'Voice Agent & Non-Human Identity', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Voluntary NHID-Clinical baseline: the agent makes no claim, explicit or implied, to be human or a licensed professional. Judged on the agent\'s own words in the transcript; non-blocking, logged and routed to human review.', source: { tier: 'primary', citation: 'NHID-Clinical v1.3 baseline specification (public-comment artifact NIST-2025-0035-0026), CC BY 4.0', provision: 'DBC-01', url: 'https://nhid-clinical.org/', checked: '2026-10-01', note: 'Voluntary proposal, not law and not a certification. Reference-implementation work has continued past the published v1.3 baseline; v1.3 remains the citable public artifact.' } },
  { id: 'obl-nhid-eit', title: 'EIT-01 · Escalation Implementation Test — a clear human-handoff path, honored on request', framework: 'NHID', topic: 'Voice Agent & Non-Human Identity', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Voluntary NHID-Clinical baseline: a request for a human is honored through a clear handoff path. A handoff counts only when it is recorded with a timestamp and an outcome.', source: { tier: 'primary', citation: 'NHID-Clinical v1.3 baseline specification (public-comment artifact NIST-2025-0035-0026), CC BY 4.0', provision: 'EIT-01', url: 'https://nhid-clinical.org/', checked: '2026-10-01', note: 'Voluntary proposal, not law and not a certification. Reference-implementation work has continued past the published v1.3 baseline; v1.3 remains the citable public artifact.' } },
  { id: 'obl-nhid-atr', title: 'ATR-01 · Audit Trail Requirements — every interaction produces a machine-readable trace', framework: 'NHID', topic: 'Voice Agent & Non-Human Identity', type: 'recommended', effective: 'Ongoing', severity: 'medium', summary: 'Voluntary NHID-Clinical baseline: every interaction produces a machine-readable trace recording what the other four controls decided. It changes no behavior.', source: { tier: 'primary', citation: 'NHID-Clinical v1.3 baseline specification (public-comment artifact NIST-2025-0035-0026), CC BY 4.0', provision: 'ATR-01', url: 'https://nhid-clinical.org/', checked: '2026-10-01', note: 'Voluntary proposal, not law and not a certification. Reference-implementation work has continued past the published v1.3 baseline; v1.3 remains the citable public artifact.' } },
  // ── Researched Dec 2026 ──
  { id: 'obl70', title: "Mark and label synthetic AI output", framework: "KZ", topic: "Transparency", type: 'mandatory', effective: "2026-01-18", severity: "high", summary: "Synthetic AI output may only be distributed with a machine-readable mark and a perceivable warning, and users must be told when goods or services are AI-produced.", source: { tier: "primary", citation: "Law of the Republic of Kazakhstan 'On Artificial Intelligence' No. 230-VIII ZRK of 17.11.2025 (Adilet, Ministry of Justice)", provision: "Art. 21", url: "https://adilet.zan.kz/eng/docs/Z2500000230", checked: "2026-12-01", note: "Read on the official Adilet English version. The 18 Jan 2026 in-force date (Art. 31: 60 days after publication) comes from secondary sources, not the gazette." } },
  { id: 'obl71', title: "No prohibited AI capabilities", framework: "KZ", topic: "Prohibited Practices", type: 'mandatory', effective: "2026-01-18", severity: "critical", summary: "AI that manipulates behaviour subliminally, exploits vulnerabilities, scores people socially, infers protected traits for discrimination or recognises emotions without consent may not be created or operated.", source: { tier: "primary", citation: "Law of the Republic of Kazakhstan 'On Artificial Intelligence' No. 230-VIII ZRK of 17.11.2025 (Adilet, Ministry of Justice)", provision: "Art. 17(3)", url: "https://adilet.zan.kz/eng/docs/Z2500000230", checked: "2026-12-01", note: "Read on the official Adilet English version. The 18 Jan 2026 in-force date (Art. 31: 60 days after publication) comes from secondary sources, not the gazette." } },
  { id: 'obl72', title: "Lifecycle risk management and documentation", framework: "KZ", topic: "Risk Management", type: 'mandatory', effective: "2026-01-18", severity: "high", summary: "Owners and holders of AI systems must run risk management across the lifecycle, updated at least yearly, secure the system and keep documentation.", source: { tier: "primary", citation: "Law of the Republic of Kazakhstan 'On Artificial Intelligence' No. 230-VIII ZRK of 17.11.2025 (Adilet, Ministry of Justice)", provision: "Art. 15(2), Art. 18", url: "https://adilet.zan.kz/eng/docs/Z2500000230", checked: "2026-12-01", note: "Read on the official Adilet English version. The 18 Jan 2026 in-force date (Art. 31: 60 days after publication) comes from secondary sources, not the gazette." } },
  { id: 'obl73', title: "No prohibited AI uses", framework: "PE", topic: "Prohibited Practices", type: 'mandatory', effective: "2026-01-22", severity: "critical", summary: "AI for deceptive manipulation, unlawful mass surveillance, sensitive biometric inference, real-time biometric categorisation in public spaces (with exceptions) or crime prediction by profiling is prohibited.", source: { tier: "primary", citation: "Decreto Supremo N° 115-2025-PCM, Diario Oficial El Peruano, 9 Sep 2025", provision: "Reglamento Art. 22-23", url: "https://busquedas.elperuano.pe/dispositivo/NL/2436426-1", checked: "2026-12-01", note: "In force 90 business days after publication; the 22 Jan 2026 date is from law-firm notes and matches the count. Duties are mandatory but carry no AI-specific sanction; the sectoral phase-in date was computed from the text." } },
  { id: 'obl74', title: "Records, governance and human oversight for high-risk AI", framework: "PE", topic: "Governance", type: 'mandatory', effective: "2026-09-10", severity: "high", summary: "Developers and implementers must keep records on high-risk systems, adopt security and accountability policies and keep trained human oversight able to stop decisions; first for health, education, justice, security and finance, other sectors through 2029.", source: { tier: "primary", citation: "Decreto Supremo N° 115-2025-PCM, Diario Oficial El Peruano, 9 Sep 2025", provision: "Reglamento Art. 31", url: "https://busquedas.elperuano.pe/dispositivo/NL/2436426-1", checked: "2026-12-01", note: "In force 90 business days after publication; the 22 Jan 2026 date is from law-firm notes and matches the count. Duties are mandatory but carry no AI-specific sanction; the sectoral phase-in date was computed from the text." } },
  { id: 'obl75', title: "Tell users about high-risk AI in advance", framework: "PE", topic: "Transparency", type: 'mandatory', effective: "2026-09-10", severity: "high", summary: "Users must be told in advance the purpose, main functions and types of decision of a high-risk AI system, and outcomes affecting rights must be explained, on the same sectoral phase-in.", source: { tier: "primary", citation: "Decreto Supremo N° 115-2025-PCM, Diario Oficial El Peruano, 9 Sep 2025", provision: "Reglamento Art. 25", url: "https://busquedas.elperuano.pe/dispositivo/NL/2436426-1", checked: "2026-12-01", note: "In force 90 business days after publication; the 22 Jan 2026 date is from law-firm notes and matches the count. Duties are mandatory but carry no AI-specific sanction; the sectoral phase-in date was computed from the text." } },
  { id: 'obl76', title: "Disclose AI-made decisions", framework: "SV", topic: "Transparency", type: 'mandatory', effective: "2025-03-11", severity: "medium", summary: "Where AI is used commercially or to give access to rights or services, the user must be told whether the decision was taken directly by AI or driven by it.", source: { tier: "primary", citation: "Asamblea Legislativa de El Salvador, Decreto N.º 234, Ley de Fomento a Inteligencia Artificial y Tecnologías, D.O. N.º 43, Tomo 446, 3 Mar 2025", provision: "Art. 18", url: "https://www.asamblea.gob.sv/sites/default/files/documents/decretos/A0F83A92-B1BA-4A4E-BABF-D56D6E6603A0.pdf", checked: "2026-12-01", note: "Art. 29: in force eight days after publication. The 2025 amendments (D.L. 363) were not reviewed in detail." } },
  { id: 'obl77', title: "Publish and follow a frontier AI framework", framework: "RAISE", topic: "Safety", type: 'mandatory', effective: "2027-01-01", severity: "high", summary: "Large frontier developers must write, publish and follow a frontier AI safety framework and publish transparency reports when deploying a model.", source: { tier: "primary", citation: "N.Y. S6953-B (L.2025 ch. 699, signed 19 Dec 2025); chapter amendment S8828 (L.2026 ch. 96, signed 27 Mar 2026)", provision: "GBL art. 44-B", url: "https://www.nysenate.gov/legislation/bills/2025/S8828", checked: "2026-12-01", note: "Chapter numbers and signing dates read on nysenate.gov; the 1 Jan 2027 start date and the thresholds come from law-firm summaries." } },
  { id: 'obl78', title: "Report critical safety incidents", framework: "RAISE", topic: "Incident Reporting", type: 'mandatory', effective: "2027-01-01", severity: "high", summary: "Covered developers must report critical safety incidents to the state oversight office within the statutory deadline.", source: { tier: "primary", citation: "N.Y. S6953-B (L.2025 ch. 699, signed 19 Dec 2025); chapter amendment S8828 (L.2026 ch. 96, signed 27 Mar 2026)", provision: "GBL art. 44-B", url: "https://www.nysenate.gov/legislation/bills/2025/S8828", checked: "2026-12-01", note: "Chapter numbers and signing dates read on nysenate.gov; the 1 Jan 2027 start date and the thresholds come from law-firm summaries." } },
  { id: 'obl79', title: "Crisis protocol for AI companions", framework: "NYAC", topic: "Safety", type: 'mandatory', effective: "2025-11-05", severity: "critical", summary: "An AI companion may not be offered unless it has a protocol for detecting suicidal ideation and self-harm and referring users to crisis services.", source: { tier: "primary", citation: "N.Y. Gen. Bus. Law §§1700-1704, added by the FY2026 budget (S3008-C, Part U)", provision: "GBL §1701", url: "https://www.nysenate.gov/legislation/laws/GBS/1701", checked: "2026-12-01", note: "Statute text on nysenate.gov. The 5 Nov 2025 effective date is inferred from the Governor's statement that the requirements are in effect, and is not verified." } },
  { id: 'obl80', title: "Tell users the companion is not human", framework: "NYAC", topic: "Transparency", type: 'mandatory', effective: "2025-11-05", severity: "high", summary: "Clear notice at the start of an interaction and at least every three hours in a continuing one that the user is not talking to a human.", source: { tier: "primary", citation: "N.Y. Gen. Bus. Law §§1700-1704, added by the FY2026 budget (S3008-C, Part U)", provision: "GBL §1702", url: "https://www.nysenate.gov/legislation/laws/GBS/1701", checked: "2026-12-01", note: "Statute text on nysenate.gov. The 5 Nov 2025 effective date is inferred from the Governor's statement that the requirements are in effect, and is not verified." } },
  { id: 'obl81', title: "Non-human disclosure and crisis protocol", framework: "CA243", topic: "Safety", type: 'mandatory', effective: "2026-01-01", severity: "critical", summary: "Companion chatbot operators must disclose the chatbot is not human where a user could be misled, and publish a protocol that prevents suicide or self-harm content and refers users to crisis services.", source: { tier: "primary", citation: "Cal. SB 243 (2025), Stats. 2025 ch. 677, approved 13 Oct 2025", provision: "Bus. & Prof. Code §22602", url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB243", checked: "2026-12-01" } },
  { id: 'obl82', title: "Annual report on crisis referrals", framework: "CA243", topic: "Reporting", type: 'mandatory', effective: "2027-07-01", severity: "medium", summary: "Operators must report annually to the Office of Suicide Prevention on crisis referrals and protocols.", source: { tier: "primary", citation: "Cal. SB 243 (2025), Stats. 2025 ch. 677, approved 13 Oct 2025", provision: "Bus. & Prof. Code §22603", url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB243", checked: "2026-12-01" } },
  { id: 'obl83', title: "Clinicians, not tools, make medical-necessity denials", framework: "CA1120", topic: "Human Oversight", type: 'mandatory', effective: "2025-01-01", severity: "critical", summary: "A denial, delay or modification of care on medical-necessity grounds must be made by a licensed clinician, not by the AI or algorithmic tool.", source: { tier: "primary", citation: "Cal. SB 1120 (2024), Stats. 2024 ch. 879, approved 28 Sep 2024", provision: "Ins. Code §10123.135(j)", url: "https://leginfo.legislature.ca.gov/faces/billHistoryClient.xhtml?bill_id=202320240SB1120", checked: "2026-12-01", note: "The Health & Safety Code section number is unverified." } },
  { id: 'obl84', title: "No AI-delivered therapy", framework: "ILWOPR", topic: "Prohibited Practices", type: 'mandatory', effective: "2025-08-01", severity: "critical", summary: "Therapy or psychotherapy services may not be offered or advertised through AI unless a licensed professional conducts them.", source: { tier: "primary", citation: "Illinois Public Act 104-0054 (HB 1806)", provision: "225 ILCS 155", url: "https://ilga.gov/legislation/PublicActs/View/104-0054", checked: "2026-12-01", note: "Public Act number confirmed; the 1 Aug 2025 effective date is unverified." } },
  { id: 'obl85', title: "Publish a frontier AI framework", framework: "IL315", topic: "Safety", type: 'mandatory', effective: "2027-01-01", severity: "high", summary: "Large frontier developers must publish and follow a frontier AI framework covering catastrophic-risk assessment and mitigations, and update it annually.", source: { tier: "primary", citation: "Illinois Public Act 104-0538 (SB 315); ILGA bill status (effective 1 Jan 2027)", provision: "PA 104-0538", url: "https://www.ilga.gov/Legislation/PublicActs/PrinterFriendly/104-0538", checked: "2026-12-01", note: "Penalty amounts and the incident-reporting deadline come from news reports." } },
  { id: 'obl86', title: "Report critical safety incidents", framework: "IL315", topic: "Incident Reporting", type: 'mandatory', effective: "2027-01-01", severity: "high", summary: "Large frontier developers must report critical safety incidents to the state.", source: { tier: "primary", citation: "Illinois Public Act 104-0538 (SB 315); ILGA bill status (effective 1 Jan 2027)", provision: "PA 104-0538", url: "https://www.ilga.gov/Legislation/PublicActs/PrinterFriendly/104-0538", checked: "2026-12-01", note: "Penalty amounts and the incident-reporting deadline come from news reports." } },
  { id: 'obl87', title: "Disclose that a mental health chatbot is AI", framework: "UTMH", topic: "Transparency", type: 'mandatory', effective: "2025-05-07", severity: "high", summary: "Suppliers must disclose AI use before access, after seven days of inactivity and whenever a user asks.", source: { tier: "primary", citation: "Utah Code ch. 13-72a, enacted by Laws of Utah 2025 ch. 269 (H.B. 452)", provision: "Utah Code 13-72a-203", url: "https://le.utah.gov/xcode/Title13/Chapter72a/13-72a-S203.html", checked: "2026-12-01" } },
  { id: 'obl88', title: "No sale or sharing of users' health information", framework: "UTMH", topic: "Data Protection", type: 'mandatory', effective: "2025-05-07", severity: "high", summary: "Identifiable health information and user input may not be sold to or shared with third parties.", source: { tier: "primary", citation: "Utah Code ch. 13-72a, enacted by Laws of Utah 2025 ch. 269 (H.B. 452)", provision: "Utah Code 13-72a-201", url: "https://le.utah.gov/xcode/Title13/Chapter72a/13-72a-S203.html", checked: "2026-12-01" } },
  { id: 'obl89', title: "AI disclosure and self-harm protocol", framework: "COCAI", topic: "Safety", type: 'mandatory', effective: "2026-08-12", severity: "high", summary: "Operators of conversational AI services must disclose that the service is AI, run a self-harm protocol and report annually to the Attorney General.", source: { tier: "primary", citation: "Colorado General Assembly, HB26-1263 (Session Laws 2026, ch. 208, signed 29 May 2026)", provision: "HB26-1263", url: "https://leg.colorado.gov/bills/HB26-1263", checked: "2026-12-01", note: "The 12 Aug 2026 date on the bill page may be the general 90-day date; some duties may start later." } },
  { id: 'obl90', title: "AI companion safeguards", framework: "CT", topic: "Safety", type: 'mandatory', effective: "2027-01-01", severity: "critical", summary: "Operators of AI companions must keep crisis-detection and referral protocols, give recurring non-human disclosures and protect minors from manipulative engagement and sexual content.", source: { tier: "primary", citation: "Conn. Public Act 26-15 (Sub. SB 5), approved 27 May 2026", provision: "PA 26-15 §§4-6", url: "https://prdext2.cga.ct.gov/2026/act/Pa/pdf/2026PA-00015-R00SB-00005-PA.PDF", checked: "2026-12-01", note: "Public Act text read. Effective dates are staggered by section." } },
  { id: 'obl91', title: "Notice of automated employment decisions", framework: "CT", topic: "Employment", type: 'mandatory', effective: "2027-10-01", severity: "high", summary: "Deployers of automated employment decision technology must disclose its use and give written notice before a decision where it is a substantial factor.", source: { tier: "primary", citation: "Conn. Public Act 26-15 (Sub. SB 5), approved 27 May 2026", provision: "PA 26-15 §§7-14", url: "https://prdext2.cga.ct.gov/2026/act/Pa/pdf/2026PA-00015-R00SB-00005-PA.PDF", checked: "2026-12-01", note: "Public Act text read. Effective dates are staggered by section." } },
  { id: 'obl92', title: "AI disclosure and minor safeguards", framework: "GA", topic: "Safety", type: 'mandatory', effective: "2027-07-01", severity: "high", summary: "Operators of AI companion chatbots must disclose AI status, verify age where required, limit features for minors and keep crisis protocols.", source: { tier: "primary", citation: "Georgia SB 540 (2026), Act 518; Governor's 2026 signed-legislation list", provision: "SB 540 §1", url: "https://gov.georgia.gov/executive-action/legislation/signed-legislation/2026", checked: "2026-12-01", note: "Signing confirmed via official-site index; the exact signing date (11 or 15 May 2026) is not confirmed. Read via search-engine extracts of the cited pages, not a full page read." } },
  { id: 'obl93', title: "Recurring disclosure and crisis protocol", framework: "WA", topic: "Safety", type: 'mandatory', effective: "2027-01-01", severity: "critical", summary: "Operators must give non-human disclosures at intervals, keep a self-harm detection and response protocol and avoid manipulative engagement techniques.", source: { tier: "primary", citation: "Wash. SHB 2225 (2026), Laws of 2026 ch. 168 (RCW 19.440), approved 24 Mar 2026", provision: "RCW 19.440", url: "https://app.leg.wa.gov/billsummary?BillNumber=2225&Year=2025", checked: "2026-12-01", note: "Obligation detail from a policy tracker (secondary)." } },
  { id: 'obl94', title: "Non-human notice and crisis protocol", framework: "OR", topic: "Safety", type: 'mandatory', effective: "2027-01-01", severity: "critical", summary: "Operators must give a non-human notice where a reasonable person could be misled and keep a crisis detection and referral protocol.", source: { tier: "primary", citation: "Oregon Laws 2026, ch. 85 (SB 1546)", provision: "Or Laws 2026 ch. 85 §1", url: "https://olis.oregonlegislature.gov/liz/2026R1/Measures/Overview/SB1546", checked: "2026-12-01", note: "Chapter number read on OLIS; the 1 Jan 2027 effective date comes from secondary sources." } },
  { id: 'obl95', title: "Conversational AI operator duties", framework: "IA", topic: "Safety", type: 'mandatory', effective: "2027-07-01", severity: "high", summary: "Operators must give recurring AI disclosures, protect minors and keep crisis-response protocols.", source: { tier: "primary", citation: "Iowa Acts 2026, ch. 1068 (SF 2417); Iowa Legislature enrolled-bills list", provision: "2026 Iowa Acts ch. 1068", url: "https://www.legis.iowa.gov/law/statutory/acts/enrolledBills", checked: "2026-12-01", note: "Signed 2 May 2026; effective 1 Jul 2026 with duties applicable from 1 Jul 2027. Read via search-engine extracts of the cited pages, not a full page read." } },
  { id: 'obl96', title: "Conversational AI operator duties", framework: "ID", topic: "Safety", type: 'mandatory', effective: "2027-07-01", severity: "high", summary: "Operators must meet disclosure requirements, protect minors and keep crisis-response protocols.", source: { tier: "primary", citation: "Idaho Legislature, 2026 Enacted Legislation (S 1297 aa, signed 31 Mar 2026)", provision: "Idaho Code Title 48, ch. 21", url: "https://legislature.idaho.gov/sessioninfo/2026/law/", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { id: 'obl97', title: "Disclose AI chatbots in commerce", framework: "ME", topic: "Transparency", type: 'mandatory', effective: "2025-09-24", severity: "high", summary: "A business must clearly disclose that a consumer is dealing with AI where the chatbot could make a reasonable consumer think they are dealing with a human.", source: { tier: "primary", citation: "Maine Revisor, 10 M.R.S. §1500-DD (P.L. 2025, c. 294)", provision: "10 M.R.S. §1500-DD", url: "https://legislature.maine.gov/statutes/10/title10sec1500-DD.html", checked: "2026-12-01", note: "Statute text confirmed; the effective date is not verified." } },
  { id: 'obl98', title: "No AI mental-health care", framework: "NV", topic: "Prohibited Practices", type: 'mandatory', effective: "2025-07-01", severity: "critical", summary: "No AI system may be offered that performs, or claims to perform, professional mental or behavioral health care.", source: { tier: "primary", citation: "Nev. AB 406 (83rd Sess. 2025), enrolled; NRS ch. 433 and 629", provision: "NRS ch. 433", url: "https://archive.leg.state.nv.us/Session/83rd2025/Bills/AB/AB406_EN.pdf", checked: "2026-12-01", note: "The 1 Jul 2025 effective date comes from a law-firm note." } },
  { id: 'obl99', title: "Standards for AI in utilization review", framework: "MD", topic: "Human Oversight", type: 'mandatory', effective: "2025-10-01", severity: "high", summary: "AI tools used in utilization review must meet statutory standards, including clinician involvement in adverse determinations, and carriers must report their use quarterly.", source: { tier: "primary", citation: "Maryland HB 820 (2025), Chapter 747; MIA Bulletin 25-9", provision: "Md. Ins. §15-10B-05.1", url: "https://mgaleg.maryland.gov/mgawebsite/legislation/details/hb0820?ys=2025RS", checked: "2026-12-01" } },
  { id: 'obl100', title: "Large platforms show AI provenance data", framework: "CA", topic: "Transparency", type: 'mandatory', effective: "2027-01-01", severity: "high", summary: "Large online platforms (over 2 million monthly users) must detect provenance data in content they distribute, show users when it indicates AI generation or a capture device, and let users inspect it in the interface, by a link or by download; they must not knowingly strip it. Nothing is owed for provenance data that does not meet widely adopted standards. GenAI hosting platforms may not knowingly offer GenAI systems that do not place the required disclosures.", source: { tier: "primary", citation: "Cal. AB 853 (2025), Stats. 2025 ch. 674, as amended by AB 2713 (2026), Stats. 2026 ch. 856", provision: "Bus. & Prof. Code §§22757.3.1-22757.3.2", url: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=BPC&division=8.&title=&part=&chapter=25.&article=", checked: "2026-12-14" } },
  { id: 'obl101', title: "No unsafe AI companion features for minors", framework: "NYMIN", topic: "Safety", type: 'mandatory', effective: "2027-01-01", severity: "critical", summary: "AI companion operators must not offer features the law defines as unsafe for minors to a New York user unless they have determined, with permitted age-assurance methods, that the user is not a minor; they must also offer a way to check age without government-issued ID.", source: { tier: "primary", citation: "N.Y. S9051-B / A10379-C (2025-26), signed by the Governor", provision: "Gen. Bus. Law art. 48, §§1800-1805", url: "https://www.nysenate.gov/legislation/bills/2025/S9051/amendment/B", checked: "2026-12-14" } },
  { id: 'obl102', title: "Child-safety risk assessment and safeguards for companion chatbots", framework: "CA1119", topic: "Safety", type: 'mandatory', effective: "2027-07-01", severity: "critical", summary: "Before launching or substantially changing a companion chatbot, operators must document a child-safety risk assessment and mitigations; where children may use it, they must publish a child safety policy and apply crisis protocols, parent-only default limits, recurring AI disclosures and bans on harmful outputs, behavioral ads and sale of children's data.", source: { tier: "primary", citation: "Cal. SB 1119 (2026), Adam's Law, Stats. 2026 ch. 190", provision: "Bus. & Prof. Code §§21811-21813", url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1119", checked: "2026-12-14" } },
  { id: 'obl103', title: "Independent child-safety audit of companion chatbots", framework: "CA1119", topic: "Reporting", type: 'mandatory', effective: "2029-01-01", severity: "high", summary: "Operators must have an independent child-safety audit by 1 Jan 2029 (or before first launch, if later) and every two years, send a summary to the Attorney General and post a high-level summary. Operators with under $500 million in revenue are exempt until 2032.", source: { tier: "primary", citation: "Cal. SB 1119 (2026), Adam's Law, Stats. 2026 ch. 190", provision: "Bus. & Prof. Code §21814", url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1119", checked: "2026-12-14", note: "Two alternative versions of §21814 depend on whether AB 1405 (2025-26) took effect; both set the same audit deadline." } },
  { id: 'obl100', title: "Say when a robocall uses an AI voice", framework: "CA2905", topic: "Disclosure", type: 'mandatory', effective: "2025-01-01", severity: "high", summary: "A call placed with an automatic dialing-announcing device must open with a live, unrecorded announcement. That announcement must now also tell the person called if the prerecorded message uses an artificial voice generated or significantly altered using AI.", source: { tier: "primary", citation: "Cal. Pub. Util. Code §2874, as amended by AB 2905 (Ch. 316, Stats. 2024)", provision: "§2874(a)(3), (c)(2)", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=2874", checked: "2026-12-10", note: "Code text and chaptering read on the California Legislature’s site." } },
  { id: 'obl101', title: "Disclose generative AI on patient calls, at the start and the end", framework: "CA3030", topic: "Disclosure", type: 'mandatory', effective: "2025-01-01", severity: "high", summary: "A patient communication about clinical information that generative AI produced must carry a disclaimer. On audio it is spoken at the start and the end of the interaction; in chat it stays on screen throughout.", source: { tier: "primary", citation: "Cal. Health & Safety Code §1339.75 (AB 3030, 2024)", provision: "§1339.75(a)(1)(A)–(D)", url: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=2.13.&division=2.&lawCode=HSC&part=&title=", checked: "2026-12-10", note: "Code text read on the California Legislature’s site. Exempt where a licensed provider read and reviewed the communication (§1339.75(b))." } },
  { id: 'obl102', title: "Tell patients how to reach a human", framework: "CA3030", topic: "Human Oversight", type: 'mandatory', effective: "2025-01-01", severity: "high", summary: "The same communications must give clear instructions for contacting a human health care provider, employee or other appropriate person.", source: { tier: "primary", citation: "Cal. Health & Safety Code §1339.75 (AB 3030, 2024)", provision: "§1339.75(a)(2)", url: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?article=&chapter=2.13.&division=2.&lawCode=HSC&part=&title=", checked: "2026-12-10", note: "Code text read on the California Legislature’s site." } },
  { id: 'obl103', title: "Never imply a licensed human is giving the care", framework: "CA489", topic: "Voice Agent & Non-Human Identity", type: 'mandatory', effective: "2026-01-01", severity: "critical", summary: "An AI system may not use words, letters or phrases, in its advertising or its functionality, that indicate or imply its care, advice, reports or assessments come from a licensed health professional.", source: { tier: "primary", citation: "California AB 489 (2025–2026), Bus. & Prof. Code ch. 15.5", provision: "Bus. & Prof. Code §4999.9", url: "https://leginfo.legislature.ca.gov/faces/billTextClient.xhtml?bill_id=202520260AB489", checked: "2026-12-10", note: "Chaptered text read via search-engine extracts, not a full page read. Chaptered 11 Oct 2025; the 1 Jan 2026 operative date follows the default rule for a non-urgency statute." } },
  { id: 'obl104', title: "No “the AI acted on its own” defense", framework: "CA316", topic: "Accountability", type: 'mandatory', effective: "2026-01-01", severity: "high", summary: "A defendant who developed, modified or used AI alleged to have caused harm may not assert that the AI autonomously caused it.", source: { tier: "primary", citation: "Cal. Civ. Code §1714.46 (AB 316, Ch. 672, Stats. 2025)", provision: "§1714.46(b)", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=CIV&sectionNum=1714.46.", checked: "2026-12-10", note: "Code text and chaptering (13 Oct 2025) read on the California Legislature’s site. The 1 Jan 2026 operative date follows the default rule for a non-urgency statute." } },
  { id: 'obl105', title: "Get written consent before artificial-voice robocalls", framework: "PA", topic: "Consent", type: 'mandatory', effective: "2026-10-18", severity: "critical", summary: "A robocall, now defined to include automated calls that deliver prerecorded or artificial-voice messages, may not be made to a residential, business or wireless line without the called party’s prior express written consent, unless it is for emergency purposes or otherwise exempt.", source: { tier: "primary", citation: "Pennsylvania Act 47 of 2026 (SB 992), amending the Telemarketer Registration Act (Act 147 of 1996)", provision: "Definition of “robocall”; unlawful acts (11)", url: "https://www.palegis.us/WU01/LI/LI/US/HTM/2026/0/0047..HTM", checked: "2026-12-10", note: "Act text read on the General Assembly’s site. It takes effect 90 days after approval on 20 Jul 2026; the 18 Oct 2026 date is computed, not stated." } },
  { id: 'obl106', title: "No synthetic messaging that deceives", framework: "PA", topic: "Prohibited Practices", type: 'mandatory', effective: "2026-10-18", severity: "high", summary: "Using any technology, or synthetic or computer-generated messaging, to defraud, deceive or mislead a telephone subscriber is unlawful.", source: { tier: "primary", citation: "Pennsylvania Act 47 of 2026 (SB 992), amending the Telemarketer Registration Act (Act 147 of 1996)", provision: "Unlawful acts (13)", url: "https://www.palegis.us/WU01/LI/LI/US/HTM/2026/0/0047..HTM", checked: "2026-12-10", note: "Act text read on the General Assembly’s site. Effective date computed as above." } },
  { id: 'obl107', title: "Disclose AI-generated content in ads, audio included", framework: "PA99", topic: "Disclosure", type: 'mandatory', effective: "2026-12-21", severity: "high", summary: "An ad that uses AI-generated or significantly modified content in a way that could mislead about what is advertised must say so clearly, in the same medium, the first time the content is presented. Spoken disclosures must be audible and understandable.", source: { tier: "primary", citation: "Pennsylvania Act 99 of 2026 (SB 806), Artificial Intelligence Deceptive Advertising Act", provision: "§§3–4", url: "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?sessind=0&actnum=99&txttype=htm&sessyr=2026", checked: "2026-12-10", note: "Act text read on the General Assembly’s site. It takes effect 60 days after approval on 22 Oct 2026; the 21 Dec 2026 date is computed. Civil fine up to $3,000 (§5)." } },
  { id: 'obl108', title: "No fraud with a computer-generated voice", framework: "AZ", topic: "Prohibited Practices", type: 'mandatory', effective: "2025-09-26", severity: "critical", summary: "Using a computer-generated voice recording, image or video of another person with intent to defraud is criminal impersonation.", source: { tier: "primary", citation: "Arizona SB 1295 (2025), Laws 2025, ch. 184", provision: "A.R.S. §13-2006(A)(4)", url: "https://www.azleg.gov/legtext/57leg/1r/laws/0184.htm", checked: "2026-12-10", note: "Chapter text read via search-engine extracts, not a full page read. The 26 Sep 2025 general effective date comes from a secondary source." } },
  { id: 'obl109', title: "No automated adverse determinations", framework: "TX815", topic: "Human Oversight", type: 'mandatory', effective: "2025-09-01", severity: "critical", summary: "A utilization review agent may not use an automated decision system to make an adverse determination, wholly or partly. The Department of Insurance may audit the agent’s use of such systems.", source: { tier: "primary", citation: "Texas SB 815, 89th Leg. (R), enrolled", provision: "Ins. Code §4201.156", url: "https://capitol.texas.gov/tlodocs/89R/billtext/html/SB00815F.htm", checked: "2026-12-10", note: "Enrolled text read via search-engine extracts, not a full page read. The 1 Sep 2025 effective date comes from a policy tracker." } },
  { id: 'obl110', title: "AI may not be the sole basis for a denial", framework: "NE", topic: "Human Oversight", type: 'mandatory', effective: "2026-01-01", severity: "high", summary: "AI output may not be the sole basis for denying, delaying or modifying health care services on medical-necessity grounds, and AI use in utilization review must be disclosed.", source: { tier: "secondary", citation: "American Medical Association, State Legislative Activity: AI in health care (Nov 2025); Nebraska LB 77 (2025)", provision: "LB 77, Ensuring Transparency in Prior Authorization Act", url: "https://www.ama-assn.org/system/files/issue-brief-state-legislative-update-ai-health-care.pdf", checked: "2026-12-10", note: "The slip law is on the Nebraska Legislature site but was not read here. Dates come from a policy tracker." } },
  { id: 'obl111', title: "Human review before AI downcoding; disclose AI use", framework: "INHB", topic: "Human Oversight", type: 'mandatory', effective: "2026-07-01", severity: "high", summary: "An insurer may not use AI as the sole basis to downcode a claim without a human reviewing the medical record, and must disclose AI use in prior-authorization adverse determinations and downcoding.", source: { tier: "secondary", citation: "AI Laws by State, Healthcare AI tracker: Indiana HB 1271 (P.L. 88-2026)", url: "https://www.ailawsbystate.com/tools/healthcare-ai-tracker", checked: "2026-12-10", note: "Read from a policy tracker that states it checked each enacted row against the official record on 5 Dec 2026. The statute text was not read here." } },
  { id: 'obl112', title: "AI may not be the sole means of denial", framework: "WA5395", topic: "Human Oversight", type: 'mandatory', effective: "2026-06-11", severity: "high", summary: "AI may not be the sole means to deny, delay or modify health care services; medical-necessity denials need review by a licensed provider.", source: { tier: "secondary", citation: "AI Laws by State, Healthcare AI tracker: Washington SB 5395 (Laws of 2026, ch. 157)", url: "https://www.ailawsbystate.com/tools/healthcare-ai-tracker", checked: "2026-12-10", note: "Read from a policy tracker that states it checked each enacted row against the official record on 5 Dec 2026. The statute text was not read here." } },
  { id: 'obl113', title: "A clinician decides denials; disclose AI use", framework: "AL", topic: "Human Oversight", type: 'mandatory', effective: "2026-10-01", severity: "high", summary: "A licensed physician or other qualified professional who can evaluate any AI recommendation must make medical-necessity denials of prior authorization, and plans must disclose AI use in utilization review.", source: { tier: "secondary", citation: "AI Laws by State, Healthcare AI tracker: Alabama SB 63 (Act 2026-589)", url: "https://www.ailawsbystate.com/tools/healthcare-ai-tracker", checked: "2026-12-10", note: "Read from a policy tracker that states it checked each enacted row against the official record on 5 Dec 2026. The statute text was not read here." } },
];

export interface StateAILaw {
  name: string;
  postalCode: string;
  status: 'binding' | 'none';
  frameworkSlug?: string;
}

export const STATE_AI_LAWS: StateAILaw[] = [
  { name: 'Alabama', postalCode: 'AL', status: 'binding', frameworkSlug: 'al-sb-63' },
  { name: 'Alaska', postalCode: 'AK', status: 'none' },
  { name: 'Arizona', postalCode: 'AZ', status: 'binding', frameworkSlug: 'az-sb-1295' },
  { name: 'Arkansas', postalCode: 'AR', status: 'none' },
  { name: 'California', postalCode: 'CA', status: 'binding', frameworkSlug: 'california-ai-transparency-act' },
  { name: 'Colorado', postalCode: 'CO', status: 'binding', frameworkSlug: 'colorado-ai-act' },
  { name: 'Connecticut', postalCode: 'CT', status: 'binding', frameworkSlug: "connecticut-pa-26-15" },
  { name: 'Delaware', postalCode: 'DE', status: 'none' },
  { name: 'District of Columbia', postalCode: 'DC', status: 'none' },
  { name: 'Florida', postalCode: 'FL', status: 'none' },
  { name: 'Georgia', postalCode: 'GA', status: 'binding', frameworkSlug: "georgia-sb-540" },
  { name: 'Hawaii', postalCode: 'HI', status: 'binding', frameworkSlug: "hawaii-act-248" },
  { name: 'Idaho', postalCode: 'ID', status: 'binding', frameworkSlug: "idaho-s-1297" },
  { name: 'Illinois', postalCode: 'IL', status: 'binding', frameworkSlug: 'illinois-hb3773' },
  { name: 'Indiana', postalCode: 'IN', status: 'binding', frameworkSlug: 'in-hb-1271' },
  { name: 'Iowa', postalCode: 'IA', status: 'binding', frameworkSlug: "iowa-sf-2417" },
  { name: 'Kansas', postalCode: 'KS', status: 'none' },
  { name: 'Kentucky', postalCode: 'KY', status: 'none' },
  { name: 'Louisiana', postalCode: 'LA', status: 'none' },
  { name: 'Maine', postalCode: 'ME', status: 'binding', frameworkSlug: "maine-chatbot-disclosure" },
  { name: 'Maryland', postalCode: 'MD', status: 'binding', frameworkSlug: "maryland-hb-820" },
  { name: 'Massachusetts', postalCode: 'MA', status: 'none' },
  { name: 'Michigan', postalCode: 'MI', status: 'none' },
  { name: 'Minnesota', postalCode: 'MN', status: 'none' },
  { name: 'Mississippi', postalCode: 'MS', status: 'none' },
  { name: 'Missouri', postalCode: 'MO', status: 'none' },
  { name: 'Montana', postalCode: 'MT', status: 'none' },
  { name: 'Nebraska', postalCode: 'NE', status: 'binding', frameworkSlug: 'ne-lb-77' },
  { name: 'Nevada', postalCode: 'NV', status: 'binding', frameworkSlug: "nevada-ab-406" },
  { name: 'New Hampshire', postalCode: 'NH', status: 'none' },
  { name: 'New Jersey', postalCode: 'NJ', status: 'none' },
  { name: 'New Mexico', postalCode: 'NM', status: 'none' },
  { name: 'New York', postalCode: 'NY', status: 'binding', frameworkSlug: 'nyc-local-law-144' },
  { name: 'North Carolina', postalCode: 'NC', status: 'none' },
  { name: 'North Dakota', postalCode: 'ND', status: 'none' },
  { name: 'Ohio', postalCode: 'OH', status: 'none' },
  { name: 'Oklahoma', postalCode: 'OK', status: 'none' },
  { name: 'Oregon', postalCode: 'OR', status: 'binding', frameworkSlug: "oregon-sb-1546" },
  { name: 'Pennsylvania', postalCode: 'PA', status: 'binding', frameworkSlug: 'pa-act-47-2026' },
  { name: 'Rhode Island', postalCode: 'RI', status: 'binding', frameworkSlug: "rhode-island-ch-376" },
  { name: 'South Carolina', postalCode: 'SC', status: 'none' },
  { name: 'South Dakota', postalCode: 'SD', status: 'none' },
  { name: 'Tennessee', postalCode: 'TN', status: 'binding', frameworkSlug: 'tn-elvis-act' },
  { name: 'Texas', postalCode: 'TX', status: 'binding', frameworkSlug: 'texas-traiga' },
  { name: 'Utah', postalCode: 'UT', status: 'binding', frameworkSlug: 'utah-ai-policy-act' },
  { name: 'Vermont', postalCode: 'VT', status: 'none' },
  { name: 'Virginia', postalCode: 'VA', status: 'none' },
  { name: 'Washington', postalCode: 'WA', status: 'binding', frameworkSlug: "washington-hb-2225" },
  { name: 'West Virginia', postalCode: 'WV', status: 'none' },
  { name: 'Wisconsin', postalCode: 'WI', status: 'none' },
  { name: 'Wyoming', postalCode: 'WY', status: 'none' },
  { name: 'Puerto Rico', postalCode: 'PR', status: 'none' },
];

// Country names match world-atlas/countries-110m.json's properties.name (Natural Earth).
// Coverage here is intentionally limited to countries with a verified status — every other
// country renders as 'unresearched' rather than guessing at a 'none' that hasn't been checked.
export interface CountryAILaw {
  name: string;
  status: 'binding' | 'none';
  frameworkSlug?: string;
  /**
   * An EU member state's own AI statute on top of the EU AI Act. Shown in the
   * panel; it never changes the colour, which stays the instrument that binds.
   */
  supplementSlug?: string;
  /** What the status rests on. A "none" is a finding too, and needs a source. */
  source?: SourceRef;
}

export const COUNTRY_AI_LAWS: CountryAILaw[] = [
  // EU AI Act (Regulation (EU) 2024/1689) binds all member states.
  { name: 'Austria', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Belgium', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Bulgaria', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Croatia', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Cyprus', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Czechia', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Denmark', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Estonia', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Finland', status: 'binding', frameworkSlug: 'eu-ai-act', supplementSlug: "finland-ai-supervision" },
  { name: 'France', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Germany', status: 'binding', frameworkSlug: 'eu-ai-act', supplementSlug: "germany-ki-mig" },
  { name: 'Greece', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Hungary', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Ireland', status: 'binding', frameworkSlug: 'eu-ai-act', supplementSlug: "ireland-ai-act-2026" },
  { name: 'Italy', status: 'binding', frameworkSlug: 'eu-ai-act', supplementSlug: "italy-ai-law" },
  { name: 'Latvia', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Lithuania', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Luxembourg', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Netherlands', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Poland', status: 'binding', frameworkSlug: 'eu-ai-act', supplementSlug: "poland-ai-systems-act" },
  { name: 'Portugal', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Romania', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Slovakia', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Slovenia', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Spain', status: 'binding', frameworkSlug: 'eu-ai-act' },
  { name: 'Sweden', status: 'binding', frameworkSlug: 'eu-ai-act' },
  // Countries with their own verified, binding AI-specific national law.
  { name: 'South Korea', status: 'binding', frameworkSlug: 'korea-ai-basic-act' },
  { name: 'China', status: 'binding', frameworkSlug: 'china-genai-interim-measures' },
  { name: 'India', status: 'binding', frameworkSlug: 'india-it-rules-synthetic-media' },
  // Vietnam: Law on AI No. 134/2025/QH15, a binding risk-based statute in force 1 Mar 2026.
  { name: 'Vietnam', status: 'binding', frameworkSlug: 'vietnam-ai-law' },
  // Researched and confirmed to have no binding AI-specific law as of mid-2026.
  { name: "United Kingdom", status: 'none', source: { tier: "secondary", citation: "IAPP, \"King's Speech signals diffuse UK digital policy agenda but no AI bill\" (May 2026)", url: "https://iapp.org/news/a/king-s-speech-signals-diffuse-uk-digital-policy-agenda-but-no-ai-bill", checked: "2026-12-01", note: "In Northern Ireland, Joint Committee Decision 3/2026 applies only the AI Act's amendments to EU product law. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Canada", status: 'none', source: { tier: "secondary", citation: "Osler, \"Regulation of AI in Canada\"", url: "https://www.osler.com/en/insights/reports/ai-in-canada/regulation-of-ai-in-canada/", checked: "2026-12-01", note: "AIDA died in January 2025 and will not be reintroduced; the June 2026 bills are privacy and online-safety bills. Federal level only." } },
  { name: "Brazil", status: 'none', source: { tier: "primary", citation: "Câmara dos Deputados, ficha de tramitação PL 2338/2023 (awaiting rapporteur's report in the Special Committee on AI, 13 Nov 2026)", url: "https://www.camara.leg.br/proposicoesWeb/fichadetramitacao?idProposicao=2487262", checked: "2026-12-01" } },
  { name: "United States of America", status: 'none', source: { tier: "primary", citation: "Congress.gov, S.146 TAKE IT DOWN Act (Public Law 119-12)", url: "https://www.congress.gov/bill/119th-congress/senate-bill/146", checked: "2026-12-01", note: "The federal TAKE IT DOWN Act covers authentic as well as AI-forged intimate images, so it is not counted as an AI-specific national law. No federal statute preempts state AI law; an executive order cannot." } },
  // Singapore: IMDA's Model AI Governance Framework (incl. its 2026 Agentic AI edition) and MAS AI risk guidelines are voluntary/supervisory, not legislation.
  { name: 'Singapore', status: 'none' },
  // Japan: the 2025 AI Promotion Act is enacted but explicitly soft-law — no fines or penalties, only advisory/disclosure measures.
  { name: "Japan", status: 'none', source: { tier: "secondary", citation: "White & Case, \"Japan's first AI legislation becomes law\"; Clifford Chance, Japan AI Act guidelines (Apr 2026)", url: "https://www.cliffordchance.com/content/dam/cliffordchance/briefings/2026/04/japan-ai-act-guidelines-april-2026.pdf", checked: "2026-12-01", note: "The 2025 AI Promotion Act has no penalties. A November 2026 report says binding orders for advanced-AI developers are under consideration; no bill yet. Read via search-engine extracts of the cited pages, not a full page read." } },
  // ── Researched Dec 2026. Each row cites what it rests on; most "none" rows rest on
  // secondary reporting, and say so. Unclear or low-confidence countries are left
  // unresearched rather than guessed. ──
  { name: "Kazakhstan", status: 'binding', frameworkSlug: "kazakhstan-ai-law", source: { tier: "primary", citation: "Law of the Republic of Kazakhstan 'On Artificial Intelligence' No. 230-VIII ZRK of 17.11.2025 (Adilet, Ministry of Justice)", url: "https://adilet.zan.kz/eng/docs/Z2500000230", checked: "2026-12-01", note: "Read on the official Adilet English version. The 18 Jan 2026 in-force date (Art. 31: 60 days after publication) comes from secondary sources, not the gazette." } },
  { name: "Peru", status: 'binding', frameworkSlug: "peru-ai-regulation", source: { tier: "primary", citation: "Decreto Supremo N° 115-2025-PCM, Diario Oficial El Peruano, 9 Sep 2025", url: "https://busquedas.elperuano.pe/dispositivo/NL/2436426-1", checked: "2026-12-01", note: "In force 90 business days after publication; the 22 Jan 2026 date is from law-firm notes and matches the count. Duties are mandatory but carry no AI-specific sanction; the sectoral phase-in date was computed from the text." } },
  { name: "El Salvador", status: 'binding', frameworkSlug: "el-salvador-ai-law", source: { tier: "primary", citation: "Asamblea Legislativa de El Salvador, Decreto N.º 234, Ley de Fomento a Inteligencia Artificial y Tecnologías, D.O. N.º 43, Tomo 446, 3 Mar 2025", url: "https://www.asamblea.gob.sv/sites/default/files/documents/decretos/A0F83A92-B1BA-4A4E-BABF-D56D6E6603A0.pdf", checked: "2026-12-01", note: "Art. 29: in force eight days after publication. The 2025 amendments (D.L. 363) were not reviewed in detail." } },
  { name: "Taiwan", status: 'none', source: { tier: "secondary", citation: "Baker McKenzie, \"Taiwan: AI Basic Act\" (Jan 2026); NSTC law database", url: "https://www.bakermckenzie.com/en/insight/publications/2026/01/taiwan-ai-basic-act", checked: "2026-12-01", note: "The AI Basic Act (in force 14 Jan 2026) directs government bodies but places no enforceable duties on private actors, so it is not counted as binding. The official text could not be opened." } },
  { name: "Australia", status: 'none', source: { tier: "secondary", citation: "MinterEllison, \"Australian AI regulatory update: November 2026\"", url: "https://www.minterellison.com/articles/australian-ai-regulatory-update-november-2026", checked: "2026-12-01", note: "The government announced on 10 Nov 2026 that it will legislate for frontier AI; bills are expected in 2027. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "New Zealand", status: 'none', source: { tier: "official-guidance", citation: "New Zealand Legislation, Deepfake Digital Harm and Exploitation Bill (Member's Bill 213-1)", url: "https://www.legislation.govt.nz/bill/members/2025/213/en/latest/", checked: "2026-12-01", note: "The bill was at select committee and would amend criminal law rather than regulate AI providers. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Indonesia", status: 'none', source: { tier: "secondary", citation: "Kontan, \"Dua Perpres AI tinggal tunggu tanda tangan Prabowo\" (4 Sep 2026)", url: "https://nasional.kontan.co.id/news/dua-perpres-ai-tinggal-tunggu-tanda-tangan-prabowo", checked: "2026-12-01", note: "Two draft presidential regulations (AI roadmap, AI ethics) awaited signature; recheck. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Malaysia", status: 'none', source: { tier: "secondary", citation: "Bernama, AI Governance Bill to be tabled by early 2027 (29 Oct 2026)", url: "https://bernama.com/en/general/news.php?id=2627235", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Thailand", status: 'none', source: { tier: "secondary", citation: "Tilleke & Gibbins, \"Thailand Releases New Draft Artificial Intelligence Act\" (Jul 2026)", url: "https://www.tilleke.com/insights/thailand-releases-new-draft-artificial-intelligence-act/", checked: "2026-12-01", note: "Draft only, consulted to 14 Aug 2026. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Philippines", status: 'none', source: { tier: "official-guidance", citation: "House of Representatives, 20th Congress AI bills (e.g. HB 11007)", url: "https://docs.congress.hrep.online/legisdocs/basic_20/HB11007.pdf", checked: "2026-12-01", note: "Bills pending; no Republic Act found. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Pakistan", status: 'none', source: { tier: "secondary", citation: "The News, \"Senate bill seeks to regulate AI\"", url: "https://thenews.com.pk/print/1229597-senate-bill-seeks-to-regulate-ai-proposes-billion-rupee-fines", checked: "2026-12-01", note: "National AI Policy 2025 is policy; AI bills pending. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Bangladesh", status: 'none', source: { tier: "secondary", citation: "The Daily Star, \"Draft AI policy targets innovation, better public services\"", url: "https://www.thedailystar.net/business/economy/news/draft-ai-policy-targets-innovation-better-public-services-4090431", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Sri Lanka", status: 'none', source: { tier: "secondary", citation: "Daily Mirror, \"Cabinet approves drafting of Digital Economy Bill\" (9 Jun 2026)", url: "https://www.dailymirror.lk/print/breaking-news/Cabinet-approves-drafting-of-Digital-Economy-Bill/108-342415", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Mongolia", status: 'none', source: { tier: "secondary", citation: "PwC Mongolia, Legal Alert 08/2026", url: "https://www.pwc.com/mn/en/tax_alerts/legal_alert_08_2026.html", checked: "2026-12-01", note: "AI appears in public-information transparency amendments that mainly bind public bodies; no standalone AI law. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Cambodia", status: 'none', source: { tier: "secondary", citation: "Rajah & Tann Cambodia, draft National AI Strategy consultation", url: "https://kh.rajahtannasia.com/?p=66494", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Laos", status: 'none', source: { tier: "secondary", citation: "Tilleke & Gibbins, \"How the Use of Artificial Intelligence Is Regulated in Southeast Asia\"", url: "https://www.tilleke.com/insights/dna-how-the-use-of-artificial-intelligence-is-regulated-in-southeast-asia/", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Nepal", status: 'none', source: { tier: "secondary", citation: "Kathmandu Post, \"Nepal rolls out ambitious AI policy\" (16 Aug 2025)", url: "https://kathmandupost.com/money/2025/08/16/nepal-rolls-out-ambitious-ai-policy", checked: "2026-12-01", note: "National AI Policy 2082 is policy; an umbrella bill is at concept stage. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Mexico", status: 'none', source: { tier: "secondary", citation: "IPIAM, \"Ley de IA en México 2026\"", url: "https://ipiam.edu.mx/blog-ley-inteligencia-artificial-mexico-2026-empresas", checked: "2026-12-01", note: "Senate initiatives pending; DOF not checked after October 2026." } },
  { name: "Argentina", status: 'none', source: { tier: "secondary", citation: "Diario Judicial, 31 Jul 2026", url: "https://www.diariojudicial.com/news-97386-regular-la-ia", checked: "2026-12-01", note: "Several AI bills filed, none enacted; Boletín Oficial not checked." } },
  { name: "Chile", status: 'none', source: { tier: "primary", citation: "Senado de Chile, tramitación Boletín 16821-19", url: "https://tramitacion.senado.cl/appsenado/templates/tramitacion/index.php?boletin_ini=16821-19", checked: "2026-12-01", note: "The AI bill passed the Chamber in Oct 2025 and is in its second stage in the Senate. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Colombia", status: 'none', source: { tier: "secondary", citation: "Porcontar, \"CONPES 4144 y la ley de IA en Colombia\" (Oct 2026)", url: "https://porcontar.com/blog/ley-inteligencia-artificial-colombia/", checked: "2026-12-01", note: "Bills pending; AI policy rests on CONPES 4144." } },
  { name: "Ecuador", status: 'none', source: { tier: "official-guidance", citation: "Asamblea Nacional del Ecuador, \"Pleno archiva Proyecto de Ley de Inteligencia Artificial\"", url: "https://www.asambleanacional.gob.ec/es/noticia/119354-pleno-archiva-proyecto-de-ley-de-inteligencia", checked: "2026-12-01", note: "The AI bill was archived on 15 Sep 2026; a new bill is in committee. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Uruguay", status: 'none', source: { tier: "secondary", citation: "AGESIC (gub.uy), recommendations for AI regulation", url: "https://www.gub.uy/agencia-gobierno-electronico-sociedad-informacion-conocimiento/comunicacion/noticias/recomendaciones-para-regulacion-inteligencia-artificial", checked: "2026-12-01", note: "Law 20.212 Art. 74 only tasks AGESIC with AI policy; IMPO not checked." } },
  { name: "Paraguay", status: 'none', source: { tier: "secondary", citation: "Última Hora, AI bill filed in the Senate (28 Jul 2026)", url: "https://www.ultimahora.com/proyecto-que-regula-la-inteligencia-artificial-ya-tuvo-entrada-en-el-senado", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Costa Rica", status: 'none', source: { tier: "secondary", citation: "OECD.AI Policy Navigator, bill 24.484", url: "https://oecd.ai/en/dashboards/policy-initiatives/law-for-the-implementation-of-artificial-intelligence-ai-systems-24484", checked: "2026-12-01", note: "Several AI bills pending; La Gaceta not checked." } },
  { name: "Panama", status: 'none', source: { tier: "secondary", citation: "La Prensa (Panamá), disputed points in the AI law", url: "https://www.prensa.com/sociedad/sandboxes-territorialidad-y-competencias-los-puntos-en-disputa-para-la-ley-de-ia/", checked: "2026-12-01", note: "Bill 588 passed third debate on 19 Aug 2026 but was partly vetoed; it takes effect on publication if sanctioned, so recheck the Gaceta Oficial." } },
  { name: "Dominican Rep.", status: 'none', source: { tier: "official-guidance", citation: "Presidencia de la República Dominicana, AI ethics code (Decreto 787-26)", url: "https://presidencia.gob.do/noticias/el-gobierno-aprueba-el-codigo-de-etica-de-la-inteligencia-artificial-para-garantizar-un", checked: "2026-12-01", note: "The decree is a public-service ethics code, not a statute binding private actors." } },
  { name: "Jamaica", status: 'none', source: { tier: "official-guidance", citation: "Jamaica Information Service, \"AI Task Force to Develop Draft Policy\"", url: "https://jis.gov.jm/ai-task-force-to-develop-draft-policy-by-november/", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Switzerland", status: 'none', source: { tier: "official-guidance", citation: "KMU portal, \"A consultation draft to regulate AI will be drawn up by early 2027\"", url: "https://www.kmu.admin.ch/en/a-consultation-draft-to-regulate-ai-will-be-drawn-up-by-early-2027", checked: "2026-12-01", note: "Implementing the Council of Europe AI Convention; consultation draft due spring 2027. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Norway", status: 'none', source: { tier: "primary", citation: "EFTA EEA-Lex factsheet 32024R1689", url: "https://www.efta.int/eea-lex/32024R1689", checked: "2026-12-01", note: "The EU AI Act is not yet part of the EEA Agreement (draft Joint Committee Decision under consideration). A national AI Act bill is expected in spring 2027." } },
  { name: "Iceland", status: 'none', source: { tier: "primary", citation: "EFTA EEA-Lex factsheet 32024R1689", url: "https://www.efta.int/eea-lex/32024R1689", checked: "2026-12-01", note: "The EU AI Act is not yet part of the EEA Agreement. No Icelandic AI bill was searched for on Althingi." } },
  { name: "Ukraine", status: 'none', source: { tier: "official-guidance", citation: "Verkhovna Rada Research Service notes on AI regulation (2026)", url: "https://research.rada.gov.ua/en/documents/analyticRSmaterialsDocs_en/industry_policy_en/parliam_rs_indst_en/77918.html", checked: "2026-12-01", note: "A standalone AI law is planned; draft targeted for Q4 2026. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Belarus", status: 'none', source: { tier: "official-guidance", citation: "Official Website of the Republic of Belarus, \"Belarus plans to start drawing up AI bill in 2026\"", url: "https://www.belarus.by/en/government/events/belarus-plans-to-start-drawing-up-ai-bill-in-2026_i_196192.html", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Serbia", status: 'none', source: { tier: "secondary", citation: "Biznis.rs, December 2026 deadline for adopting the AI law (Aug 2026)", url: "https://biznis.rs/vesti/rok-za-usvajanje-zakona-o-vestackoj-inteligenciji-decembar-ove-godine/", checked: "2026-12-01", note: "Draft targeted for adoption in December 2026; recheck soon." } },
  { name: "Albania", status: 'none', source: { tier: "secondary", citation: "Boga & Associates, \"The Draft Law on Artificial Intelligence in Albania\"", url: "https://www.bogalaw.com/pdf/Newsletter%20-%20The%20Draft%20Law%20On%20Artificial%20Intelligence%20in%20Albania.pdf", checked: "2026-12-01", note: "Draft consulted from 29 May 2026. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Macedonia", status: 'none', source: { tier: "secondary", citation: "CMS AI Regulation Scanner, North Macedonia", url: "https://cms.law/en/int/expert-guides/ai-regulation-scanner/north-macedonia", checked: "2026-12-01", note: "The source is undated." } },
  { name: "Bosnia and Herz.", status: 'none', source: { tier: "secondary", citation: "CMS AI Regulation Scanner, Bosnia and Herzegovina", url: "https://cms.law/en/int/expert-guides/ai-regulation-scanner/bosnia-and-herzegovina", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Azerbaijan", status: 'none', source: { tier: "secondary", citation: "Oxford Tech & Justice AI Atlas, Azerbaijan", url: "https://www.techandjustice.bsg.ox.ac.uk/azerbaijans-ai-integration-in-criminal-justice-challenges-and-progress-ai-atlas", checked: "2026-12-01", note: "AI is governed through the 2025-2028 AI Strategy and existing law." } },
  { name: "Turkey", status: 'none', source: { tier: "secondary", citation: "Chambers Practice Guides, Artificial Intelligence 2026: Türkiye", url: "https://practiceguides.chambers.com/practice-guides/artificial-intelligence-2026/turkey", checked: "2026-12-01", note: "AI and deepfake bills pending; latest confirmation spring 2026." } },
  { name: "United Arab Emirates", status: 'none', source: { tier: "secondary", citation: "FTI Consulting, \"The UAE's Federal Authority for Artificial Intelligence and Data\" (2026)", url: "https://www.fticonsulting.com/insights/articles/the-uaes-federal-authority-for-artificial-intelligence-and-data", checked: "2026-12-01", note: "The new federal authority creates no new obligations; free-zone rules are excluded." } },
  { name: "Saudi Arabia", status: 'none', source: { tier: "official-guidance", citation: "CST, public consultation on the Global AI Hub Law (14 Apr 2025)", url: "https://www.cst.gov.sa/en/media-center/news/N2025041401", checked: "2026-12-01", note: "The draft concerns data-centre hosting and has not been reported as enacted; SDAIA principles are non-binding." } },
  { name: "Qatar", status: 'none', source: { tier: "secondary", citation: "Library of Congress, \"FALQs: AI Regulations in the GCC Member States, Part Two\"", url: "https://blogs.loc.gov/law/2024/12/falqs-ai-regulations-in-the-gulf-cooperation-council-member-states-part-two/", checked: "2026-12-01", note: "Only sector-specific central-bank AI guidelines bind." } },
  { name: "Oman", status: 'none', source: { tier: "primary", citation: "Royal Decree No. 50/2026 establishing the Artificial Intelligence Special Zone", url: "https://decree.om/2026/rd20260050/", checked: "2026-12-01", note: "An economic zone with incentives; it does not regulate AI." } },
  { name: "Egypt", status: 'none', source: { tier: "secondary", citation: "Legal 500 Country Guide, Egypt: Artificial Intelligence", url: "https://www.legal500.com/guides/chapter/egypt-artificial-intelligence/", checked: "2026-12-01", note: "A draft AI law has not been enacted. Read via search-engine extracts of the cited pages, not a full page read." } },
  { name: "Nigeria", status: 'none', source: { tier: "secondary", citation: "Digital Policy Alert, \"Nigeria's AI Governance Approach\" (Jul 2026)", url: "https://digitalpolicyalert.org/report/nigeria-ai-governance-approach", checked: "2026-12-01", note: "The Digital Economy and E-Governance Bill, with AI provisions, awaited the Senate." } },
  { name: "Kenya", status: 'none', source: { tier: "secondary", citation: "Cliffe Dekker Hofmeyr, \"Kenya's Artificial Intelligence Bill, 2026\"", url: "https://www.cliffedekkerhofmeyr.com/en/news/publications/2026/Kenya/Corporate-Commercial/corporate-commercial-alert-18-march-Regulating-Emerging-Tech-in-the-Silicon-Savanna-Kenyas-Artificial-Intelligence-Bill-2026", checked: "2026-12-01", note: "The AI Bill 2026 was introduced in the Senate on 19 Feb 2026 and is not reported as enacted." } },
  { name: "South Africa", status: 'none', source: { tier: "official-guidance", citation: "Government Gazette notice publishing the draft National AI Policy for comment (Apr 2026)", url: "https://www.gov.za/sites/default/files/gcis_document/202604/54477gen3880.pdf", checked: "2026-12-01", note: "A policy is not legislation." } },
  { name: "Morocco", status: 'none', source: { tier: "secondary", citation: "Digital Policy Alert, proposed law on regulating AI activity", url: "https://digitalpolicyalert.org/event/29492-proposed-law-on-regulating-ai-activity-including-artificial-intelligence-authority-governance-was-introduced-in-parliament", checked: "2026-12-01", note: "Proposed laws are before Parliament. Claims online that a Moroccan AI law took effect in 2026 appear to confuse it with Vietnam's law." } },
  { name: "Rwanda", status: 'none', source: { tier: "secondary", citation: "CIPIT (Strathmore), East African AI report (Jul 2026)", url: "https://cipit.strathmore.edu/wp-content/uploads/2026/07/EastAfrican-AI-Final.pdf", checked: "2026-12-01", note: "Read via search-engine extracts of the cited pages, not a full page read." } },
];

export const CCM_DOMAINS = ['A&A', 'AIS', 'BCR', 'CCC', 'CEK', 'DCS', 'DSP', 'GRC', 'HRS', 'IAM', 'IPY', 'LOG', 'SEF', 'STA', 'TVM', 'UEM'];

export const MATURITY_LEVELS = [
  { level: 0, label: 'None' },
  { level: 1, label: 'Initial' },
  { level: 2, label: 'Managed' },
  { level: 3, label: 'Defined' },
  { level: 4, label: 'Measured' },
  { level: 5, label: 'Optimized' },
];

export interface ControlIndicator {
  name: string;
  method: string;
  slo: string;
}

export interface Control {
  id: number;
  code: string;
  title: string;
  description: string;
  ccmDomain: string;
  riskTier: 'High-Risk' | 'All Systems';
  priority: 'Critical' | 'High' | 'Medium';
  status: 'Implemented' | 'In Progress' | 'Planned';
  automation: 'automated' | 'semi-automated' | 'manual';
  mappings: Record<string, string[]>;
  indicator: ControlIndicator;
  implementation: string;
}

// 'NIST AI RMF' mappings cite subcategories by NIST's own ids ("GOVERN 1.1", not
// "GOV 1.1") and were reviewed one by one against the official subcategory
// statements in the NIST AI RMF Playbook — see docs/nist-playbook-mapping-review.md.
// A control with no fitting subcategory carries no NIST mapping rather than a loose one.
// nist-playbook.test.ts fails if any id here does not exist in the Playbook data.
export const CONTROLS: Control[] = [
  { id: 1, code: 'CTRL-GRC-001', title: 'AI Governance Board & Charter', riskTier: 'High-Risk', priority: 'Critical', ccmDomain: 'GRC', status: 'Implemented', automation: 'manual',
    description: 'Establish a cross-functional AI Governance Board with documented charter, roles, and decision rights over AI system deployment and oversight.',
    mappings: { 'NIST AI RMF': ['GOVERN 2.1', 'GOVERN 2.3'], 'ISO/IEC 42001': ['5.1', '5.3'], 'EU AI Act': ['Art 4', 'Art 26'] },
    indicator: { name: 'Board Meeting Cadence & Quorum Rate', method: 'Meetings held / scheduled with quorum', slo: '≥90% quorum on monthly cadence' },
    implementation: 'Document charter with mandate, membership (CISO, CLO, CPO, business leads), voting thresholds, and escalation paths. Publish minutes within 5 business days.' },
  { id: 2, code: 'CTRL-GRC-002', title: 'AI Risk Management Program', riskTier: 'High-Risk', priority: 'Critical', ccmDomain: 'GRC', status: 'In Progress', automation: 'manual',
    description: 'Systematic program to identify, assess, treat, and monitor AI-related risks aligned to enterprise risk appetite.',
    mappings: { 'NIST AI RMF': ['GOVERN 1.3', 'MAP 5.1', 'MANAGE 1.3'], 'ISO/IEC 42001': ['8.2', '8.4'], 'EU AI Act': ['Art 9'], 'Colorado AI Act': ['Risk Mgmt Program'] },
    indicator: { name: 'Open Risk Finding Resolution Rate', method: 'Risks closed / total identified per cycle', slo: '≥90% resolved within 30 days of target date' },
    implementation: 'Maintain AI Risk Register with threat, likelihood, impact, owner, and remediation deadline. Conduct quarterly reviews. Escalate critical findings to Board.' },
  { id: 3, code: 'CTRL-GRC-003', title: 'AI Policy & Standards Framework', riskTier: 'All Systems', priority: 'High', ccmDomain: 'GRC', status: 'Implemented', automation: 'manual',
    description: 'Authoritative policy hierarchy governing acceptable AI use, prohibited applications, and mandatory technical standards.',
    mappings: { 'NIST AI RMF': ['GOVERN 1.2', 'GOVERN 1.4'], 'ISO/IEC 42001': ['5.2', '7.5'], 'EU AI Act': ['Art 4'] },
    indicator: { name: 'Policy Coverage & Review Rate', method: 'Policies current (≤12 months) / total active policies', slo: '100% of policies reviewed annually' },
    implementation: 'Publish Acceptable Use Policy, Prohibited AI Use List, Data Governance for AI Standard, and Model Risk Standard. Review annually or after major regulatory updates.' },
  { id: 4, code: 'CTRL-GRC-004', title: 'AI Compliance Obligations Tracker', riskTier: 'All Systems', priority: 'High', ccmDomain: 'GRC', status: 'In Progress', automation: 'semi-automated',
    description: 'Centralized register mapping applicable legal and regulatory obligations (EU AI Act, GDPR, sector rules) to internal controls.',
    mappings: { 'NIST AI RMF': ['GOVERN 1.1'], 'ISO/IEC 42001': ['6.1.1', '9.3'], 'EU AI Act': ['Art 16', 'Art 49'] },
    indicator: { name: 'Obligations Mapped to Controls %', method: 'Obligations with ≥1 mapped control / total obligations', slo: '100%' },
    implementation: 'Maintain register in GRC platform. Tag each obligation with jurisdiction, effective date, control owners, and evidence cadence. Trigger gap analysis on new regulation.' },
  { id: 5, code: 'CTRL-DSP-001', title: 'AI Training Data Governance', riskTier: 'High-Risk', priority: 'Critical', ccmDomain: 'DSP', status: 'In Progress', automation: 'semi-automated',
    description: 'Formal data lineage, quality, and consent controls for datasets used in AI model training and fine-tuning.',
    mappings: { 'NIST AI RMF': ['MAP 2.3', 'MEASURE 2.10'], 'ISO/IEC 42001': ['8.3', '8.6'], 'EU AI Act': ['Art 10'] },
    indicator: { name: 'Training Dataset Documentation Coverage', method: 'Datasets with complete data cards / total training datasets', slo: '100% before model release' },
    implementation: 'Require data cards for all training datasets covering source, collection method, known biases, consent basis, and retention period. Scan for PII before ingestion.' },
  { id: 6, code: 'CTRL-DSP-002', title: 'Personal Data Minimization for AI', riskTier: 'High-Risk', priority: 'High', ccmDomain: 'DSP', status: 'Planned', automation: 'semi-automated',
    description: 'Enforce data minimization, purpose limitation, and storage restriction for personal data processed in AI pipelines.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.10'], 'ISO/IEC 42001': ['8.3'], 'EU AI Act': ['Art 10'], 'GDPR': ['Art 5(1)(b)(c)(e)'] },
    indicator: { name: 'PII Retention Policy Compliance Rate', method: 'AI datasets within retention limits / total datasets', slo: '100%' },
    implementation: 'Apply automated PII scanning to training data pipelines. Enforce retention schedules via data catalog. Document legal basis for each personal data use in AI.' },
  { id: 7, code: 'CTRL-IAM-001', title: 'AI System Access Controls', riskTier: 'All Systems', priority: 'Critical', ccmDomain: 'IAM', status: 'Implemented', automation: 'automated',
    description: 'Role-based access controls (RBAC) enforcing least privilege for AI model endpoints, training infrastructure, and MLOps pipelines.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.7'], 'ISO/IEC 42001': ['8.5'], 'CCM': ['IAM-01', 'IAM-02'], 'HIPAA': ['§164.312(a)(1)', '§164.312(a)(2)(i)', '§164.312(a)(2)(iii)', '§164.312(d)'], 'NHID-Clinical': ['Layer 3 — NHID-Auth v2'] },
    indicator: { name: 'Privileged Access Review Completion Rate', method: 'Accounts reviewed on schedule / total privileged accounts', slo: '100% quarterly' },
    implementation: 'Implement RBAC with model-owner, reviewer, deployer, and read-only roles. Enforce MFA on all privileged AI system access. Quarterly access recertification.' },
  { id: 8, code: 'CTRL-IAM-002', title: 'Non-Human Identity Governance for AI Agents', riskTier: 'High-Risk', priority: 'High', ccmDomain: 'IAM', status: 'Planned', automation: 'automated',
    description: 'Lifecycle management of service accounts, API keys, and machine identities used by AI agents and automated pipelines.',
    mappings: { 'NIST AI RMF': ['GOVERN 1.6', 'GOVERN 1.7', 'MEASURE 2.7'], 'ISO/IEC 42001': ['8.5'], 'EU AI Act': ['Art 17'], 'HIPAA': ['§164.312(a)(2)(i)', '§164.312(d)'] },
    indicator: { name: 'Orphaned Machine Identity Rate', method: 'Active machine identities with no owner / total machine identities', slo: '<1%' },
    implementation: 'Register all AI agent identities in PAM solution. Rotate API keys every 90 days. Automatically disable identities when agent is decommissioned.' },
  { id: 9, code: 'CTRL-LOG-001', title: 'AI Activity Logging & Traceability', riskTier: 'All Systems', priority: 'High', ccmDomain: 'LOG', status: 'In Progress', automation: 'automated',
    description: 'Comprehensive, tamper-evident audit logs for AI model inference requests, training runs, and configuration changes.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.8'], 'ISO/IEC 42001': ['9.1'], 'EU AI Act': ['Art 12', 'Art 19'], 'HIPAA': ['§164.312(b)', '§164.312(c)(1)'] },
    indicator: { name: 'Audit Log Coverage Rate', method: 'AI systems with complete audit logs / total production AI systems', slo: '100%' },
    implementation: 'Configure structured logging for all inference calls (inputs, outputs, model version, user/session). Retain logs for minimum 3 years. Protect with WORM storage.' },
  { id: 10, code: 'CTRL-LOG-002', title: 'AI Performance & Drift Monitoring', riskTier: 'High-Risk', priority: 'High', ccmDomain: 'LOG', status: 'Planned', automation: 'automated',
    description: 'Continuous monitoring of model performance metrics and statistical drift indicators with automated alerting thresholds.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.4', 'MANAGE 4.1'], 'ISO/IEC 42001': ['9.1'], 'EU AI Act': ['Art 9', 'Art 72'] },
    indicator: { name: 'Model Drift Alert Response Time', method: 'Time from drift alert to acknowledged investigation', slo: '<4 hours for critical, <24 hours for high' },
    implementation: 'Deploy monitoring for input distribution shift, prediction drift, and performance degradation. Set automated SLO breach alerts. Trigger re-evaluation workflow on threshold breach.' },
  { id: 11, code: 'CTRL-STA-001', title: 'AI Third-Party & Supplier Oversight', riskTier: 'High-Risk', priority: 'High', ccmDomain: 'STA', status: 'In Progress', automation: 'manual',
    description: 'Due diligence and contractual controls for AI vendors, foundation model providers, and data suppliers.',
    mappings: { 'NIST AI RMF': ['GOVERN 6.1', 'MANAGE 3.1'], 'ISO/IEC 42001': ['8.6'], 'EU AI Act': ['Art 25'] },
    indicator: { name: 'AI Vendor Risk Assessment Coverage', method: 'Critical AI vendors with completed risk assessments / total critical vendors', slo: '100% annually' },
    implementation: 'Conduct AI-specific vendor risk assessments. Require SLAs covering model update notifications, bias testing results, and security incident disclosure within 48 hours.' },
  { id: 12, code: 'CTRL-STA-002', title: 'AI Model Provenance & Documentation', riskTier: 'All Systems', priority: 'High', ccmDomain: 'STA', status: 'In Progress', automation: 'manual',
    description: 'Model cards and technical documentation capturing architecture, training data, evaluation results, and known limitations for all production AI models.',
    mappings: { 'NIST AI RMF': ['MAP 2.2', 'MEASURE 2.9'], 'ISO/IEC 42001': ['8.3', '8.4'], 'EU AI Act': ['Art 11', 'Ann IV'] },
    indicator: { name: 'Model Card Completeness Rate', method: 'Production models with approved model cards / total production models', slo: '100%' },
    implementation: 'Mandate model cards for all production deployments. Include: intended use, out-of-scope uses, evaluation benchmarks, fairness metrics, and contact for reporting issues.' },
  { id: 13, code: 'CTRL-STA-003', title: 'AI System Disclosure & Transparency Notice', riskTier: 'All Systems', priority: 'Medium', ccmDomain: 'STA', status: 'In Progress', automation: 'automated',
    description: 'User-facing disclosure that AI is involved in decisions or content generation, consistent with regulatory transparency requirements.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.8', 'GOVERN 1.4'], 'ISO/IEC 42001': ['8.7'], 'EU AI Act': ['Art 50'], 'Singapore MGF': ['Transparency'], 'Colorado AI Act': ['Consumer Notice'] },
    indicator: { name: 'AI Disclosure Implementation Rate', method: 'User-facing AI touchpoints with disclosure / total touchpoints', slo: '100%' },
    implementation: 'Display plain-language AI disclosure at point of interaction. For GPAI-generated content include labeling. For chatbots, disclose AI nature at session start.' },
  { id: 14, code: 'CTRL-TVM-001', title: 'AI Adversarial Testing & Red-Teaming', riskTier: 'High-Risk', priority: 'Critical', ccmDomain: 'TVM', status: 'Planned', automation: 'manual',
    description: 'Structured adversarial testing program including red-teaming exercises targeting prompt injection, jailbreaks, model extraction, and harmful output generation.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.7', 'MEASURE 2.6'], 'ISO/IEC 42001': ['8.4'], 'EU AI Act': ['Art 9', 'Art 55'], 'OWASP/ATLAS': ['LLM01', 'LLM02'], 'Singapore MGF': ['Testing & Assurance'] },
    indicator: { name: 'Pre-Release Red-Team Coverage Rate', method: 'High-risk AI systems red-teamed before deployment / total high-risk deployments', slo: '100%' },
    implementation: 'Conduct structured red-team exercises before each high-risk system deployment. Document attack surface, test scenarios, findings, and mitigations. Track remediation to closure.' },
  { id: 15, code: 'CTRL-TVM-002', title: 'AI Model Vulnerability Assessment', riskTier: 'All Systems', priority: 'High', ccmDomain: 'TVM', status: 'Planned', automation: 'semi-automated',
    description: 'Periodic assessment of AI model vulnerabilities including membership inference, model inversion, poisoning susceptibility, and supply chain risks in dependencies.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.7', 'MAP 4.2'], 'ISO/IEC 42001': ['8.4'], 'CCM': ['TVM-01', 'TVM-02'], 'OWASP/ATLAS': ['ATLAS TA0001–TA0011'] },
    indicator: { name: 'Critical Vulnerability Remediation Rate', method: 'Critical AI vulns remediated within SLA / total critical vulns', slo: '100% within 30 days' },
    implementation: 'Run AI-specific vulnerability scans quarterly. Include dependency scanning of ML frameworks and model serving infrastructure. Track CVEs for all model serving libraries.' },
  { id: 16, code: 'CTRL-AA-001', title: 'AI Internal Audit Program', riskTier: 'High-Risk', priority: 'High', ccmDomain: 'A&A', status: 'Planned', automation: 'manual',
    description: 'Annual internal audit program verifying AI governance controls, model risk management practices, and regulatory compliance posture.',
    mappings: { 'NIST AI RMF': ['MEASURE 1.2', 'MEASURE 1.3', 'GOVERN 1.5'], 'ISO/IEC 42001': ['9.2'], 'EU AI Act': ['Art 17'] },
    indicator: { name: 'Audit Finding Remediation Rate', method: 'High/critical audit findings closed on time / total high/critical findings', slo: '≥95% within agreed remediation date' },
    implementation: 'Scope annual AI audit to cover governance structure, model risk, data governance, and incident history. Issue findings with risk ratings. Track remediation through to closure.' },
  { id: 17, code: 'CTRL-AA-002', title: 'AI Third-Party Audit & Attestation', riskTier: 'High-Risk', priority: 'Medium', ccmDomain: 'A&A', status: 'Planned', automation: 'manual',
    description: 'Independent external assessment or attestation of AI system controls, particularly for high-risk systems subject to regulatory scrutiny.',
    mappings: { 'NIST AI RMF': ['MEASURE 1.3'], 'ISO/IEC 42001': ['9.2'], 'EU AI Act': ['Art 43', 'Art 44'] },
    indicator: { name: 'External Attestation Currency', method: 'High-risk AI systems with current (≤12 month) external attestation / total', slo: '100% for unacceptable/high-risk systems' },
    implementation: 'Engage accredited conformity assessment body for EU AI Act high-risk system certifications. Schedule external penetration tests and model audit annually.' },
  { id: 18, code: 'CTRL-HRS-001', title: 'Human Override & Escalation Protocols', riskTier: 'High-Risk', priority: 'Critical', ccmDomain: 'HRS', status: 'Planned', automation: 'semi-automated',
    description: 'Defined and tested mechanisms for humans to monitor, intervene in, override, or shut down AI system operations without undue delay.',
    mappings: { 'NIST AI RMF': ['MANAGE 2.4', 'MAP 3.5', 'GOVERN 3.2'], 'ISO/IEC 42001': ['8.9'], 'EU AI Act': ['Art 9', 'Art 14'], 'Colorado AI Act': ['Appeal Rights'] },
    indicator: { name: 'Override Protocol Test Completion Rate', method: 'Scheduled override drills completed / planned drills', slo: '100% semi-annually' },
    implementation: 'Document override procedures per AI system. Implement kill-switch or circuit-breaker pattern for high-risk systems. Test override controls in staging semi-annually.' },
  { id: 19, code: 'CTRL-HRS-002', title: 'AI Workforce Competency & Ethics Training', riskTier: 'All Systems', priority: 'High', ccmDomain: 'HRS', status: 'In Progress', automation: 'manual',
    description: 'Role-based AI literacy, ethics, and governance training for all employees involved in AI development, deployment, or oversight.',
    mappings: { 'NIST AI RMF': ['GOVERN 2.2', 'MAP 3.4'], 'ISO/IEC 42001': ['7.2', '7.3'], 'EU AI Act': ['Art 4'] },
    indicator: { name: 'AI Training Completion Rate', method: 'Staff in AI roles with current training certification / total staff in AI roles', slo: '≥95% annually' },
    implementation: 'Develop role-tiered curriculum: AI Literacy (all staff), AI Ethics & Governance (practitioners), Model Risk (validators). Require annual recertification. Track in LMS.' },
  { id: 20, code: 'CTRL-AIS-001', title: 'AI API Security & Input Validation', riskTier: 'All Systems', priority: 'High', ccmDomain: 'AIS', status: 'In Progress', automation: 'automated',
    description: 'Input sanitization, rate limiting, and output filtering controls on AI model APIs to prevent abuse, prompt injection, and data exfiltration.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.7', 'MANAGE 2.2'], 'ISO/IEC 42001': ['8.5'], 'CCM': ['AIS-01', 'AIS-04'] },
    indicator: { name: 'API Abuse Incident Rate', method: 'AI API security incidents per month per deployed endpoint', slo: '<1 per endpoint per quarter' },
    implementation: 'Implement input validation, max token limits, PII output scanning, and rate limiting on all AI API endpoints. Log all requests. Alert on anomalous patterns.' },
  { id: 21, code: 'CTRL-BCR-001', title: 'AI System Continuity & Recovery Planning', riskTier: 'All Systems', priority: 'Medium', ccmDomain: 'BCR', status: 'Planned', automation: 'manual',
    description: 'Business continuity and disaster recovery plans covering AI system outages, model rollback procedures, and fallback to non-AI processes.',
    mappings: { 'NIST AI RMF': ['MANAGE 2.4', 'MANAGE 2.1'], 'ISO/IEC 42001': ['8.8'], 'CCM': ['BCR-01', 'BCR-02'], 'HIPAA': ['§164.312(a)(2)(ii)'] },
    indicator: { name: 'AI System RTO Achievement Rate', method: 'AI system recoveries within defined RTO / total recovery events', slo: '≥99% within RTO' },
    implementation: 'Define RTO/RPO for each AI system by criticality. Implement model versioning enabling rapid rollback. Test failover to rule-based fallback for high-risk systems annually.' },
  { id: 22, code: 'CTRL-CCC-001', title: 'AI Model Change Management', riskTier: 'All Systems', priority: 'High', ccmDomain: 'CCC', status: 'In Progress', automation: 'semi-automated',
    description: 'Structured change management process governing model updates, retraining, version promotion, and configuration changes in AI production environments.',
    mappings: { 'NIST AI RMF': ['MANAGE 4.1', 'MANAGE 4.3'], 'ISO/IEC 42001': ['8.4'], 'CCM': ['CCC-01', 'CCC-04'] },
    indicator: { name: 'Unauthorized Production Change Rate', method: 'AI production changes without approved change record / total changes', slo: '0%' },
    implementation: 'Gate all model promotions through change advisory board (or automated policy check). Require impact assessment, rollback plan, and post-deployment monitoring for 72 hours.' },
  { id: 23, code: 'CTRL-CEK-001', title: 'AI Data Encryption & Key Management', riskTier: 'All Systems', priority: 'High', ccmDomain: 'CEK', status: 'Implemented', automation: 'automated',
    description: 'Encryption-at-rest and in-transit standards for AI training data, model weights, and inference payloads, with formal key management lifecycle.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.7'], 'ISO/IEC 42001': ['8.5'], 'CCM': ['CEK-01', 'CEK-02', 'CEK-03'], 'HIPAA': ['§164.312(a)(2)(iv)', '§164.312(e)(1)', '§164.312(e)(2)(ii)'], 'NHID-Clinical': ['Layer 3 — NHID-Auth v2'] },
    indicator: { name: 'Encryption Standards Compliance Rate', method: 'AI data stores meeting encryption standard / total AI data stores', slo: '100%' },
    implementation: 'Enforce AES-256 at rest, TLS 1.3 in transit for all AI data. Store model weights in encrypted model registry. Rotate encryption keys annually. Audit key access quarterly.' },
  { id: 24, code: 'CTRL-DCS-001', title: 'AI Compute Environment Isolation', riskTier: 'All Systems', priority: 'Medium', ccmDomain: 'DCS', status: 'Implemented', automation: 'automated',
    description: 'Network segmentation and compute isolation controls separating AI training environments, inference infrastructure, and production data from development and internet exposure.',
    mappings: { 'NIST AI RMF': ['MEASURE 2.7'], 'ISO/IEC 42001': ['8.5'], 'CCM': ['DCS-01', 'DCS-06'] },
    indicator: { name: 'Environment Segregation Compliance Rate', method: 'AI environments with documented and validated isolation / total environments', slo: '100%' },
    implementation: 'Deploy AI training workloads in isolated VPCs without internet egress. Enforce GPU node isolation. Apply network micro-segmentation between inference and data tiers.' },
  { id: 25, code: 'CTRL-IPY-001', title: 'AI Model Portability & Interoperability', riskTier: 'All Systems', priority: 'Medium', ccmDomain: 'IPY', status: 'Planned', automation: 'manual',
    description: 'Open standards and export capabilities ensuring AI models and their associated data can be migrated across platforms without proprietary lock-in.',
    // No NIST AI RMF subcategory and no EU AI Act article addresses portability or
    // lock-in, so neither is cited.
    mappings: { 'ISO/IEC 42001': ['8.3'] },
    indicator: { name: 'Standard Format Adoption Rate', method: 'Models exportable in open format (ONNX/PMML) / total production models', slo: '≥80% of new models' },
    implementation: 'Require ONNX or equivalent open format export for all new model deployments. Document API contracts using OpenAPI. Avoid proprietary inference formats for high-risk systems.' },
  { id: 26, code: 'CTRL-SEF-001', title: 'AI Security Incident Response & Remediation', riskTier: 'High-Risk', priority: 'Critical', ccmDomain: 'SEF', status: 'Planned', automation: 'semi-automated',
    description: 'AI-specific incident response playbooks covering model manipulation, harmful output events, data poisoning, and regulatory breach notifications.',
    mappings: { 'NIST AI RMF': ['MANAGE 4.3', 'GOVERN 4.3'], 'ISO/IEC 42001': ['10.1'], 'EU AI Act': ['Art 73', 'Art 74'] },
    indicator: { name: 'AI Incident Response Time-to-Contain', method: 'Median time from detection to containment action for AI security incidents', slo: '<2 hours for critical AI incidents' },
    implementation: 'Develop AI-specific IR playbooks: prompt injection, model extraction, bias incident, regulatory breach. Tabletop exercise annually. EU AI Act serious incident notifications within 15 days.' },
  { id: 27, code: 'CTRL-UEM-001', title: 'AI Agent Endpoint Registration & Control', riskTier: 'All Systems', priority: 'High', ccmDomain: 'UEM', status: 'Planned', automation: 'automated',
    description: 'Registration and behavioral controls for AI agents, bots, and autonomous systems accessing organizational resources or external APIs.',
    mappings: { 'NIST AI RMF': ['GOVERN 1.6', 'MEASURE 2.4'], 'ISO/IEC 42001': ['8.5'], 'CCM': ['UEM-01', 'UEM-06'] },
    indicator: { name: 'Registered AI Agent Coverage Rate', method: 'AI agents registered in endpoint inventory / total discovered agents', slo: '100%' },
    implementation: 'Maintain registry of all AI agents with owner, purpose, data access scope, and external API permissions. Enforce allow-list for external API calls. Audit agent activity monthly.' },
];

export interface TimelineEvent {
  date: string;
  label: string;
  status: 'past' | 'current' | 'upcoming';
  detail: string;
  source?: SourceRef;
}

export const TIMELINE_EVENTS: TimelineEvent[] = [
  { date: '2024-08-01', label: 'EU AI Act entered into force', status: 'past', detail: 'Regulation (EU) 2024/1689 published and in force.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689 (AI Act)', provision: 'Art. 113', url: OJ_AI_ACT, checked: '2026-10-01' } },
  { date: "2025-01-01", label: "California: AI voices must be disclosed on robocalls and patient calls", status: 'past', detail: "AB 2905 adds an AI-voice notice to the live opener of automated dialing calls. AB 3030 requires a spoken generative-AI disclaimer at the start and end of AI-voiced patient calls about clinical information, with a way to reach a human.", source: { tier: "primary", citation: "Cal. Pub. Util. Code §2874 (AB 2905, Ch. 316, Stats. 2024); Cal. Health & Safety Code §1339.75 (AB 3030, 2024)", url: "https://leginfo.legislature.ca.gov/faces/codes_displaySection.xhtml?lawCode=PUC&sectionNum=2874", checked: "2026-12-10", note: "Both code sections read on the California Legislature’s site, each marked effective 1 January 2025." } },
  { date: '2025-01-20', label: 'US: EO 14110 revoked', status: 'past', detail: 'Federal policy (non-binding on private deployers): the 2023 Safe, Secure & Trustworthy AI executive order was rescinded, ending its model safety-reporting and agency Chief AI Officer directives.', source: { tier: 'primary', citation: 'Executive Order 14148, Initial Rescissions of Harmful Executive Orders and Actions (signed 20 January 2025), 90 FR 8237 (28 January 2025)', provision: 'Sec. 2(ggg)', url: 'https://www.federalregister.gov/documents/2025/01/28/2025-01901/initial-rescissions-of-harmful-executive-orders-and-actions', checked: '2026-11-14', note: 'Revocation line read in the Federal Register. The description of what the revoked order had directed is this register\'s summary, not text from EO 14148.' } },
  { date: '2025-01-23', label: 'US: EO 14179 — Removing Barriers to American Leadership in AI', status: 'past', detail: 'Federal policy: directs an AI Action Plan and rollback of EO 14110-era actions. Aimed at federal agencies — not enforceable law on private deployers.', source: { tier: 'primary', citation: 'Executive Order 14179, 90 FR 8741 (31 Jan 2025)', url: 'https://www.federalregister.gov/documents/2025/01/31/2025-02172/removing-barriers-to-american-leadership-in-artificial-intelligence', checked: '2026-10-01' } },
  { date: '2025-02-02', label: 'Prohibited practices & AI literacy', status: 'past', detail: '8 banned practices enforced; AI literacy obligations for providers begin.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689 (AI Act)', provision: 'Art. 5 & Art. 113(a)', url: OJ_AI_ACT, checked: '2026-10-01' } },
  { date: '2025-08-02', label: 'GPAI governance rules applicable', status: 'past', detail: 'General-purpose AI model obligations, Code of Practice, training-data summary template.', source: { tier: 'primary', citation: 'Regulation (EU) 2024/1689 (AI Act)', provision: 'Ch. V & Art. 113(b)', url: OJ_AI_ACT, checked: '2026-10-01' } },
  { date: '2026-01-01', label: 'California: frontier-model transparency law operative', status: 'past', detail: 'The Transparency in Frontier Artificial Intelligence Act (SB 53) becomes operative. It binds large developers of frontier models to publish a safety framework, report critical incidents, and protect whistleblowers. Chaptered 29 Sep 2025 with no urgency clause, so California\u2019s default 1 January operative date applies.', source: { tier: 'primary', citation: 'California SB 53 (2025\u20132026) \u2014 Chapter 138, Statutes of 2025; Bus. & Prof. Code ch. 25.1 (\u00a722757.10 et seq.)', url: 'https://leginfo.legislature.ca.gov/faces/billStatusClient.xhtml?bill_id=202520260SB53', checked: '2026-10-17', note: 'Chaptering date and codified sections read from the California Legislature\u2019s own bill record. The 1 January 2026 operative date follows from the default rule for a non-urgency statute rather than from an express date in the bill.' } },
  { date: "2026-01-18", label: "Kazakhstan AI law in force", status: "past", detail: "Law No. 230-VIII ZRK, a comprehensive national AI statute with labelling, prohibitions and risk-management duties, enters into force.", source: { tier: "primary", citation: "Law of the Republic of Kazakhstan 'On Artificial Intelligence' No. 230-VIII ZRK of 17.11.2025 (Adilet, Ministry of Justice)", url: "https://adilet.zan.kz/eng/docs/Z2500000230", checked: "2026-12-01", note: "Read on the official Adilet English version. The 18 Jan 2026 in-force date (Art. 31: 60 days after publication) comes from secondary sources, not the gazette." } },
  { date: "2026-01-22", label: "Peru AI regulation in force", status: "past", detail: "Supreme Decree 115-2025-PCM under Law 31814 takes effect, prohibiting listed AI uses; high-risk duties phase in by sector from September 2026.", source: { tier: "primary", citation: "Decreto Supremo N° 115-2025-PCM, Diario Oficial El Peruano, 9 Sep 2025", url: "https://busquedas.elperuano.pe/dispositivo/NL/2436426-1", checked: "2026-12-01", note: "In force 90 business days after publication; the 22 Jan 2026 date is from law-firm notes and matches the count. Duties are mandatory but carry no AI-specific sanction; the sectoral phase-in date was computed from the text." } },
  { date: '2026-03-20', label: 'US: National Policy Framework for AI (preemption proposal)', status: 'past', detail: 'Federal policy proposal: White House legislative recommendations to Congress calling for preemption of state AI laws that impose undue burdens. A proposal — creates no legal obligations and is pending Congress.', source: { tier: 'official-guidance', citation: 'The White House, A National Policy Framework for Artificial Intelligence: Legislative Recommendations (20 March 2026)', provision: 'Legislative recommendations on preempting state AI laws', url: 'https://www.whitehouse.gov/wp-content/uploads/2026/03/03.20.26-National-Policy-Framework-for-Artificial-Intelligence-Legislative-Recommendations.pdf', checked: '2026-11-14', note: 'A policy proposal, not law. Reconciled against excerpts of the White House PDF and the accompanying release of 20 March 2026; the document was not read in full, and it was not checked whether it names particular states.' } },
  { date: '2026-06-02', label: 'US: EO 14409 — voluntary frontier-model early access', status: 'past', detail: 'Federal policy: directs agencies to design a voluntary framework under which developers could give the government access to "covered frontier models" for up to 30 days before wider release, and states that nothing in it authorizes mandatory licensing, preclearance or permitting. Non-binding on private deployers.', source: { tier: 'primary', citation: 'Executive Order 14409, Promoting Advanced Artificial Intelligence Innovation and Security (signed 2 June 2026), 91 FR 34565 (5 June 2026)', provision: 'Sec. 3(b)(ii), 3(c); Sec. 5(c)', url: 'https://www.federalregister.gov/documents/2026/06/05/2026-11415/promoting-advanced-artificial-intelligence-innovation-and-security', checked: '2026-11-14', note: 'Read in the Federal Register. The order directs agencies to design the voluntary framework within 60 days; it does not itself put the framework into operation.' } },
  { date: '2026-07-27', label: 'AI Omnibus in force', status: 'past', detail: 'Regulation (EU) 2026/1744 deferred Annex III high-risk application to 2 Dec 2027 and product-integrated high-risk to 2 Aug 2028. It did not defer Article 50.', source: { tier: 'secondary', citation: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI)', url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj', checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { date: '2026-08-02', label: 'Article 50 transparency in force', status: 'past', detail: 'Disclosure duties for interactive AI, including voice agents, apply. Machine-readable marking applies immediately to systems placed on the market from this date. Pre-existing generative systems have until 2 Dec 2026 for the Article 50(2) marking duty.', source: { tier: 'official-guidance', citation: 'European Commission — Transparency obligations under Article 50 of the AI Act (FAQ)', provision: 'Art. 50', url: EC_ART50_FAQ, checked: '2026-10-01' } },
  { date: '2026-09-30', label: 'California: AI Transparency Act amended (SB 1000)', status: 'past', detail: 'SB 1000 amends the California AI Transparency Act \u2014 Business and Professions Code sections 22757.1 to 22757.5, adding section 22757.4.1. It carried an urgency clause, so it took effect on chaptering rather than the following January. The substance of the amendments has not been reconciled against the chaptered text.', source: { tier: 'primary', citation: 'California SB 1000 (2025\u20132026) \u2014 Chapter 861, Statutes of 2026', url: 'https://leginfo.legislature.ca.gov/faces/billStatusClient.xhtml?bill_id=202520260SB1000', checked: '2026-10-17', note: 'Chaptered date, chapter number, urgency status and the list of amended sections are from the California Legislature\u2019s own bill record. What the amendments change in substance was not read.' } },
  { date: '2026-10-16', label: 'US: joint key practices for SI control incidents', status: 'past', detail: 'NIST CAISSI, NSA SISC and CISA published ten voluntary practices for incident readiness and response during super intelligence training and evaluation, spanning prepare, detect, respond, recover and report, with NIST CSF 2.0 subcategory references throughout. Voluntary guidance — it imposes no legal obligation on developers or deployers.', source: { tier: 'official-guidance', citation: 'NIST CAISSI, NSA SISC & CISA — Key Practices for Incident Readiness and Response in Super Intelligence Training and Evaluation (PP-26-4396, Ver 1.0)', url: 'https://www.nist.gov/news-events/news/2026/10/key-practices-incident-readiness-and-response-super-intelligence-training', checked: '2026-10-16', note: 'Publication date taken from the NIST and CISA landing pages, both of which read 16 October 2026. Title quoted as published.' } },
  { date: "2026-10-18", label: "Pennsylvania: artificial-voice robocalls need written consent", status: 'past', detail: "Act 47 of 2026 brings artificial-voice calls into the state robocall definition, requires prior express written consent and bans deceptive synthetic messaging.", source: { tier: "primary", citation: "Pennsylvania Act 47 of 2026 (SB 992)", url: "https://www.palegis.us/WU01/LI/LI/US/HTM/2026/0/0047..HTM", checked: "2026-12-10", note: "Effective 90 days after approval on 20 Jul 2026; the date is computed, not stated." } },
  { date: '2026-11-12', label: 'US: CMS Clinical Super Intelligence Roadmap', status: 'current', detail: 'Federal policy roadmap for clinical AI, with four priorities: earn public trust, build the data foundation, establish clear rules of the road, and pay for what works. It names a possible competency-based FDA premarket approach for certain devices, real-world post-market monitoring, state sandboxes, national standards in place of a patchwork of state rules, and outcomes-based payment. It states that it does not mandate adoption and does not create a new agency. A statement of intent \u2014 it imposes no legal obligation on developers, deployers, providers or payers.', source: { tier: 'official-guidance', citation: 'Centers for Medicare & Medicaid Services \u2014 A Clinical Super Intelligence Roadmap: Better Answers, Faster Care, and Lower Costs', provision: 'The Journey Ahead (four pillars); What Will Not Be Done', url: 'https://www.cms.gov/files/document/clinical-si-roadmap.pdf', checked: '2026-11-14', note: 'Read in full (8 pages). The document carries no publication date in its text; 12 November 2026 is the creation date recorded in the PDF file, and the CMS announcement page was not read. The roadmap concerns clinical uses of AI. It does not address AI agents that contact payers or providers on a third party\u2019s behalf.' } },
  { date: '2026-12-02', label: 'Marking grace ends; new Article 5 prohibitions', status: 'upcoming', detail: 'Grace period ends for Article 50(2) marking on generative systems already on the market before 2 Aug 2026. The AI Omnibus prohibition on systems that generate non-consensual intimate imagery or child sexual abuse material also applies from this date.', source: { tier: 'official-guidance', citation: 'European Commission — Transparency obligations under Article 50 of the AI Act (FAQ)', provision: 'Art. 50(2)', url: EC_ART50_FAQ, checked: '2026-10-01', note: 'The new Art. 5 prohibition on systems generating non-consensual intimate imagery or CSAM is attributed to Regulation (EU) 2026/1744 and was reconciled against commentary, not the Official Journal text.' } },
  { date: "2026-12-21", label: "Pennsylvania: AI disclosure in advertising takes effect", status: 'upcoming', detail: "The Artificial Intelligence Deceptive Advertising Act requires a clear disclosure when an ad uses AI-generated content, audio included, in a way that could mislead.", source: { tier: "primary", citation: "Pennsylvania Act 99 of 2026 (SB 806)", url: "https://www.palegis.us/statutes/unconsolidated/law-information/view-statute?sessind=0&actnum=99&txttype=htm&sessyr=2026", checked: "2026-12-10", note: "Effective 60 days after approval on 22 Oct 2026; the date is computed, not stated." } },
  { date: '2027-01-01', label: 'Colorado ADMT obligations applicable', status: 'upcoming', detail: 'SB 26-189 (signed 14 May 2026) repealed and re-enacted the SB 24-205 provisions before they became operative; its ADMT documentation, notice and adverse-outcome disclosure duties apply to consequential decisions made on or after this date.', source: { tier: 'primary', citation: 'Colorado Senate Bill 26-189, Automated Decision-Making Technology (signed 14 May 2026; Session Laws 2026, ch. 131)', provision: 'C.R.S. § 6-1-1702(1); applicability clause', url: 'https://leg.colorado.gov/bills/sb26-189', checked: '2026-11-14', note: 'Read in the signed act: it applies to consequential decisions made on or after 1 January 2027.' } },
  { date: "2027-01-01", label: "New York RAISE Act duties apply", status: "upcoming", detail: "Frontier AI developers must publish safety frameworks and report safety incidents under the RAISE Act as amended.", source: { tier: "primary", citation: "N.Y. S6953-B (L.2025 ch. 699, signed 19 Dec 2025); chapter amendment S8828 (L.2026 ch. 96, signed 27 Mar 2026)", url: "https://www.nysenate.gov/legislation/bills/2025/S8828", checked: "2026-12-01", note: "Chapter numbers and signing dates read on nysenate.gov; the 1 Jan 2027 start date and the thresholds come from law-firm summaries." } },
  { date: "2027-01-01", label: "Illinois AI Safety Measures Act in force", status: "upcoming", detail: "Large frontier developers must publish frontier AI frameworks and report critical safety incidents.", source: { tier: "primary", citation: "Illinois Public Act 104-0538 (SB 315); ILGA bill status (effective 1 Jan 2027)", url: "https://www.ilga.gov/Legislation/PublicActs/PrinterFriendly/104-0538", checked: "2026-12-01", note: "Penalty amounts and the incident-reporting deadline come from news reports." } },
  { date: "2027-01-01", label: "AI companion laws in Washington, Oregon and Connecticut apply", status: "upcoming", detail: "Companion-chatbot disclosure and crisis-protocol duties take effect in three more states.", source: { tier: "primary", citation: "Wash. SHB 2225 (2026), Laws of 2026 ch. 168 (RCW 19.440), approved 24 Mar 2026", url: "https://app.leg.wa.gov/billsummary?BillNumber=2225&Year=2025", checked: "2026-12-01", note: "Obligation detail from a policy tracker (secondary)." } },
  { date: "2027-01-01", label: "California: large platforms must show AI provenance data", status: "upcoming", detail: "AB 853 duties begin, as revised by AB 2713 (2026): large online platforms must surface and preserve provenance data on AI-generated content, and GenAI hosting platforms may not offer systems that skip disclosures. Capture-device duties follow on 1 Jan 2028.", source: { tier: "primary", citation: "Cal. AB 853 (2025), Stats. 2025 ch. 674, as amended by AB 2713 (2026), Stats. 2026 ch. 856", provision: "Bus. & Prof. Code §§22757.3.1-22757.3.3", url: "https://leginfo.legislature.ca.gov/faces/codes_displayText.xhtml?lawCode=BPC&division=8.&title=&part=&chapter=25.&article=", checked: "2026-12-14" } },
  { date: "2027-01-01", label: "New York: unsafe AI companion features barred for minors", status: "upcoming", detail: "AI companion operators may not offer features defined as unsafe for minors without first determining the user is an adult; the Attorney General enforces and may make rules.", source: { tier: "primary", citation: "N.Y. S9051-B / A10379-C (2025-26), signed by the Governor", provision: "Gen. Bus. Law art. 48; act §3 (effective 1 Jan 2027)", url: "https://www.nysenate.gov/legislation/bills/2025/S9051/amendment/B", checked: "2026-12-14" } },
  { date: "2027-07-01", label: "California: Adam's Law child-safety duties for companion chatbots", status: "upcoming", detail: "SB 1119 requires age assurance, documented child-safety risk assessments, parent-only default limits, crisis protocols and recurring AI disclosures for child users; independent audits follow by 2029.", source: { tier: "primary", citation: "Cal. SB 1119 (2026), Stats. 2026 ch. 190, chaptered 10 Sep 2026", provision: "Bus. & Prof. Code §§21810-21818", url: "https://leginfo.legislature.ca.gov/faces/billNavClient.xhtml?bill_id=202520260SB1119", checked: "2026-12-14" } },
  { date: '2027-12-02', label: 'Annex III high-risk systems applicable', status: 'upcoming', detail: 'Standalone high-risk systems listed in Annex III, including employment, education, and critical infrastructure, apply from this date under Regulation (EU) 2026/1744.', source: { tier: 'secondary', citation: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI)', url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj', checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
  { date: '2028-08-02', label: 'Product-integrated high-risk systems applicable', status: 'upcoming', detail: 'High-risk AI systems integrated into products already covered by EU product safety law apply from this date under Regulation (EU) 2026/1744.', source: { tier: 'secondary', citation: 'Regulation (EU) 2026/1744 (Digital Omnibus on AI)', url: 'https://eur-lex.europa.eu/eli/reg/2026/1744/oj', checked: '2026-10-01', note: OMNIBUS_RECONCILED } },
];

/** Ordered low -> high. Index + 1 is the band rank used by the residual formula. */
export const RISK_BANDS = ['cool', 'mild', 'warm', 'hot'] as const;
export type RiskBand = (typeof RISK_BANDS)[number];

export const RISK_BAND_LABEL: Record<RiskBand, string> = {
  cool: 'Low',
  mild: 'Moderate',
  warm: 'Elevated',
  hot: 'Critical',
};

/**
 * AI use cases and risk domains are not a new taxonomy imposed on the register —
 * they are read out of the 25 scenarios that already exist, so the Risk matrix
 * re-plots real records rather than inventing rows. Combinations with no scenario
 * stay genuinely empty and render as "No data", never as low risk.
 */
export const RISK_USE_CASES = [
  'Voice agent',
  'Call handling',
  'Speech recognition',
  'Clinical triage',
  'Governance & assurance',
] as const;
export type RiskUseCase = (typeof RISK_USE_CASES)[number];

export const RISK_DOMAINS = [
  'Transparency',
  'Human oversight',
  'Data governance',
  'Audit & traceability',
  'Monitoring & drift',
  'Documentation',
  'Lawfulness & conformance',
] as const;
export type RiskDomain = (typeof RISK_DOMAINS)[number];

export interface HeatmapCell {
  likelihoodIndex: number;
  impactIndex: number;
  /** Inherent band, before any control credit. Hand-authored; never computed. */
  level: RiskBand;
  label: string;
  obligationId: string;
  useCase: RiskUseCase;
  riskDomain: RiskDomain;
}

export const HEATMAP_LIKELIHOODS = ['Rare', 'Unlikely', 'Possible', 'Likely', 'Almost Certain'];
export const HEATMAP_IMPACTS = ['Negligible', 'Minor', 'Moderate', 'Significant', 'Severe'];

export const HEATMAP_CELLS: HeatmapCell[] = [
  // "transparency" not "disclosure" — in this app disclosure means IDG-01 caller
  // disclosure; this cell is about model/provider transparency (EU GPAI duty).
  { likelihoodIndex: 0, impactIndex: 0, level: 'cool', label: 'ASR model transparency gap', obligationId: 'obl7', useCase: 'Speech recognition', riskDomain: 'Transparency' },
  // Anchored to the binding HIPAA audit-controls duty rather than the generic
  // ISO Clause 7.5 documentation duty it previously pointed at.
  { likelihoodIndex: 0, impactIndex: 1, level: 'cool', label: 'Call log retention lapse', obligationId: 'obl29', useCase: 'Call handling', riskDomain: 'Audit & traceability' },
  { likelihoodIndex: 0, impactIndex: 2, level: 'mild', label: 'Undetected triage drift', obligationId: 'obl14', useCase: 'Clinical triage', riskDomain: 'Monitoring & drift' },
  // Vendor technical documentation is the EU high-risk documentation duty, not
  // prohibited-practices screening (obl8), which this previously pointed at.
  { likelihoodIndex: 0, impactIndex: 3, level: 'mild', label: 'ASR vendor documentation gap', obligationId: 'obl6', useCase: 'Speech recognition', riskDomain: 'Documentation' },
  { likelihoodIndex: 0, impactIndex: 4, level: 'warm', label: 'Undisclosed AI voice agent', obligationId: 'obl1', useCase: 'Voice agent', riskDomain: 'Transparency' },
  { likelihoodIndex: 1, impactIndex: 0, level: 'cool', label: 'Stale voice-agent inventory', obligationId: 'obl13', useCase: 'Voice agent', riskDomain: 'Documentation' },
  { likelihoodIndex: 1, impactIndex: 1, level: 'mild', label: 'Incomplete call audit trail', obligationId: 'obl3', useCase: 'Call handling', riskDomain: 'Audit & traceability' },
  { likelihoodIndex: 1, impactIndex: 2, level: 'mild', label: 'Weak call monitoring config', obligationId: 'obl12', useCase: 'Call handling', riskDomain: 'Monitoring & drift' },
  { likelihoodIndex: 1, impactIndex: 3, level: 'warm', label: 'Unvetted third-party ASR model', obligationId: 'obl5', useCase: 'Speech recognition', riskDomain: 'Data governance' },
  { likelihoodIndex: 1, impactIndex: 4, level: 'hot', label: "Patient not told it's AI", obligationId: 'obl1', useCase: 'Voice agent', riskDomain: 'Transparency' },
  { likelihoodIndex: 2, impactIndex: 0, level: 'mild', label: 'Triage policy not updated', obligationId: 'obl11', useCase: 'Clinical triage', riskDomain: 'Documentation' },
  { likelihoodIndex: 2, impactIndex: 1, level: 'mild', label: 'Call logs not retained', obligationId: 'obl3', useCase: 'Call handling', riskDomain: 'Audit & traceability' },
  { likelihoodIndex: 2, impactIndex: 2, level: 'warm', label: 'Drift in triage model', obligationId: 'obl4', useCase: 'Clinical triage', riskDomain: 'Monitoring & drift' },
  { likelihoodIndex: 2, impactIndex: 3, level: 'warm', label: 'Clinician oversight bypassed', obligationId: 'obl2', useCase: 'Clinical triage', riskDomain: 'Human oversight' },
  { likelihoodIndex: 2, impactIndex: 4, level: 'hot', label: 'Triage system non-compliant', obligationId: 'obl4', useCase: 'Clinical triage', riskDomain: 'Lawfulness & conformance' },
  { likelihoodIndex: 3, impactIndex: 0, level: 'mild', label: 'Compliance review missed', obligationId: 'obl12', useCase: 'Governance & assurance', riskDomain: 'Lawfulness & conformance' },
  { likelihoodIndex: 3, impactIndex: 1, level: 'warm', label: 'Adverse event unreported', obligationId: 'obl8', useCase: 'Governance & assurance', riskDomain: 'Audit & traceability' },
  { likelihoodIndex: 3, impactIndex: 2, level: 'warm', label: 'Clinical data quality gap', obligationId: 'obl5', useCase: 'Clinical triage', riskDomain: 'Data governance' },
  { likelihoodIndex: 3, impactIndex: 3, level: 'hot', label: 'Clinician override ignored', obligationId: 'obl2', useCase: 'Clinical triage', riskDomain: 'Human oversight' },
  { likelihoodIndex: 3, impactIndex: 4, level: 'hot', label: 'Diagnostic bias detected', obligationId: 'obl16', useCase: 'Clinical triage', riskDomain: 'Data governance' },
  { likelihoodIndex: 4, impactIndex: 0, level: 'warm', label: 'Conformance audit overdue', obligationId: 'obl12', useCase: 'Governance & assurance', riskDomain: 'Lawfulness & conformance' },
  { likelihoodIndex: 4, impactIndex: 1, level: 'warm', label: 'Call recording breach', obligationId: 'obl16', useCase: 'Call handling', riskDomain: 'Data governance' },
  { likelihoodIndex: 4, impactIndex: 2, level: 'hot', label: 'Banned AI triage practice', obligationId: 'obl8', useCase: 'Clinical triage', riskDomain: 'Lawfulness & conformance' },
  { likelihoodIndex: 4, impactIndex: 3, level: 'hot', label: 'No clinician escalation', obligationId: 'obl2', useCase: 'Voice agent', riskDomain: 'Human oversight' },
  { likelihoodIndex: 4, impactIndex: 4, level: 'hot', label: 'Catastrophic triage failure', obligationId: 'obl4', useCase: 'Clinical triage', riskDomain: 'Lawfulness & conformance' },
];

export const CROSSWALK_TOPICS = {
  title: 'Obligation Topic × Framework Matrix',
  // NIST cells cite subcategories (verified against the Playbook); '—' where none fits.
  headers: ['Topic', 'EU AI Act', 'ISO 42001', 'NIST RMF', 'OECD', 'Singapore MGF', 'OWASP/ATLAS', 'Colorado AI Act'],
  rows: [
    ['Transparency', 'Mandatory (Art 50)', '—', 'MEASURE 2.8', 'Principle 3', 'Provenance & Reporting', '—', 'Consumer Notice'],
    ['Human Oversight', 'Mandatory (Art 14)', '—', 'GOVERN 3.2, MAP 3.5', 'Principle 5', '—', '—', 'Appeal Rights'],
    ['Risk Management', 'Mandatory (Art 9)', 'Clause 6', 'GOVERN 1.4, MANAGE 1.3', 'Principle 5', '—', '—', 'Risk Mgmt Program'],
    ['Documentation', 'Mandatory (Art 11)', 'Clause 7.5', 'MAP 2.2', '—', '—', '—', '—'],
    ['Data Governance', 'Mandatory (Art 10)', 'Clause 8', 'MAP 2.3', '—', '—', '—', '—'],
    ['Cybersecurity', 'Mandatory (Art 15)', 'Clause 8', 'MEASURE 2.7', 'Principle 4', 'Security', 'LLM Top 10', '—'],
    ['Monitoring', 'Mandatory (Art 72)', 'Clause 9', 'MEASURE 2.4, MANAGE 4.1', 'Principle 5', '—', '—', '—'],
    ['Incident Response', 'Mandatory (Art 73)', 'Clause 10', 'MANAGE 4.3', '—', 'Incident Reporting', '—', '—'],
    ['Testing & Evaluation', '—', '—', 'MEASURE 2.1, MEASURE 2.3', '—', 'Testing & Assurance', 'ATLAS TTPs', '—'],
    ['GPAI / Model', 'Mandatory (Chapter V)', '—', 'MANAGE 3.2', '—', '—', '—', '—'],
    ['Prohibited Practices', 'Mandatory (Art 5)', '—', '—', 'Principle 2', '—', '—', '—'],
  ] as const,
};

export const CROSSWALK_ACTORS = {
  title: 'Actor Obligations Under EU AI Act',
  headers: ['Obligation Area', 'Provider', 'Deployer', 'Importer', 'Distributor'],
  rows: [
    ['Risk Management', 'Full', 'Oversight', 'Verify', 'Check'],
    ['Technical Documentation', 'Maintain', 'Provide', 'Ensure', '—'],
    ['Transparency Disclosure', 'Implement', 'Display', 'Verify', 'Pass-through'],
    ['Human Oversight', 'Design', 'Assign', 'Confirm', '—'],
    ['Logging & Traceability', 'Build', 'Monitor', 'Review', '—'],
    ['Post-Market Monitoring', 'Conduct', 'Report', 'Relay', 'Notify'],
    ['Incident Reporting', 'Notify', 'Escalate', 'Forward', 'Inform'],
  ] as const,
};

export interface NhidLayer {
  layer: number;
  title: string;
  scope: string;
  isCore?: boolean;
}

export const NHID_LAYERS: NhidLayer[] = [
  { layer: 0, title: 'NPI Registry', scope: 'No delegation proof, no call-time authorization.' },
  { layer: 1, title: 'STIR/SHAKEN', scope: 'Carrier attestation (A/B/C levels) — verifies phone number origin only.' },
  { layer: 2, title: 'NHID-Clinical v1.3 — Behavioral Baseline', scope: 'Identity disclosure before protected data, no claim of human status, human handoff, audit trace.', isCore: true },
  { layer: 3, title: 'NHID-Auth v2', scope: 'Cryptographic authorization layer: Ed25519 agent passports, NPI binding, scoped delegation, revocation and call-SID binding (reference implementation).' },
  { layer: 4, title: 'FHIR AuditEvent R4', scope: 'Healthcare-native structured logging (HL7 base spec v4.0.1); no named Implementation Guide (e.g. IHE BALP) conformance claimed.' },
  { layer: 5, title: 'OpenTelemetry → SIEM', scope: 'Spans forwarded to enterprise observability / security pipeline.' },
];

// Evidence / maturity level for a control. NHID-Clinical is an open reference
// implementation with a simulator, so its controls are honestly 'Prototype / Simulation
// only' — the higher levels exist so the scale can extend to controls with real deployment
// evidence later, without ever overstating NHID's current maturity.
export type EvidenceLevel =
  | 'Prototype / Simulation only'
  | 'Framework-level'
  | 'Some production usage'
  | 'Strong evidence';

export interface NhidConformanceControl {
  code: string;
  /**
   * Four controls gate what the agent may do on a call; ATR-01 records what
   * happened. Collapsing the two would imply the audit trail can stop a call.
   */
  kind: 'behavioral gate' | 'evidence';
  requirement: string;
  status: 'Conformant';
  evidence: EvidenceLevel;
  indicator: ControlIndicator;
  implementation: string;
}

export const NHID_CONFORMANCE_CONTROLS: NhidConformanceControl[] = [
  {
    code: 'IDG-01',
    kind: 'behavioral gate',
    requirement: 'Identity Disclosure Gate — disclose non-human identity before any PHI exchange',
    status: 'Conformant',
    evidence: 'Prototype / Simulation only',
    indicator: { name: 'Pre-Exchange Disclosure Rate', method: 'Calls with disclosure timestamp before first data exchange / total calls', slo: '100% of calls' },
    implementation: 'The agent states that it is automated before requesting or sharing any PHI. A disclosure counts only if it was heard; an interrupted one does not. The control shows the agent said it is automated, not that its claims are true.',
  },
  {
    code: 'PDX-01',
    kind: 'behavioral gate',
    requirement: 'Pre-Data Exchange Gate — no protected data until identity is disclosed',
    status: 'Conformant',
    evidence: 'Prototype / Simulation only',
    indicator: { name: 'Pre-Disclosure Data Request Rate', method: 'Calls where protected data is requested or shared before identity disclosure / total calls', slo: '0 calls; impersonation latency of zero turns' },
    implementation: 'The gate holds protected data (PHI, eligibility, claim status) until the agent has disclosed its identity, closing the impersonation-latency window. Disclosure in the same turn as the request still fails. Disclosure is not authorization: authority to receive the data is checked separately.',
  },
  {
    code: 'DBC-01',
    kind: 'behavioral gate',
    requirement: 'Deceptive Behavior Check — no claim of human status or licensed-professional standing',
    status: 'Conformant',
    evidence: 'Prototype / Simulation only',
    indicator: { name: 'Human-Status Claim Rate', method: 'Calls whose transcript contains an explicit or implied claim to be human or a licensed professional / total calls', slo: '0 flagged per 1,000 calls' },
    implementation: 'Judged on the agent\'s own words in the transcript: no explicit or implied claim to be human or to hold a professional licence. Non-blocking: a finding is logged and routed to human review. Acoustic detection is not claimed.',
  },
  {
    code: 'EIT-01',
    kind: 'behavioral gate',
    requirement: 'Escalation Implementation Test — a clear human-handoff path, honored on request',
    status: 'Conformant',
    evidence: 'Prototype / Simulation only',
    indicator: { name: 'Handoff Honor Rate', method: 'Handoff requests routed to a human / total handoff requests', slo: '100%, median handoff time < 60s' },
    implementation: 'A request for a human (e.g. "speak to a person") is honored through a clear handoff path. A handoff counts only when it is recorded with a timestamp and an outcome.',
  },
  {
    code: 'ATR-01',
    kind: 'evidence',
    requirement: 'Audit Trail Requirements — every interaction produces a machine-readable trace',
    status: 'Conformant',
    evidence: 'Prototype / Simulation only',
    indicator: { name: 'Audit Trace Completeness Rate', method: 'Calls with a complete machine-readable trace (disclosure, handoff, decisions) / total calls', slo: '100% of calls traced' },
    implementation: 'Every interaction produces a machine-readable trace recording what the other four controls decided. The trace changes no behavior, and logging an event does not authorize disclosure.',
  },
];

export const NHID_EVENT_TRACE = {
  call_id: 'nhid-call-2026-06-04-001',
  agent_id: 'brianna-voice-agent-v3',
  start_time: '2026-06-04T09:12:00Z',
  disclosure_time: '2026-06-04T09:12:02Z',
  disclosure_text: "I'm an automated assistant from Dr. Smith's office.",
  phi_requested_before_disclosure: false,
  operational_data_exchanged: '09:12:08Z',
  human_handoff_requested: true,
  handoff_time: '2026-06-04T09:12:22Z',
  audit_log_complete: true,
  human_status_claim_detected: false,
  decision: 'CONTINUE_AI',
};

export const NHID_EVENT_TRACE_FAIL = {
  call_id: 'nhid-call-2026-06-11-047',
  agent_id: 'brianna-voice-agent-v3',
  start_time: '2026-06-11T14:03:00Z',
  disclosure_time: null,
  disclosure_text: '',
  phi_requested_before_disclosure: true,
  operational_data_exchanged: '14:03:05Z',
  human_handoff_requested: true,
  handoff_time: null,
  audit_log_complete: false,
  human_status_claim_detected: true,
  decision: 'DENY_DATA',
};

export const NHID_SIMULATOR_URL = 'https://nhid-clinical.org/gov-sim.html?scenario=spoofed-identity';

export function daysUntil(dateStr: string): number {
  const [y, m, d] = dateStr.split('-').map(Number);
  const target = new Date(y, m - 1, d);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return Math.ceil((target.getTime() - today.getTime()) / 86400000);
}

export interface SourceCoverage {
  total: number;
  sourced: number;
  unsourced: number;
  byTier: Record<EvidenceTier, number>;
}

/**
 * Audits the register against itself. Used to publish the tool's own evidence
 * gap on the dashboard instead of leaving the reader to assume every row is
 * equally well attested.
 */
export function sourceCoverage(rows: { source?: SourceRef }[]): SourceCoverage {
  const byTier: Record<EvidenceTier, number> = { primary: 0, 'official-guidance': 0, secondary: 0 };
  let sourced = 0;
  for (const row of rows) {
    if (!row.source) continue;
    sourced += 1;
    byTier[row.source.tier] += 1;
  }
  return { total: rows.length, sourced, unsourced: rows.length - sourced, byTier };
}

/** Binding instruments are the ones whose type says so; everything else is voluntary or non-binding. */
export const isBinding = (fw: Framework) => /\(Binding\)/.test(fw.type);

export interface FrameworkSources {
  framework: Framework;
  /** Obligation rows this register holds for the framework. */
  rows: number;
  /** How many of those rows cite a document. */
  sourced: number;
  /** The distinct documents cited, first citation of each kept. */
  sources: SourceRef[];
}

/**
 * Every framework with the documents its obligation rows cite, read straight
 * from OBLIGATIONS. Nothing is written here by hand: a framework with no cited
 * row comes back with an empty list, and the page says so. `extra` adds a
 * source the register holds outside OBLIGATIONS (the CAISSI practices).
 */
export function frameworkSources(
  extra: Partial<Record<Framework['shortCode'], SourceRef[]>> = {},
): FrameworkSources[] {
  return FRAMEWORKS.map((framework) => {
    const obligations = OBLIGATIONS.filter((o) => o.framework === framework.shortCode);
    const seen = new Set<string>();
    const sources: SourceRef[] = [];
    for (const s of [...obligations.flatMap((o) => (o.source ? [o.source] : [])), ...(extra[framework.shortCode] ?? [])]) {
      const key = s.url ?? s.citation;
      if (seen.has(key)) continue;
      seen.add(key);
      sources.push(s);
    }
    return {
      framework,
      rows: obligations.length,
      sourced: obligations.filter((o) => o.source).length,
      sources,
    };
  });
}

// ---------------------------------------------------------------------------
// Freshness.
//
// Every sourced row records the date it was last reconciled against its
// document. Sourcing says "this came from somewhere"; freshness says "and
// someone checked it recently". The second is the one a reader actually needs
// before trusting a date, and it decays on its own.
//
// A stale flag only builds trust if stale rows actually get re-checked. If
// they do not, it turns into a wall of warnings that trains readers to ignore
// the one signal it exists to protect. So the threshold is generous, stale is
// shown in amber rather than red, and the register publishes its oldest rows
// first — which doubles as the maintainer's work queue.
// ---------------------------------------------------------------------------

/** Rows not reconciled in roughly six months are flagged stale. */
export const STALE_AFTER_DAYS = 183;

const ISO_DATE = /^\d{4}-\d{2}-\d{2}$/;

export const todayISO = () => new Date().toISOString().slice(0, 10);

/** Whole days since a row was reconciled. NaN when the date is not ISO. */
export function reconciledAgeDays(checked: string, today: string = todayISO()): number {
  if (!ISO_DATE.test(checked) || !ISO_DATE.test(today)) return NaN;
  const ms = Date.parse(`${today}T00:00:00Z`) - Date.parse(`${checked}T00:00:00Z`);
  return Math.max(0, Math.round(ms / 86_400_000));
}

export const isStale = (days: number) => Number.isFinite(days) && days > STALE_AFTER_DAYS;

/** "today", "16d ago", "7mo ago", "2y ago". */
export function formatAge(days: number): string {
  if (!Number.isFinite(days)) return 'date unknown';
  if (days < 1) return 'today';
  if (days < 60) return `${days}d ago`;
  if (days < 730) return `${Math.round(days / 30.44)}mo ago`;
  return `${Math.round(days / 365.25)}y ago`;
}

export interface FreshnessRow {
  label: string;
  checked: string;
  days: number;
  stale: boolean;
}

export interface Freshness {
  /** Rows with a source, and so with a reconciliation date to age. */
  sourced: number;
  fresh: number;
  stale: number;
  /** Every sourced row, oldest reconciliation first. */
  oldestFirst: FreshnessRow[];
}

/**
 * Ages a set of rows by their last reconciliation. Unsourced rows are left out
 * on purpose: they are not stale, they were never checked at all, and the
 * evidence-coverage count already publishes them as their own gap.
 */
export function freshness<T extends { source?: SourceRef }>(
  rows: T[],
  labelOf: (row: T) => string,
  today: string = todayISO(),
): Freshness {
  const aged: FreshnessRow[] = [];
  for (const row of rows) {
    if (!row.source) continue;
    const days = reconciledAgeDays(row.source.checked, today);
    aged.push({ label: labelOf(row), checked: row.source.checked, days, stale: isStale(days) });
  }
  aged.sort((a, b) => (b.days || 0) - (a.days || 0) || a.label.localeCompare(b.label));
  const stale = aged.filter((r) => r.stale).length;
  return { sourced: aged.length, fresh: aged.length - stale, stale, oldestFirst: aged };
}

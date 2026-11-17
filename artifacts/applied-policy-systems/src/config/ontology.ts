// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface ExtractedField {
  field: string;
  value: string;
  statutorySufficiency: number;
  complianceNote: string;
}

export interface StateRuleNode {
  ruleId: string;
  statute: string;
  explanation: string;
  procedure: string[];
}

export interface VerificationProtocol {
  id: string;
  workerLabel: string;
  clientLabel: string;
  statutoryDetail: string;
}

export interface VerificationDomain {
  workerCategory: string;
  clientCategory: string;
  protocols: VerificationProtocol[];
}

// ============================================================================
// UI CONFIGURATIONS (Used by Sandbox and Extraction Engine)
// ============================================================================

export const UNIFIED_VERIFICATION_ONTOLOGY: VerificationDomain[] = [
  {
    workerCategory: "1.0 Demographics & Identity",
    clientCategory: "Personal Information",
    protocols: [
      { id: 'id-citizenship', workerLabel: '1.1 Identity and Citizenship, 6 CFR Part 37', clientLabel: 'ID or Citizenship Documents', statutoryDetail: 'The REAL ID Act, 6 CFR Part 37, sets the security standards a state-issued ID must meet for federal use. SNAP and Medicaid rules at 7 CFR 273.2 require the agency to verify the identity of every applicant.' },
      { id: 'residency', workerLabel: '1.2 Residency Verification, 42 CFR 435.403', clientLabel: 'Proof of Address', statutoryDetail: '42 CFR 435.403 defines state residence for Medicaid. For SNAP, 7 CFR 273.2(f)(1)(vi) requires verification of residency, typically through documents showing the intent to remain in the state.' }
    ]
  },
  {
    workerCategory: "2.0 Financial Means Testing",
    clientCategory: "Income & Assets",
    protocols: [
      { id: 'earned-income', workerLabel: '2.1 Earned Income, 7 CFR 273.9 and 42 CFR 435.603', clientLabel: 'Pay Stubs or Proof of Income', statutoryDetail: '7 CFR 273.9 defines countable earned income for SNAP. 42 CFR 435.603 establishes the Modified Adjusted Gross Income, or MAGI, method for Medicaid eligibility.' },
      { id: 'unearned-income', workerLabel: '2.2 Unearned Income, 7 CFR 273.9(c)', clientLabel: 'Unemployment or SSI Letters', statutoryDetail: 'Covers income not derived from employment, such as Social Security, Unemployment Insurance, and Child Support. 7 CFR 273.9(c) lists specific exclusions and inclusions.' },
      { id: 'asset-verification', workerLabel: '2.3 Resource and Asset Test, 7 CFR 273.8', clientLabel: 'Bank Statements', statutoryDetail: '7 CFR 273.8 sets the resource limits for SNAP households. While many states have implemented Broad-Based Categorical Eligibility to waive asset tests, it remains a federal requirement for certain populations.' }
    ]
  },
  {
    workerCategory: "3.0 Statutory Compliance",
    clientCategory: "Work & Medical Info",
    protocols: [
      { id: 'abawd-work', workerLabel: '3.1 Work Compliance Logs, 7 CFR 273.24', clientLabel: 'Work Hours Log', statutoryDetail: '7 CFR 273.24 outlines the time limit and work requirements for Able-Bodied Adults Without Dependents, or ABAWDs, requiring 80 hours of work or qualifying activity per month.' },
      { id: 'medical-exemption', workerLabel: '3.2 Medical Exemption, 42 CFR 435.541', clientLabel: 'Medical Exemption Form', statutoryDetail: '42 CFR 435.541 provides the framework for state agencies to determine disability status for Medicaid eligibility when not already established by the Social Security Administration.' }
    ]
  },
  {
    workerCategory: "4.0 Deductions & Expenses",
    clientCategory: "Household Expenses",
    protocols: [
      { id: 'shelter-utility', workerLabel: '4.1 Shelter and Utility Costs, 7 CFR 273.9(d)', clientLabel: 'Utility Bills or Rent Receipts', statutoryDetail: '7 CFR 273.9(d)(6) allows for deductions of excess shelter costs and standard utility allowances to determine net income for SNAP eligibility.' },
      { id: 'dependent-care', workerLabel: '4.2 Dependent Care, 7 CFR 273.9(d)', clientLabel: 'Child Care Expenses', statutoryDetail: '7 CFR 273.9(d)(4) allows a deduction for payments for the actual costs for the care of children or other dependents when necessary for a household member to accept or continue employment.' }
    ]
  }
];

export const LOGIC_PIPELINES = [
  { id: "financial", label: "Financial Means Testing", statute: "7 CFR § 273.9", status: "online" },
  { id: "work", label: "ABAWD Work Compliance", statute: "7 CFR § 273.24", status: "online" },
  { id: "tax", label: "IRS 1075 Privacy Isolation", statute: "IRC § 7216", status: "standby" }
];

// ============================================================================
// PROTOTYPE 01 & 03: DOCUMENT EVALUATION ONTOLOGY (Used by Gemini API)
// ============================================================================

export const VERIFICATION_RULES: Record<string, string> = {
  'earned-income': `[ONTOLOGICAL NODE: GROSS_INCOME]
    {
      "Domains": ["SNAP", "Medicaid", "TANF"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR § 273.9(b)(1)", "Medicaid_Authority": "42 CFR § 435.603(e) (MAGI Rules)" },
      "Review_Context": "Inspect stated income amounts, pay periods and missing facts. Program, household, state and effective-date rules must be verified separately; this topic does not establish a universal income limit.",
      "Illustrative_Document_Examples": {
        "Examples": ["Pay stubs", "Employer statement", "W-2 from a prior tax year"],
        "Review_Limits": ["A prior-year record may not describe current income", "Do not infer access to government exchange systems"]
      }
    }`,
  'id-citizenship': `[ONTOLOGICAL NODE: IDENTITY_AND_CITIZENSHIP]
    {
      "Domains": ["Medicaid", "SNAP"],
      "Statutory_Authority": { "Federal_Baseline": "42 CFR § 435.406" },
      "Review_Context": "Describe visible identity-related facts without deciding citizenship, immigration status or eligibility. Identity and citizenship requirements differ by program and circumstance.",
      "Illustrative_Document_Examples": {
        "Examples": ["U.S. Passport", "Certificate of Naturalization", "State Driver's License", "U.S. Birth Certificate"],
        "Review_Limits": ["Do not treat an example document as universally required or sufficient"]
      }
    }`,
  'residency': `[ONTOLOGICAL NODE: STATE_RESIDENCY]
    {
      "Domains": ["SNAP", "Medicaid", "TANF"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR § 273.3" },
      "Review_Context": "Describe visible address and date information, and flag gaps. Do not decide residence or require a document without current program-specific authority.",
      "Illustrative_Document_Examples": {
        "Examples": ["Self-attestation", "Utility bill", "Lease agreement"],
        "Review_Limits": ["Acceptance and verification requirements need jurisdiction, program and effective-date review"]
      }
    }`,
  'asset-verification': `[ONTOLOGICAL NODE: COUNTABLE_RESOURCES]
    {
      "Domains": ["SNAP", "Non-MAGI Medicaid", "TANF"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR § 273.8" },
      "Review_Context": "Describe visible account balances, ownership and statement dates. Whether a resource test applies and what limits or exclusions govern must be verified separately.",
      "Illustrative_Document_Examples": {
        "Examples": ["Checking or savings account statements", "Investment or brokerage account statements"],
        "Review_Limits": ["Do not apply an unverified resource threshold or infer ownership from a balance alone"]
      }
    }`,
  'abawd-work': `[ONTOLOGICAL NODE: ABAWD_TIME_LIMITS_AND_EXEMPTIONS]
    {
      "Domains": ["SNAP"],
      "Statutory_Authority": { "Federal_Baseline": "7 CFR § 273.24" },
      "Review_Context": "Describe recorded hours and dates. Age ranges, exceptions, waivers, countable months and effective dates require current authority; do not apply a universal work rule or determine an exemption.",
      "Illustrative_Document_Examples": {
        "Examples": ["Employer time logs", "Documents supplied for a claimed exception"],
        "Review_Limits": ["A document alone does not establish compliance, an exemption or a time limit"]
      }
    }`
};

// ============================================================================
// PROTOTYPE 02: DETERMINISTIC POLICY ROUTING ONTOLOGY (Used by Policy Manual)
// ============================================================================

export const STATE_RULES_ONTOLOGY: Record<string, StateRuleNode> = {
  "SNAP-INC-05": {
    ruleId: "SNAP-INC-05",
    statute: "7 CFR 273.10(c)(2)(i)",
    explanation: "Anticipated income must incorporate fluctuating overtime by averaging the amounts received over the past 30 days, unless a permanent change in hours is verified by the employer.",
    procedure: [
      "Collect and review the consecutive pay stubs from the preceding 30-day period.",
      "Calculate the average of the fluctuating overtime or shift differential amounts.",
      "Add the averaged overtime amount to the base anticipated income calculation.",
      "Log the calculation methodology in the case notes to establish the audit trail."
    ]
  },
  "SNAP-STU-12": {
    ruleId: "SNAP-STU-12",
    statute: "7 CFR 273.5(b)",
    explanation: "College students enrolled half-time or more are ineligible for SNAP unless they meet a federal exemption.",
    procedure: [
      "Request verification of enrollment status from the educational institution.",
      "Evaluate the student against exemptions: working 20 hours/week, participating in federal work-study, or caring for a dependent child.",
      "If an exemption is verified, log the specific exemption code prior to income calculation."
    ]
  },
  "SNAP-DED-01": {
    ruleId: "SNAP-DED-01",
    statute: "7 CFR 273.9(d)(6)(iii)",
    explanation: "Households that incur heating or cooling costs separate from their rent are entitled to the Standard Utility Allowance.",
    procedure: [
      "Verify the household is billed for heating or cooling costs.",
      "If verified, apply the state-specific SUA multiplier to the shelter deduction calculation.",
      "Do not request exact utility bills if the household qualifies for the mandated SUA threshold."
    ]
  }
};

// ============================================================================
// SYSTEM INSTRUCTIONS
// ============================================================================

export const PERSONA_INSTRUCTIONS: Record<'client' | 'worker', string> = {
  'client': `
[PERSONA DIRECTIVE: RESIDENT NAVIGATOR]
- Use plain, respectful language to explain visible facts, missing information and human-review needs.
- DOCUMENT UPLOADED: The legacy "statutorySufficiency" field is an illustrative model estimate only, not legal sufficiency or a calibrated probability. A score of 1.0 does not prove compliance or make a document primary evidence.
- In "complianceNote", explain uncertainty and next review steps. Cite only supplied identifiable sources where relevant; if their applicability or currency is unknown, say so. Do not invent a citation, require an unverified document or make a program decision.`,
  
  'worker': `
[PERSONA DIRECTIVE: ELIGIBILITY WORKER]
- Distinguish observed text from inference, and flag ambiguous, missing or conflicting facts for review. Extraction is model-generated, not deterministic.
- DOCUMENT UPLOADED: The legacy "statutorySufficiency" field is an illustrative model estimate only, not legal sufficiency or a calibrated probability. A score of 1.0 does not prove compliance or make a document primary evidence.
- In "complianceNote", explain the visible basis and uncertainty. Cite only supplied identifiable sources where relevant; if their applicability or currency is unknown, say so. Do not invent a citation or decide eligibility, evidence acceptance or work compliance.`
};
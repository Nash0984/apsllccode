// ============================================================================
// TYPE DEFINITIONS
// ============================================================================

export interface StateRuleNode {
  ruleId: string;
  statute: string;
  explanation: string;
  procedure: string[];
}

// ============================================================================
// PROTOTYPE 01 & 03: DOCUMENT EVALUATION ONTOLOGY (Used by Gemini API)
// ============================================================================

export const VERIFICATION_RULES: Record<string, string> = {
  'earned-income': `[DEMO REVIEW FOCUS: GROSS_INCOME]
    Identify visible income-related details such as document type, pay period, employer and gross amount.
    Do not infer missing values, apply eligibility criteria, rank legal evidence, or decide whether a document is sufficient.
    Do not repeat full account numbers, government ID numbers, or full addresses.`,
  'id-citizenship': `[DEMO REVIEW FOCUS: IDENTITY_AND_CITIZENSHIP]
    Identify the visible document type, issuer and dates when legible.
    Do not verify identity, citizenship, immigration status, or legal eligibility.
    Do not repeat full government ID numbers, birth dates, or addresses.`,
  'residency': `[DEMO REVIEW FOCUS: STATE_RESIDENCY]
    Identify the visible document type, issuer and date when legible.
    Do not decide residence, jurisdiction, or program eligibility.
    Do not repeat a full home address, account number, or government ID number.`,
  'asset-verification': `[DEMO REVIEW FOCUS: COUNTABLE_RESOURCES]
    Identify visible account type, statement period, institution and balance fields when legible.
    Do not classify resources under program rules or decide whether a document is sufficient.
    Do not repeat account numbers or full addresses.`,
  'abawd-work': `[DEMO REVIEW FOCUS: ABAWD_TIME_LIMITS_AND_EXEMPTIONS]
    Identify visible work, activity or time-period details when legible.
    Do not determine whether a person meets a work rule, exemption, time limit, or eligibility criterion.
    Do not repeat full government ID numbers or addresses.`
};

// ============================================================================
// PROTOTYPE 02: DETERMINISTIC POLICY ROUTING ONTOLOGY (Used by functions/api/ai/route.ts)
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
- TEXT QUERY: Explain the example in plain, respectful language. Do not present it as current or complete program guidance or a decision about the resident.
- DOCUMENT UPLOADED: Extract only visible details and provide a "reviewNote" that identifies uncertainty or a useful human follow-up. Do not assess legal sufficiency, compliance, or eligibility.`,
  
  'worker': `
[PERSONA DIRECTIVE: ELIGIBILITY WORKER]
- TEXT QUERY: Explain the example and identify uncertainty. Do not present it as authoritative, current policy or a verified legal interpretation.
- DOCUMENT UPLOADED: Extract only visible details and provide a "reviewNote" that identifies uncertainty or a useful human follow-up. Do not assess legal sufficiency, compliance, or eligibility.`
};
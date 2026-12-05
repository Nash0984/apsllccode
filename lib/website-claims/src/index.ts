import { CLAIM_TOKEN, createClaimReader } from "./read-claims.ts";

export type ClaimStatus =
  | "source_verified"
  | "user_reported"
  | "needs_confirmation"
  | "placeholder";

export interface ClaimSource {
  type: "public_source" | "owner_reported";
  label: string;
  url?: string;
  scope?: string;
}

export interface ClaimRecord {
  id: string;
  display: string;
  formats?: Record<string, string>;
  numericValue?: number;
  status: ClaimStatus;
  sources: ClaimSource[];
  reviewedAt: string;
  reviewQuestion?: string;
}

const REVIEWED_AT = "2026-11-12";
const ownerSource: ClaimSource = {
  type: "owner_reported",
  label: "Resume owner-provided information; no primary record is stored here.",
};

function ownerClaim(
  id: string,
  display: string,
  options: {
    status?: ClaimStatus;
    numericValue?: number;
    formats?: Record<string, string>;
    reviewQuestion?: string;
    reviewedAt?: string;
  } = {},
): ClaimRecord {
  return {
    id,
    display,
    status: options.status ?? "user_reported",
    sources: [ownerSource],
    reviewedAt: options.reviewedAt ?? REVIEWED_AT,
    ...(options.numericValue === undefined ? {} : { numericValue: options.numericValue }),
    ...(options.formats ? { formats: options.formats } : {}),
    ...(options.reviewQuestion ? { reviewQuestion: options.reviewQuestion } : {}),
  };
}

function publicClaim(
  id: string,
  display: string,
  source: ClaimSource,
  options: {
    status?: ClaimStatus;
    numericValue?: number;
    formats?: Record<string, string>;
    reviewQuestion?: string;
    sourceScope?: string;
    reviewedAt?: string;
  } = {},
): ClaimRecord {
  return {
    id,
    display,
    status: options.status ?? "needs_confirmation",
    sources: [options.sourceScope ? { ...source, scope: options.sourceScope } : source],
    reviewedAt: options.reviewedAt ?? REVIEWED_AT,
    ...(options.numericValue === undefined ? {} : { numericValue: options.numericValue }),
    ...(options.formats ? { formats: options.formats } : {}),
    ...(options.reviewQuestion ? { reviewQuestion: options.reviewQuestion } : {}),
  };
}

function placeholderClaim(id: string, display: string, reviewQuestion: string): ClaimRecord {
  return {
    id,
    display,
    status: "placeholder",
    sources: [
      {
        type: "owner_reported",
        label: "Owner requested a placeholder; the historical figure remains unverified.",
      },
    ],
    reviewedAt: "2026-11-13",
    reviewQuestion,
  };
}

/**
 * Shared career and program-outcome facts used by the portfolio and APS sites.
 * This is a public-copy evidence register, not a software-project register.
 */
export const CLAIMS = {
  "identity.founder-name": ownerClaim("identity.founder-name", "Graham O'Neill", {
    formats: { firstName: "Graham" },
  }),
  "career.experience-years": ownerClaim("career.experience-years", "15 years", {
    numericValue: 15,
  }),
  "career.aps-founded": ownerClaim("career.aps-founded", "March 2026"),
} satisfies Record<string, ClaimRecord>;

export type ClaimId = keyof typeof CLAIMS;

const claimReader = createClaimReader(CLAIMS);

export function getClaim(id: ClaimId): (typeof CLAIMS)[ClaimId] {
  return claimReader.getClaim(id);
}

export const { claimText, resolveClaimText, resolveClaimReferences } = claimReader;

const OUTCOME_FIGURE =
  /(?:\$\s*)?\d[\d,]*(?:\.\d+)?(?:\s*\+)?(?:\s+(?:million|billion|thousand)(?:\s+in\s+(?:(?:federal|state)\s+)?(?:benefits?|refunds?|grants?|funding|fees|cash[- ](?:match|awards?)))?|\s+(?:households?|returns?|refunds?|jurisdictions?|navigators?|programs?|weeks?|months?|seasons?|sites?|people|families|clients|staff|specialists|practitioners|enrollments?|awards?|cash[- ]awards?|dollars?|grants?|petitions?|years?|employees?|applications?|members?|taxpayers?|transactions?|in\s+(?:(?:federal|state)\s+)?(?:benefits?|refunds?|grants?|funding|fees|cash[- ](?:match|awards?)|SNAP))|\s*%)/gi;

export function claimReferences(text: string): string[] {
  return [...text.matchAll(CLAIM_TOKEN)].map((match) => match[1]);
}

export function findUnregisteredOutcomeFigures(text: string): string[] {
  const copyWithoutReferences = text
    .replace(CLAIM_TOKEN, "")
    .replace(/https?:\/\/[^\s'"`]+/g, "")
    .replace(/\bCOVID-19\b/g, "COVID");
  return [...copyWithoutReferences.matchAll(OUTCOME_FIGURE)].map((match) => match[0].trim());
}

/** Manual source review is valid for 365 UTC calendar days, including day 365. */
export const OUTCOME_REVIEW_WINDOW_DAYS = 365;
const DAY_MS = 86_400_000;

function reviewDateTimestamp(value: string): number {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return NaN;
  const timestamp = Date.parse(`${value}T00:00:00.000Z`);
  return Number.isFinite(timestamp) && new Date(timestamp).toISOString().slice(0, 10) === value
    ? timestamp
    : NaN;
}

/** Checks register dates only; never fetches or continuously monitors sources. */
export function validateOutcomeClaimFreshness(
  asOf = new Date(),
  claims: Readonly<Record<string, ClaimRecord>> = CLAIMS,
): string[] {
  if (!Number.isFinite(asOf.getTime())) throw new Error("Invalid claim freshness check date.");
  const today = Date.parse(`${asOf.toISOString().slice(0, 10)}T00:00:00.000Z`);
  const errors: string[] = [];
  for (const [id, record] of Object.entries(claims)) {
    if (!id.startsWith("results.") || record.status !== "source_verified") continue;
    const reviewed = reviewDateTimestamp(record.reviewedAt);
    if (!Number.isFinite(reviewed)) {
      errors.push(`Source-verified outcome has no valid review date: ${id}.`);
    } else if (reviewed > today) {
      errors.push(`Source-verified outcome has a future review date: ${id} (${record.reviewedAt}).`);
    } else if ((today - reviewed) / DAY_MS > OUTCOME_REVIEW_WINDOW_DAYS) {
      errors.push(
        `Source-verified outcome review is overdue: ${id} (reviewed ${record.reviewedAt}; ` +
        `window ${OUTCOME_REVIEW_WINDOW_DAYS} days). Manually recheck the cited evidence before updating reviewedAt.`,
      );
    }
  }
  return errors;
}

export function validateClaimRegister(asOf = new Date()): string[] {
  const errors: string[] = [];
  const allowedStatuses = new Set<ClaimStatus>([
    "source_verified",
    "user_reported",
    "needs_confirmation",
    "placeholder",
  ]);

  for (const [key, record] of Object.entries(CLAIMS)) {
    if (record.id !== key) errors.push(`Claim key and stable ID differ: ${key}.`);
    if (!record.display.trim()) errors.push(`Claim has no current display value: ${key}.`);
    if (!allowedStatuses.has(record.status)) errors.push(`Claim status is invalid: ${key}.`);
    if (!record.sources.length) errors.push(`Claim has no source or owner-reported basis: ${key}.`);
    if (
      record.status === "source_verified" &&
      !record.sources.some((source) => source.type === "public_source")
    ) {
      errors.push(`Source-verified claim has no public source: ${key}.`);
    }
    if (
      (record.status === "user_reported" || record.status === "placeholder") &&
      !record.sources.some((source) => source.type === "owner_reported")
    ) {
      errors.push(`Owner-reported claim has no owner-reported basis: ${key}.`);
    }
    if (!Number.isFinite(reviewDateTimestamp(record.reviewedAt))) errors.push(`Claim has no valid review date: ${key}.`);
    if (
      (record.status === "needs_confirmation" || record.status === "placeholder") &&
      !record.reviewQuestion?.trim()
    ) {
      errors.push(`Claim needs confirmation but has no question: ${key}.`);
    }
    if (record.status === "placeholder" && !/^\[.+\bTBD\]$/i.test(record.display)) {
      errors.push(`Placeholder claim must use an explicit [TBD] display value: ${key}.`);
    }
    if (record.status === "placeholder" && record.numericValue !== undefined) {
      errors.push(`Placeholder claim cannot carry a numeric value: ${key}.`);
    }
    for (const source of record.sources) {
      if (source.type === "public_source" && (!source.url || !/^https:\/\//.test(source.url))) {
        errors.push(`Public claim source must have an HTTPS link: ${key}.`);
      }
    }
  }
  return [...errors, ...validateOutcomeClaimFreshness(asOf)];
}

export function validatePublicClaim(
  id: string,
  options: { allowPlaceholder?: boolean } = {},
): string[] {
  if (!Object.hasOwn(CLAIMS, id)) return [`Unknown shared claim: ${id}.`];

  const record = CLAIMS[id as ClaimId];
  const errors: string[] = [];

  if (!record.sources.length) {
    errors.push(`Claim has no source or owner-reported basis: ${id}.`);
  }
  if (record.status === "needs_confirmation") {
    errors.push(`Public copy uses a claim that needs confirmation: ${id}.`);
  }
  if (record.status === "placeholder" && !options.allowPlaceholder) {
    errors.push(`Public copy uses a resume-only placeholder: ${id}.`);
  }
  if (
    record.status === "source_verified" &&
    !record.sources.some(
      (source) => source.type === "public_source" && source.url && /^https:\/\//.test(source.url),
    )
  ) {
    errors.push(`Source-verified claim has no linked public source: ${id}.`);
  }
  if (
    record.status === "user_reported" &&
    !record.sources.some((source) => source.type === "owner_reported")
  ) {
    errors.push(`Owner-reported claim has no owner-reported basis: ${id}.`);
  }

  return errors;
}

export function claimsNeedingConfirmation(): Array<{ id: ClaimId; question: string }> {
  return (Object.entries(CLAIMS) as Array<[ClaimId, ClaimRecord]>)
    .filter(([, record]) => record.status === "needs_confirmation" || record.status === "placeholder")
    .map(([id, record]) => ({ id, question: record.reviewQuestion! }));
}

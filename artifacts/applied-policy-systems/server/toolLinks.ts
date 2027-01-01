import type { Env } from "./env.ts";

/** The tools that open on their own address. Each has one setting, so the address is changed without a code change. */
export const TOOL_LINK_IDS = ["policyNavigator", "taxRoundtable", "vitaTaxPreparation", "qcPlatform", "partnerReporting", "programCases"] as const;
export type ToolLinkId = (typeof TOOL_LINK_IDS)[number];
/** An address for each tool. An empty string means the tool has no address right now and the page shows no link. */
export type ToolLinks = Record<ToolLinkId, string>;

/** The setting that holds each tool's address, in Cloudflare Pages under Settings, Variables and Secrets. */
export const TOOL_LINK_SETTINGS: Record<ToolLinkId, "TOOL_URL_POLICY_NAVIGATOR" | "TOOL_URL_TAX_ROUNDTABLE" | "TOOL_URL_VITA_TAX_PREPARATION" | "TOOL_URL_QC_PLATFORM" | "TOOL_URL_PARTNER_REPORTING" | "TOOL_URL_PROGRAM_CASES"> = {
  policyNavigator: "TOOL_URL_POLICY_NAVIGATOR",
  taxRoundtable: "TOOL_URL_TAX_ROUNDTABLE",
  vitaTaxPreparation: "TOOL_URL_VITA_TAX_PREPARATION",
  qcPlatform: "TOOL_URL_QC_PLATFORM",
  partnerReporting: "TOOL_URL_PARTNER_REPORTING",
  programCases: "TOOL_URL_PROGRAM_CASES",
};

/**
 * Used when a setting is not set, and by the page when the settings endpoint cannot be reached.
 * */
export const DEFAULT_TOOL_LINKS: ToolLinks = {
  policyNavigator: "https://navigator.appliedpolicysystems.com",
  taxRoundtable: "https://free-tax-prep-navigator.cloud.run",
  vitaTaxPreparation: "https://vita.appliedpolicysystems.com",
  qcPlatform: "https://qc.appliedpolicysystems.com",
  // The Apply page is the part a visitor can use with no sign-in; the site's front page is for staff.
  partnerReporting: "https://verify.appliedpolicysystems.com/apply",
  // The program case system has no public address yet, so its row says it is not available until a setting names one.
  programCases: "",
};

/** A setting is an https address with no sign-in details in it, or "off" or empty to turn the link off. */
export function readToolLink(value: string | undefined, fallback: string): string {
  if (value === undefined) return fallback;
  const text = value.trim();
  if (text === "" || text.toLowerCase() === "off") return "";
  try {
    const url = new URL(text);
    return url.protocol === "https:" && url.username === "" && url.password === "" ? url.href : fallback;
  } catch {
    return fallback;
  }
}

export function readToolLinks(env: Partial<Env>): ToolLinks {
  const links = Object.fromEntries(
    TOOL_LINK_IDS.map((id) => [id, readToolLink(env[TOOL_LINK_SETTINGS[id]], DEFAULT_TOOL_LINKS[id])]),
  );
  return links as ToolLinks;
}

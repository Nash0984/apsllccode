/**
 * Every walkthrough video on the site, each with a caption file (.vtt) and the same captions as text (.txt). Only the
 * quality control system videos have sound. A test checks each `seconds` against its MP4.
 *
 * The tool videos are made by scripts/record-tool-videos. Re-run the recording after a tool changes, then update
 * its seconds here. `shows` says in words what happens on screen.
 */
export interface ToolVideo { file: string; title: string; seconds: number; shows: string }

export const TOOL_VIDEOS = {
  'tax-credits-and-benefits-screening': {
    file: 'tax-credits-and-benefits-screening',
    title: 'Tax Help and Benefits in One Visit',
    seconds: 148,
    shows:
      'A tax site volunteer helps a single parent of two, starting from the Tools page. The household questions come first: California, a parent who is 34 with a Social Security number valid for work, single on December 31, and children aged 4 and 7 who lived there all year, one at a school that serves meals. Filing status becomes head of household, then $9,000 in wages, $1,100 rent with the jurisdiction\'s utility allowance, and $40 in the bank are entered. The taxpayer signs a consent to use with a PIN and a separate consent to disclose, and may decline either. The results show about $4,585 back, $808 a month in SNAP with the 7-day test, Medicaid or CHIP for all 3 people, WIC for the 4-year-old, and free school meals for the 7-year-old.',
  },
  'benefits-by-immigration-status': {
    file: 'benefits-by-immigration-status',
    title: 'Benefits by Immigration Status',
    seconds: 51,
    shows:
      'A benefits navigator helps a green card holder in Pennsylvania, starting from the Tools page. The category code IR1 is typed from the sample green card. Food, health and cash help come first, then picking Pennsylvania adds its own rules. The video shows what has to wait and who does not, and opens the SNAP row to show the rule and its primary sources.',
  },
  // Off the site since January 1, 2027: it shows a 5-year recovery rule that a court set aside on December 28, 2026. Its files stay, and it comes back once it is filmed again and the owner approves it.
  'medical-exemption-form-checker': {
    file: 'medical-exemption-form-checker',
    title: 'Medical Exemption Form Checker',
    seconds: 110,
    shows:
      'A clinic checks a SNAP and Medicaid medical exemption form, starting from the Tools page. "Do I need a form?" shows ways to skip a form, each linked to its rule. Then the clinic reads a photo of a sample form locally in the browser without uploading it. The checker picks answers for 7 of 8 questions, citing the line it read, and the clinic picks the remaining answer. The review finds 7 of 8 parts of the form don\'t fully match the federal rule, shows one line for each program and the diagnosis rule with its source, and ends on the model form and a one-page letter a provider can sign.',
  },
  'plain-language-public-benefits-glossary': {
    file: 'plain-language-public-benefits-glossary',
    title: 'Plain Language Benefits Glossary',
    seconds: 92,
    shows:
      'An agency writer in Pennsylvania must tell a household its SNAP will end, starting from the Tools page. "Fair hearing" is looked up with Pennsylvania picked, showing plain words, an example and the source, then eCIS, Pennsylvania\'s benefit system. The practice notice is checked, one click swaps in 6 plain words, and the result lists what is left to fix with sources. Then the office\'s planned text message is checked, catching 3 problems: a shortened link, calling itself a notice, and a link that is not an official .gov site.',
  },
  // Off the site since January 1, 2027: the rebuilt navigator gives different totals. Its files stay, and it comes back once it is filmed again and the owner approves it.
  'tax-and-benefits-policy-navigator': {
    file: 'tax-and-benefits-policy-navigator',
    title: 'Tax and Benefits Policy Navigator',
    seconds: 81,
    shows:
      'A benefits navigator in Philadelphia helps a parent of two, starting from the Tools page and opening the policy navigator. The 40-program household screener runs on Philadelphia, Pennsylvania and federal rules with explanations written for a caseworker: one parent and two children in the household roster, wages of $2,300 a month, rent of $1,100 and heat paid, the homeowner box cleared, and the IRC section 7216 tax consent form checked. Running all programs at once estimates $3,002.87 a month in recurring benefits and $11,628.76 a year in tax credits and forgiveness, shows how SNAP, tax and Medicaid rules each group the same household differently, and displays the SNAP calculation worksheet with primary sources.',
  },
  // Off the site since January 1, 2027: the practice site no longer opens with a choice of five roles. Its files stay, and it comes back once it is filmed again and the owner approves it.
  'vita-tax-preparation': {
    file: 'vita-tax-preparation',
    title: 'VITA Tax Preparation Practice Site',
    seconds: 75,
    shows:
      'A site coordinator opens the VITA Tax Preparation Practice Site from the Tools page, reviews the practice-only safeguard banner and five separate roles, opens the Pat Practice-Single intake with its 900-70 practice SSN and Pennsylvania wages, checks separation of duties and disabled IRS transmission on the quality review queue, opens returning-client blind-index lookup and dated tax rules with nonfinal 2026 forms marked draft, and finishes on the site coordinator dashboard.',
  },
} satisfies Record<string, ToolVideo>;

/** The recordings of the Benefits Program Case System, in the order they are watched, under public/videos/program-cases. */
export interface ProgramCaseVideo { id: string; title: string; seconds: number }
export const PROGRAM_CASE_VIDEOS: readonly ProgramCaseVideo[] = [
  { id: '01-open-a-case', title: 'Caseworker: open a Medicaid case and give the resident a code', seconds: 38 },
  { id: '02-resident-files-income', title: 'Resident: file income information for review', seconds: 50 },
  { id: '03-review-and-decide', title: 'Caseworker: review two income sources and decide', seconds: 61 },
  { id: '04-resident-sees-outcome', title: 'Resident: see the decision and its reason', seconds: 43 },
];

/**
 * A video recorded in the quality control system, under public/videos/qc-platform, each signed in as the staff member
 * it follows. Its title is the first line of its captions as text, so the page and the video name it alike.
 */
export interface QcVideo { id: string; title: string; seconds: number }

/** The first video, shown open on the Tools page row. */
export const QC_FIRST: QcVideo = { id: '01-overview', title: 'A QC director starts the week', seconds: 41 };

/** The other walkthroughs, under the first, in the order they are watched. */
export const QC_WALKTHROUGHS: readonly QcVideo[] = [
  { id: '02-reviewer-submission', title: 'A reviewer finishes a case and sends it on', seconds: 32 },
  { id: '03-supervisory-clearance', title: "A supervisor clears a reviewer's case", seconds: 21 },
  { id: '04-casework', title: 'A supervisor runs the casework day', seconds: 34 },
  { id: '05-policy', title: 'A reviewer checks policy before deciding', seconds: 22 },
  { id: '06-quality', title: 'A director checks that reviews are accurate', seconds: 34 },
  { id: '07-performance', title: 'A director prepares the monthly report', seconds: 42 },
  { id: '08-administration', title: "A new system administrator's first day", seconds: 28 },
  { id: '09-integrations-ai', title: 'A director checks connections and AI governance', seconds: 23 },
  { id: '10-reviewer-work-queue', title: 'A reviewer works through assigned cases', seconds: 25 },
  { id: '11-policy-reader', title: 'A reviewer reads the policy behind a rule', seconds: 15 },
];

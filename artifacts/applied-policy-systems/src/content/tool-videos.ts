/**
 * Every walkthrough video on the site, each with a caption file (.vtt) and the same captions as text (.txt). Only the
 * quality control system videos have sound. A test checks each `seconds` against its MP4.
 *
 * The five tool videos are made by scripts/record-tool-videos. Re-run the recording after a tool changes, then update
 * its seconds here. `shows` says in words what happens on screen.
 */
export interface ToolVideo { file: string; title: string; seconds: number; shows: string; narrated?: boolean }

export const TOOL_VIDEOS = {
  'tax-credits-and-benefits-screening': {
    file: 'tax-credits-and-benefits-screening',
    title: 'Tax Help and Benefits in One Visit',
    seconds: 148,
    shows:
      'A tax site volunteer helps a single parent of two, starting from the Tools page. The household questions come first: California, a parent who is 34 with a Social Security number valid for work, single on December 31, and children aged 4 and 7 who lived there all year, one at a school that serves meals. Filing status becomes head of household, then $9,000 in wages, $1,100 rent with the state utility allowance, and $40 in the bank are entered. The taxpayer signs a consent to use with a PIN and a separate consent to disclose, and may decline either. The results show about $4,585 back, $808 a month in SNAP with the 7-day test, Medicaid or CHIP for all 3 people, WIC for the 4-year-old, and free school meals for the 7-year-old.',
  },
  'benefits-by-immigration-status': {
    file: 'benefits-by-immigration-status',
    title: 'Benefits by Immigration Status',
    seconds: 46,
    shows:
      'A benefits navigator helps a green card holder in Pennsylvania, starting from the Tools page. The category code IR1 is typed from the sample card, and 13 of 18 federal programs come back. Picking Pennsylvania adds its own rules, for 14 of 18. The SNAP row opens to show the rule and its primary sources.',
  },
  'medical-exemption-form-checker': {
    file: 'medical-exemption-form-checker',
    title: 'Medical Exemption Form Checker',
    seconds: 125,
    shows:
      'A clinic gets a medical exemption form for SNAP and Medicaid, starting from the Tools page. "Do I need a form?" shows the ways the federal rules skip a medical form, each linked to its rule. Then the form is checked against both rules, 8 questions in all: who can sign, a diagnosis, what the doctor or nurse decides, clear cases, agency records first, a medical records release, how it asks about medical frailty and a way to ask when a condition is not on a list. The review finds 4 of 8 parts don\'t fully match, gives one line for each program, opens what the rule says about a diagnosis with its source, and ends on the model form and a one-page letter a provider can sign.',
  },
  'plain-language-public-benefits-glossary': {
    file: 'plain-language-public-benefits-glossary',
    title: 'Plain Language Benefits Glossary',
    seconds: 52,
    shows:
      'An agency writer in Pennsylvania must tell a household its SNAP will end, starting from the Tools page. "Fair hearing" is looked up with Pennsylvania picked, showing plain words, an example and the primary source, then eCIS, Pennsylvania\'s benefit system. Then the draft notice is checked, one click swaps in 6 plain words, and the result lists what is left to fix, each with a plain fix and its source.',
  },
  'tax-and-benefits-policy-navigator': {
    file: 'tax-and-benefits-policy-navigator',
    title: 'Tax and Benefits Policy Navigator',
    seconds: 81,
    shows:
      'A benefits navigator in Philadelphia helps a parent of two, starting from the Tools page and opening the policy navigator. The 40-program household screener runs on Philadelphia, Pennsylvania and federal rules with explanations written for a caseworker: one parent and two children in the household roster, wages of $2,300 a month, rent of $1,100 and heat paid, the homeowner box cleared, and the IRC section 7216 tax consent form checked. Running all programs at once estimates $3,002.87 a month in recurring benefits and $11,628.76 a year in tax credits and forgiveness, shows how SNAP, tax and Medicaid rules each group the same household differently, and displays the SNAP calculation worksheet with primary sources.',
  },
  'free-tax-prep-roundtable': {
    file: 'free-tax-prep-roundtable',
    title: 'Free Tax Prep Roundtable',
    seconds: 121,
    narrated: true,
    shows:
      'A VITA volunteer moves from home-page search and Command-K quick jump through role-based training steps, plain-language guides and U.S. Letter printable sheets, verified publication corrections with client-side privacy blocking, side-by-side tax numbers, IRS notices and e-file rejects, the refundable credits check under T.D. 10064, desk calculators and a live NHTSA VIN assembly lookup, audience-filtered handouts, site operations, and the cited tax law assistant.',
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
export const QC_FIRST: QcVideo = { id: '01-rent-variance', title: 'A reviewer finds a rent variance', seconds: 88 };

/** The other walkthroughs, under the first, in the order they are watched. */
export const QC_WALKTHROUGHS: readonly QcVideo[] = [
  { id: '02-rule-check', title: 'A reviewer checks the rule', seconds: 50 },
  { id: '03-supervisory-clearance', title: 'A supervisor clears the review', seconds: 41 },
  { id: '04-monthly-rate', title: "A director gets the month's rate", seconds: 62 },
  { id: '05-error-actions', title: 'A director acts on the errors', seconds: 44 },
  { id: '06-reviewer-access', title: 'An administrator gives a new reviewer access', seconds: 31 },
];

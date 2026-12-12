/**
 * Every walkthrough video on the site. The videos have no sound, so each has a caption file (.vtt) and the same
 * captions as text (.txt). A test checks each `seconds` against its MP4.
 *
 * The four tool videos are made by scripts/record-tool-videos. Re-run the recording after a tool changes, then update
 * its seconds here. `shows` says in words what happens on screen.
 */
export interface ToolVideo { file: string; title: string; seconds: number; shows: string }

export const TOOL_VIDEOS = {
  'screen-a-family-for-tax-credits-and-snap': {
    file: 'screen-a-family-for-tax-credits-and-snap',
    title: 'Screen a family for tax credits and SNAP',
    seconds: 100,
    shows:
      'From the Tools page, a fictional parent and two children, a baby born this year and a 7-year-old, are entered with their ages and Social Security numbers. The baby counts because the home was theirs for more than half the months they were alive. Head of household opens up because a child lived in the home and the parent pays for it. Wages, tax taken out, rent and child care follow, then the answers are checked. The results show the family could get back about $10,445, who counts for each credit with the law behind each test, and how each line is worked out. A SNAP check with the same answers estimates about $530 a month.',
  },
  'look-up-benefits-by-immigration-status': {
    file: 'look-up-benefits-by-immigration-status',
    title: 'Look up benefits by immigration status',
    seconds: 40,
    shows:
      'From the Tools page, the tool opens on its start screen and "Look up a card" is pressed. A green card is picked and its category code is typed from the sample card. The answer shows 13 of 18 federal programs the person can get, then 14 of 18 when Pennsylvania is picked as where they live. The SNAP row opens to show the rule and its primary sources.',
  },
  'check-a-medical-exemption-form': {
    file: 'check-a-medical-exemption-form',
    title: 'Check a medical exemption form',
    seconds: 114,
    shows:
      'From the Tools page, "Do I need a form?" shows the ways the federal rules skip a medical form, each linked to its rule. Then a sample form is checked against the SNAP and Medicaid rules, 8 parts in all: who can sign, a diagnosis, what the doctor or nurse decides, clear cases, agency records first, a medical records release, how it asks about medical frailty and a way to ask when a condition is not on a list. The review finds 4 of the 8 parts do not fully match, gives one line for each program, opens what the rule says about a diagnosis, with its source, and ends on the model form and a short letter a provider can sign.',
  },
  'plain-language-for-tax-and-benefits': {
    file: 'plain-language-for-tax-and-benefits',
    title: 'Plain language for tax and benefits',
    seconds: 53,
    shows:
      'From the Tools page, "fair hearing" is searched with Pennsylvania picked, showing the plain words, an example and the primary source, then Pennsylvania\'s eCIS benefit system from the State Benefit Systems terms. Then the sample notice is checked, one click swaps in 6 plain words, and the result lists what is left to fix, each with a plain fix and its source.',
  },
} satisfies Record<string, ToolVideo>;

/**
 * A video recorded in the quality control system, under public/videos/qc-platform, each signed in as the staff member
 * it follows. Its title is the first line of its captions as text, so the page and the video name it alike.
 */
export interface QcVideo { id: string; title: string; seconds: number }

/** The overview, shown open on the Tools page row. */
export const QC_OVERVIEW: QcVideo = { id: '01-overview', title: 'A QC director starts the week', seconds: 40 };

/** The focused walkthroughs, under the overview. */
export const QC_WALKTHROUGHS: readonly QcVideo[] = [
  { id: '02-reviewer-submission', title: 'Reviewer: document and submit a case', seconds: 41 },
  { id: '03-supervisory-clearance', title: 'Supervisor: inspect and clear the review', seconds: 30 },
  { id: '04-casework', title: 'A supervisor runs the casework day', seconds: 42 },
  { id: '05-policy', title: 'A reviewer checks policy before deciding', seconds: 31 },
  { id: '06-quality', title: 'A director checks that reviews are accurate', seconds: 43 },
  { id: '07-performance', title: 'A director prepares the monthly report', seconds: 51 },
  { id: '08-administration', title: "A new system administrator's first day", seconds: 37 },
  { id: '09-integrations-ai', title: 'A director checks connections and AI governance', seconds: 32 },
  { id: '10-reviewer-work-queue', title: 'Reviewer: work queue and case evidence', seconds: 34 },
  { id: '11-policy-reader', title: 'A reviewer reads the policy behind a rule', seconds: 24 },
];

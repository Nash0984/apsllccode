# Demo experience design

## Design record

[Miro design board](https://miro.com/app/board/uXjVEO26WAo=/)

The board and these notes record the same decisions. The running browser demos
take priority over board documentation.

For the later comparison of what the demos execute, related public examples,
and the owner's requirement to demonstrate existing application code, see the
[13 November comparative review](comparative-review.md). It supplements this
design history; it does not claim that the recommended working-application
demonstrations have already been implemented.

## Visitor need

Program teams need to try a representative workflow, inspect what determines
the next step, and distinguish a simulation from an operational service.
They should not have to read a technical report before finding the demo.

## Design decision

The entry now leads with two direct system starting points and short role
descriptions. Focused AI experiments have a separate, secondary entry area.
A compact safety statement precedes every starting point. Detailed research
does not occupy the first screen.

The selected source workflows remain separate and unchanged: income
application/confirmation/calculation/human decision/review, and QC
investigation/finding/assembly/supervisory review/director release. Navigation
links scroll to existing sections rather than unmounting and losing local work.
Independent resets remain explicit.

After the system demonstrations, a short AI boundary section distinguishes
the required integrated architecture from the limited experiments. Its
code/research detail is expandable. Gemini disclosure and session setup sit
before the controls that actually send experiment inputs, rather than
interrupting the browser-only simulations.

## Requirements behind the design

- APS company voice throughout; practical, source-grounded and explicit about
  limitations, rather than promotional claims.
- Always a person for an eligibility determination. Calculation is not
  authorization; roles in a simulation are not real authentication.
- A future integrated LLM must consult the same canonical, versioned
  deterministic engine and governing rule set as the entire integrated
  eligibility system. The retained experiments do not do this.
- Show synthetic/dating/coverage limits before interaction and source details
  near the relevant workflow. Do not hide essential risk information in a
  research disclosure.
- Native navigation, radios, buttons and details; visible focus, associated
  labels and understandable errors. Give local wide-content scrolling a
  named keyboard target.
- Responsive stacked entry panels on small screens, readable touch targets
  and no page-level horizontal scrolling.

## Evidence and verification

See [source evidence and checks](evidence.md),
[executable neuro-symbolic map](neurosymbolic-code-map.md), and
[audited eligibility research](audited-neurosymbolic-eligibility.md).

The original browser pass exercised supported and rejected actions, human
handoffs, downloads, independent resets, keyboard controls and phone/tablet/
desktop layouts. After the presentation-only reorganization, desktop,
320px and 768px screenshots verified the new entry, with builds/tests rerun. The
workflow components and state machines were not altered by the reorganization.

The Miro board labels current demonstrations separately from requirements for
an integrated system. It is a design/evidence record, not agency approval,
an audit certification or proof of production readiness.

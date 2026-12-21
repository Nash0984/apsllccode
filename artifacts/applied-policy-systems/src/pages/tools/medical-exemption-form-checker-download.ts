import { offlinePage } from '../../tools/medical-exemption-form-checker/offline-page.ts';

/**
 * The shared tool code writes the offline copy for grahamoneill.com and stays unchanged here, so the APS download
 * swaps each mention of that site for the company at build time. Each swap must find its text, so a build fails
 * if the shared code ever moves one of them.
 */
const SWAPS: Array<[string, string]> = [
  ['<title>Medical Exemption Form Checker | Graham O\'Neill</title>', '<title>Medical Exemption Form Checker | Applied Policy Systems</title>'],
  ['was saved from grahamoneill.com/tools/medical-exemption-form-checker.', 'was saved from appliedpolicysystems.com/tools/medical-exemption-form-checker.'],
  ['/* Same type families as grahamoneill.com;', '/* Same type families as the website;'],
];

export function apsOfflinePage(page = offlinePage()): string {
  return SWAPS.reduce((html, [shared, aps]) => {
    if (!html.includes(shared)) throw new Error(`The offline form checker changed; update SWAPS in medical-exemption-form-checker-download.ts: ${shared}`);
    return html.replace(shared, aps);
  }, page);
}

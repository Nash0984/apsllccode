# Tools shared by both sites

appliedpolicysystems.com (repo `apsllccode`) and grahamoneill.com (repo `graham-oneill-website`) carry the same files under `src/tools`, byte for byte. Only each site's page that shows a tool differs.

- `rules-engine/jawn-the-younger`: files copied unchanged from `Nash0984/jawn_the_younger` at the commit in `shared-files.json`, with their original tests.
- `rules-engine/qc-platform`: the review modules and two rule files copied from `Nash0984/qc_platform` at the commit in `shared-files.json`, in the same folders. The code is unchanged. In the two rule files, the reviewer's email address in each `reviewedBy` and `verifiedBy` note is replaced by his name, because neither site shows a personal email address; no rule value or quoted passage changes. Their tests run in qc_platform; this site checks the rule passages and the sample case.
- `rules-engine/rule-context.js`: loads the jawn_the_younger rule files by import, as `src/mcp/server.js` loads them from disk.
- `rules-engine/qc-platform-rules.js`: builds qc_platform's rule set from its rule files by import, as `rules/load.ts` does from disk.
- `rules-engine/browser-file-system.js`, `browser-path.js`, `browser-crypto.js` and `z3-solver-stand-in.js`: stand-ins for `node:fs`, `node:path`, `node:crypto` and the Z3 solver in the browser build (Vite aliases). Each fails loudly if a tool calls it.
- `work-hours-and-income-check`: `run-check.js` asks the jawn_the_younger engine; `expected-results.json` holds the hand-checked answers for the three sample cases.
- `snap-payment-accuracy-review`: `run-review.js` asks qc_platform's `calc()`, `variance()` and `costShare()`; `expected-results.json` holds the hand-worked answers for the sample case.

To change a shared file: change it in both repos, then rebuild the `files` list in `shared-files.json` in both:

```
node -e "const fs=require('fs'),p=require('path'),c=require('crypto');const root='src/tools';const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(p.join(d,e.name)):[p.join(d,e.name)]);const m=JSON.parse(fs.readFileSync(p.join(root,'shared-files.json'),'utf8'));m.files=Object.fromEntries(walk(root).map(f=>p.relative(root,f).split(p.sep).join('/')).filter(f=>f!=='shared-files.json').sort().map(f=>[f,c.createHash('sha256').update(fs.readFileSync(p.join(root,f))).digest('hex')]));fs.writeFileSync(p.join(root,'shared-files.json'),JSON.stringify(m,null,2)+'\n')"
```

`tests/tools-rules-engine.test.mjs` fails when a file and the manifest disagree.

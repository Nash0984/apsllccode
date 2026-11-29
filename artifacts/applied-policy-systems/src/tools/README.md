# Tools on appliedpolicysystems.com

Each tool's code lives under `src/tools`; only its page sits in `src/pages`. grahamoneill.com (repo `graham-oneill-website`) keeps its own copy of any tool it shows, and changes here do not reach it.

- `rules-engine/qc-platform`: the review modules and two rule files copied from `Nash0984/qc_platform` at the commit in `shared-files.json`, in the same folders. The code is unchanged. In the two rule files, the reviewer's email address in each `reviewedBy` and `verifiedBy` note is replaced by his name, because the site shows no personal email address; no rule value or quoted passage changes. Their tests run in qc_platform; this site checks the rule passages and the sample cases.
- `rules-engine/qc-platform-rules.js`: builds qc_platform's rule set from its rule files by import, as `rules/load.ts` does from disk.
- `rules-engine/browser-file-system.js`, `browser-crypto.js` and `z3-solver-stand-in.js`: stand-ins for `node:fs`, `node:crypto` and the Z3 solver in the browser build (Vite aliases). Each fails loudly if a tool calls it.
- `snap-payment-accuracy-review`: `run-review.js` asks qc_platform's `calc()`, `variance()` and `costShare()`; `expected-results.json` holds the hand-worked answers for the sample case.
- `tax-credits-and-benefits-screening`: `run-screening.js` works a tax year 2026 federal return from `federal-tax-rules-2026.json` (Rev. Proc. 2025-32 and the Form 1040 tables) and asks qc_platform's `calc()` for the SNAP screen; `expected-results.json` holds the hand-worked answers for each wage choice.

Both sample cases name no State: they use the federal figures for the 48 States and DC.

`shared-files.json` lists every file under `src/tools` with its SHA-256 hash, and names the source commit of each copied engine. After a deliberate change, rebuild its `files` list:

```
node -e "const fs=require('fs'),p=require('path'),c=require('crypto');const root='src/tools';const walk=d=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(p.join(d,e.name)):[p.join(d,e.name)]);const m=JSON.parse(fs.readFileSync(p.join(root,'shared-files.json'),'utf8'));m.files=Object.fromEntries(walk(root).map(f=>p.relative(root,f).split(p.sep).join('/')).filter(f=>f!=='shared-files.json').sort().map(f=>[f,c.createHash('sha256').update(fs.readFileSync(p.join(root,f))).digest('hex')]));fs.writeFileSync(p.join(root,'shared-files.json'),JSON.stringify(m,null,2)+'\n')"
```

`tests/tools-rules-engine.test.mjs` fails when a file and the manifest disagree.

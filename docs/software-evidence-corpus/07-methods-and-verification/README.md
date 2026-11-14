# Provenance, verification and restoration

- [Delivery manifest](manifest.json): every original occurrence, SHA-256, bytes, new location, original-path location and private durable object.
- [Storage receipt](storage-receipt.json): independently stored manifest identity and upload/read-back verification boundary.
- [Verification results](verification.json): local identity, navigation, input-set and storage checks.
- [Cold restoration results](restore-verification.json): full download into a separate folder, with post-write hashes.
- [Assembly and restore tool](corpus.py): Python standard library only; does not execute source applications.
- [Retained methods](index.md): original research and packaging tools.

## Restore after merge or in another authorized workspace

```sh
python docs/software-evidence-corpus/07-methods-and-verification/corpus.py restore
```

The manifest and receipt are in Git. The tool obtains temporary private object URLs through the Replit storage service, downloads each distinct payload, verifies its hash and size, and materializes canonical collection copies plus original-path mirrors. Temporary signed URLs are never written into the manifest or logs.

To test restoration without changing the assembled folder:

```sh
python docs/software-evidence-corpus/07-methods-and-verification/corpus.py restore \
  --destination generated-artifacts/corpus-restore-check
```

Private storage access is required. Failure is explicit; a missing download is never replaced with a current file of a different hash. Historical record hashes remain unchanged.

## Verify the current assembled snapshot

```sh
python docs/software-evidence-corpus/07-methods-and-verification/corpus.py verify
```

This checks preservation and delivery only. It does not run an application, execute a source test, review rule bodies or establish semantic completeness.

## Storage policy

Large generated outputs and private research bodies stay out of Git and deployment images. Their complete bytes are in private storage, not just an ignored local path or a pre-merge receipt. The full local folder is present for this review; the restore tool reconstructs it after merge.

The original-path mirror preserves the former directory relationships. Historical references outside the collected material are not silently declared valid; unavailable path dispositions remain in the manifest and retained delivery records.

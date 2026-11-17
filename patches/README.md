# Local dependency patches

`picomatch@4.0.7.patch` applies the ReDoS fix from upstream pull request
[micromatch/picomatch#237](https://github.com/micromatch/picomatch/pull/237),
which had not been released as of November 17, 2026. The workspace ignores only
`CVE-2026-112366` in `pnpm audit` while this patch is present. The root test
suite includes a focused regression check for the patch.

Remove the patch, its audit exception, and the direct test dependency when a
fixed upstream release is available and verified.

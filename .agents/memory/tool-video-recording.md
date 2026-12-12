---
name: Tool video recording
description: Record the tool walkthrough videos only from a branch cut from current main, after the PRs that change their sources have merged.
---

Record the tool walkthrough videos from a branch cut from current `main`, never on a feature branch. Wait until every open pull request that changes a video source has merged, then rebuild, record all affected videos in one pass and open the pull request.

**Why:** The owner confirmed this rule on 2026-12-12. In one session the videos went stale three times, because `main` moved while they were recorded on feature branches. A video is stale when any file listed in `video-sources.json` differs from the copy it was recorded from, so a later merge of a shared page, style or script undoes the recording.

**How to apply:** Before recording, fetch `main` and check which open pull requests touch the video sources. Run `pnpm run videos:check-fresh` on `main` right before pushing the new videos, and rebase or merge `main` again if it moved. The recorder and the freshness check live in `artifacts/applied-policy-systems/scripts/record-tool-videos/`.

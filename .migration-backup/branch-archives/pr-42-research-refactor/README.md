# PR 42 ResearchPage source archive

This folder preserves the exact five changed source files from pull request 42,
commit `0783bf63799560dab185b01a33e7a244dd2a9dee`, on branch
`jules-7082215905881836608-04acbf68`.

The owner chose to archive this work rather than restore the Research page to
the current Applied Policy Systems site. These files are not imported, built or
deployed. The parent `.migration-backup/` directory is excluded from Replit
publishing.

The archived `functions/api/chat.test.ts` targets the retired `/api/chat`
endpoint and expects details that current API handlers intentionally do not
expose. Do not copy that test into the active suite unchanged. The current site
redirects `/research` to `/`; restoring that experience requires a separate
product decision and adaptation to the current application.

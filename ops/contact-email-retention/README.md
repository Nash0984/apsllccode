# Gmail contact-email retention setup

This repository contains the automation code, but its installation and active
state in the mailbox that receives APS contact messages are **unverified**.
Installing and authorizing the script, completing a reviewed dry run, and
explicitly enabling it are separate steps. No mailbox messages or labels were
accessed or changed during this repository work.

## What it does

- You mark a conversation closed by applying the Gmail label
  `APS-Contact-Closed`. Use it only for new conversations closed after the
  automation is enabled; remove it from any older conversations before setup.
- A daily Apps Script checks only labeled threads and verifies that a message
  matches the site's sender, recipient domain, and `New inquiry:` subject
  prefix. It reads message metadata only.
- The first run is a dry run. It records matching thread IDs and timestamps in
  Apps Script properties, reports counts, and never moves mail. Cleanup cannot
  be enabled until a dry run finishes successfully. Review its counts before
  running `enableContactEmailRetention()`.
- When enabled, a matching closed conversation moves to Gmail Trash 58 days
  after its first daily check. A new reply removes the closed label and resets
  the timer; apply the label again only after the conversation is closed.
- The script uses a script-wide lock to prevent overlapping cleanup runs. It
  applies the same lock to enable and pause actions, so a successful pause
  waits for an active run to finish before disabling future moves. If the lock
  stays busy for five seconds, the control action fails without changing state.
  It also checks an aged conversation's metadata again immediately before
  moving it to Trash. Gmail does not make that read-and-trash sequence atomic,
  so a reply arriving after the final check can still race with the move. If
  that risk is unacceptable, do not enable automatic cleanup.
- Gmail normally purges Trash after 30 days, but Workspace retention settings
  and legal holds can extend that period. The script itself does not permanently
  delete messages.
- Script Properties hold matching Gmail thread IDs, message timestamps, and two
  control flags for the active state and successful dry run. The script does not
  store or log message bodies, names, email addresses, or header values.
- Google's `gmail.modify` permission applies to the whole mailbox and its scope
  description includes reading, composing, and sending mail. This script only
  reads headers and timestamps and only modifies matching, labeled
  conversations; it does not compose or send mail. Google does not provide a
  narrower Gmail permission for moving messages to Trash. Authorize it only in
  the intended contact mailbox, and do not continue if that scope is not
  acceptable.
- Moving to Trash is recoverable until Gmail permanently purges it. Google
  Workspace retention rules or legal holds can override the normal Trash window.

## Install it

1. Open [Google Apps Script](https://script.google.com/) while signed in to the
   mailbox that receives APS contact messages. Choose **New project**.
2. Replace the starter contents in `Code.gs` with the file in this folder.
   Open **Project Settings**, show the manifest, and replace it with
   `appsscript.json` from this folder.
3. In **Services**, add the **Gmail API** advanced service. If prompted, enable
   the Gmail API for the script's Google Cloud project.
4. In Gmail, create a label named exactly `APS-Contact-Closed`. Remove it from
   any conversations closed before the cleanup is enabled.
5. In Apps Script, choose `setupContactEmailRetention` and select **Run**.
   Review and approve the requested Gmail and trigger permissions. This creates
   one daily trigger but does not move messages.
6. Choose `processClosedContactEmails` and select **Run**. In **Executions**,
   review the counts; the `active` field must be `false`, and `trashed` must be
   `0`. This run records thread IDs and timestamps even though it does not move
   any messages.
7. Only after those counts look right, choose `enableContactEmailRetention` and
   select **Run**. The script refuses to enable cleanup until a dry run
   completes successfully. Run `pauseContactEmailRetention` to stop future
   moves. A successful pause waits for any active run to finish; if the lock
   remains busy, the function fails visibly and you must run it again. Pausing
   requires another dry run before re-enabling.
8. After activation, apply `APS-Contact-Closed` only when a new contact
   conversation is resolved. A new reply removes the label; apply it again only
   after the conversation is closed.

The script moves matching threads to Trash rather than permanently deleting
them. Check **Executions** after setup and periodically afterward. A failed run
reports an aggregate count without logging thread IDs or message content and
fails visibly; the next scheduled run checks the still-labeled conversations
again.

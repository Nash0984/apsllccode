# Gmail contact-email retention setup

This automation is prepared but is **not active** until you install and authorize
it in the mailbox that receives APS contact messages. The connected Gmail access
cannot create an Apps Script project or move messages to Trash. No mailbox
messages or labels have been changed.

## What it does

- You mark a conversation closed by applying the Gmail label
  `APS-Contact-Closed`. Use it only for new conversations closed after the
  automation is enabled; remove it from any older conversations before setup.
- A daily Apps Script checks only labeled threads and verifies that a message
  matches the site's sender, recipient domain, and `New inquiry:` subject
  prefix. It reads message metadata only.
- The first run is a dry run. It records counts and never moves mail. Review the
  execution log, then run `enableContactEmailRetention()` to allow cleanup.
- When enabled, a matching closed conversation moves to Gmail Trash 58 days
  after its first daily check. A new reply removes the closed label and resets
  the timer; apply the label again only after the conversation is closed.
- Gmail normally purges Trash after 30 days, but Workspace retention settings
  and legal holds can extend that period. The script itself does not permanently
  delete messages.
- The script stores only a Gmail thread ID and timestamps in Script Properties.
  It does not store or log message bodies, names, email addresses, or headers.
- Google's `gmail.modify` approval applies to the mailbox, not just the labeled
  threads. The code limits its own actions to matching, labeled conversations;
  Google does not provide a narrower Gmail permission for moving them to Trash.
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
   `0`.
7. Only after those counts look right, choose `enableContactEmailRetention` and
   select **Run**. Run `pauseContactEmailRetention` to stop future moves.
8. After activation, apply `APS-Contact-Closed` only when a new contact
   conversation is resolved. A new reply removes the label; apply it again only
   after the conversation is closed.

The script moves matching threads to Trash rather than permanently deleting
them. Check **Executions** after setup and periodically afterward. A failed
thread is not moved; the run reports a count and fails visibly so it can be
reviewed and retried.

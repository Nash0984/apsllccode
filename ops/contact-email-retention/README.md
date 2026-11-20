# Gmail contact-email retention setup

This automation is prepared but is **not active** until you install and authorize
it in your Google account. Gmail connections used by coding agents can read and
send mail, but they do not have the permissions needed to create filters or move
messages to Trash. No mailbox messages have been changed.

## What it does

- You mark a conversation closed by applying the Gmail label
  `APS-Contact-Closed`.
- A daily Apps Script checks only labeled threads and verifies that a message
  matches the site's exact sender, recipient, and `New inquiry:` subject prefix.
- It moves a verified conversation to Gmail Trash after 58 days from closure
  (and resets the timer if a newer message appears). Gmail normally purges Trash
  after 30 days, so this is designed to complete deletion by day 90.
- The script stores only the Gmail thread ID and closure timestamp in Script
  Properties. It does not store or log message bodies, names, or email headers.
- Moving to Trash is recoverable until Gmail permanently purges it. Google
  Workspace retention rules or legal holds can override the normal Trash window.

## Install it

1. Open [Google Apps Script](https://script.google.com/) while signed in to the
   mailbox that receives contact messages, then create a project.
2. Copy `Code.gs` into the editor and replace the project manifest with
   `appsscript.json` from this folder.
3. In **Services**, add the **Gmail API** advanced service. If prompted, enable
   the Gmail API for the script's Google Cloud project.
4. In Gmail, create a label named exactly `APS-Contact-Closed`.
5. Run `setupContactEmailRetention()` once and review/approve the Google scopes.
   It needs read-only Gmail access, permission to move matching threads to Trash,
   and permission to create a daily trigger.
6. When a contact conversation is closed, apply `APS-Contact-Closed` to that
   thread. Removing the label stops future processing.

The script moves matching threads to Trash rather than permanently deleting
them itself. Google normally removes Trash after 30 days; do not mark a
conversation closed until it is actually resolved.

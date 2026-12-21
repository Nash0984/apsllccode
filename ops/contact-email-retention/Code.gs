/**
 * Contact-email retention for the Applied Policy Systems Gmail inbox.
 *
 * Setup:
 * 1. Create the Gmail label "APS-Contact-Closed".
 * 2. Enable the Gmail advanced service in this Apps Script project.
 * 3. Run setupContactEmailRetention() and approve its requested scopes.
 * 4. Apply the label only when a contact conversation is closed.
 *
 * The script stores only a Gmail thread ID and a closure timestamp in
 * Script Properties. It never stores or logs message bodies or headers.
 */
const RETENTION_CONFIG = Object.freeze({
  closedLabel: "APS-Contact-Closed",
  sender: "contact@appliedpolicysystems.com",
  recipientDomain: "appliedpolicysystems.com",
  subjectPrefix: "New inquiry:",
  trashAfterDays: 58,
  maxThreadsPerRun: 100,
  triggerHour: 2,
});

const RETENTION_PROPERTY_PREFIX = "aps_contact_closed_at_";
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Run once after creating the label and enabling the Gmail advanced service.
 * Creates one daily trigger without duplicating an existing trigger.
 */
function setupContactEmailRetention() {
  const labels = Gmail.Users.Labels.list("me").labels || [];
  if (!labels.some((label) => label.name === RETENTION_CONFIG.closedLabel)) {
    throw new Error(
      `Create the Gmail label "${RETENTION_CONFIG.closedLabel}" before setup.`,
    );
  }

  const triggerExists = ScriptApp.getProjectTriggers().some(
    (trigger) =>
      trigger.getHandlerFunction() === "processClosedContactEmails",
  );
  if (!triggerExists) {
    ScriptApp.newTrigger("processClosedContactEmails")
      .timeBased()
      .everyDays(1)
      .atHour(RETENTION_CONFIG.triggerHour)
      .create();
  }

  processClosedContactEmails();
}

/**
 * Daily cleanup. Only labeled threads that contain the site's exact contact
 * sender, recipient, and subject prefix are eligible to move to Trash.
 */
function processClosedContactEmails() {
  const query = `label:${RETENTION_CONFIG.closedLabel}`;
  const threadIds = listClosedThreadIds(query);
  const properties = PropertiesService.getScriptProperties();
  const now = Date.now();
  let checked = 0;
  let trashed = 0;
  let skipped = 0;
  let failed = 0;

  for (const threadId of threadIds) {
    const propertyKey = `${RETENTION_PROPERTY_PREFIX}${threadId}`;
    try {
      const thread = Gmail.Users.Threads.get("me", threadId, {
        format: "metadata",
        metadataHeaders: ["From", "To", "Subject"],
      });
      if (!isTargetContactThread(thread)) {
        skipped += 1;
        continue;
      }

      const lastMessageAt = getLastMessageTimestamp(thread);
      const savedClosedAt = Number(properties.getProperty(propertyKey) || 0);
      // A first observation starts the clock. New activity resets it so a
      // reopened conversation cannot be removed on the old close date.
      const closedAt = Math.max(savedClosedAt || now, lastMessageAt);
      properties.setProperty(propertyKey, String(closedAt));
      checked += 1;

      if (now - closedAt >= RETENTION_CONFIG.trashAfterDays * DAY_MS) {
        Gmail.Users.Threads.trash("me", threadId);
        properties.deleteProperty(propertyKey);
        trashed += 1;
      }
    } catch {
      // Keep failures retryable; never log thread IDs or message data.
      failed += 1;
    }
  }

  console.log(
    JSON.stringify({
      event: "contact_email_retention_run",
      checked,
      trashed,
      skipped,
      failed,
    }),
  );
}

function listClosedThreadIds(query) {
  const ids = [];
  let pageToken;

  while (ids.length < RETENTION_CONFIG.maxThreadsPerRun) {
    const page = Gmail.Users.Threads.list("me", {
      q: query,
      maxResults: Math.min(100, RETENTION_CONFIG.maxThreadsPerRun - ids.length),
      pageToken,
    });
    for (const thread of page.threads || []) {
      if (thread.id) ids.push(thread.id);
    }
    if (!page.nextPageToken || ids.length >= RETENTION_CONFIG.maxThreadsPerRun) {
      break;
    }
    pageToken = page.nextPageToken;
  }

  return ids;
}

function isTargetContactThread(thread) {
  return (thread.messages || []).some((message) => {
    const from = getHeader(message, "From");
    const to = getHeader(message, "To");
    const subject = getHeader(message, "Subject");
    return (
      extractEmail(from) === RETENTION_CONFIG.sender &&
      extractEmails(to).some((email) =>
        email.endsWith(`@${RETENTION_CONFIG.recipientDomain}`),
      ) &&
      subject.startsWith(RETENTION_CONFIG.subjectPrefix)
    );
  });
}

function getHeader(message, name) {
  const header = (message.payload?.headers || []).find(
    (item) => item.name?.toLowerCase() === name.toLowerCase(),
  );
  return header?.value || "";
}

function extractEmail(value) {
  return extractEmails(value)[0] || "";
}

function extractEmails(value) {
  return (
    value.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []
  ).map((email) => email.toLowerCase());
}

function getLastMessageTimestamp(thread) {
  return Math.max(
    0,
    ...(thread.messages || []).map((message) => Number(message.internalDate) || 0),
  );
}

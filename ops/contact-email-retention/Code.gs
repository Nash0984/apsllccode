/**
 * Contact-email retention for the Applied Policy Systems Gmail inbox.
 *
 * Setup:
 * 1. Create the Gmail label "APS-Contact-Closed".
 * 2. Enable the Gmail advanced service in this Apps Script project.
 * 3. Run setupContactEmailRetention() and approve its requested scopes.
 * 4. Run processClosedContactEmails() once and review its dry-run counts.
 * 5. Run enableContactEmailRetention() only after reviewing the results.
 * 6. Apply the label only when a contact conversation is closed.
 *
 * Script Properties hold Gmail thread IDs, message timestamps, and two control
 * flags. The script reads message metadata but never stores or logs message
 * bodies, header values, names, or email addresses.
 */
const RETENTION_CONFIG = Object.freeze({
  closedLabel: "APS-Contact-Closed",
  sender: "contact@appliedpolicysystems.com",
  recipientDomain: "appliedpolicysystems.com",
  subjectPrefix: "New inquiry:",
  trashAfterDays: 58,
  triggerHour: 2,
  lockTimeoutMs: 5000,
});

const RETENTION_PROPERTY_PREFIX = "aps_contact_closed_at_";
const RETENTION_ACTIVE_PROPERTY = "aps_contact_retention_enabled";
const RETENTION_DRY_RUN_PROPERTY = "aps_contact_retention_dry_run_completed";
const DAY_MS = 24 * 60 * 60 * 1000;

/**
 * Run once after creating the label and enabling the Gmail advanced service.
 * Creates one daily trigger without duplicating an existing trigger.
 */
function setupContactEmailRetention() {
  getClosedLabel_();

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

  const properties = PropertiesService.getScriptProperties();
  if (properties.getProperty(RETENTION_ACTIVE_PROPERTY) === null) {
    properties.setProperty(RETENTION_ACTIVE_PROPERTY, "false");
  }
  if (properties.getProperty(RETENTION_DRY_RUN_PROPERTY) === null) {
    properties.setProperty(RETENTION_DRY_RUN_PROPERTY, "false");
  }
  console.log(JSON.stringify({
    event: "contact_email_retention_setup",
    active: properties.getProperty(RETENTION_ACTIVE_PROPERTY) === "true",
  }));
}

/** Enable moving eligible threads to Trash after a reviewed dry run. */
function enableContactEmailRetention() {
  withRetentionLock_(() => {
    const properties = PropertiesService.getScriptProperties();
    if (properties.getProperty(RETENTION_DRY_RUN_PROPERTY) !== "true") {
      throw new Error("Run a successful dry run and review its counts before enabling cleanup.");
    }
    const triggerExists = ScriptApp.getProjectTriggers().some(
      (trigger) => trigger.getHandlerFunction() === "processClosedContactEmails",
    );
    if (!triggerExists) {
      throw new Error("Run setupContactEmailRetention() before enabling cleanup.");
    }
    getClosedLabel_();
    properties.setProperty(RETENTION_ACTIVE_PROPERTY, "true");
    console.log(JSON.stringify({ event: "contact_email_retention_enabled" }));
  });
}

/** Finish any active run, then stop future moves without removing the daily trigger. */
function pauseContactEmailRetention() {
  withRetentionLock_(() => {
    const properties = PropertiesService.getScriptProperties();
    properties.setProperty(RETENTION_ACTIVE_PROPERTY, "false");
    properties.setProperty(RETENTION_DRY_RUN_PROPERTY, "false");
    console.log(JSON.stringify({ event: "contact_email_retention_paused" }));
  });
}

function withRetentionLock_(operation) {
  const lock = LockService.getScriptLock();
  if (!lock.tryLock(RETENTION_CONFIG.lockTimeoutMs)) {
    console.log(JSON.stringify({ event: "contact_email_retention_lock_busy" }));
    throw new Error("Another retention operation is active. Try again after it finishes.");
  }

  try {
    return operation();
  } finally {
    lock.releaseLock();
  }
}

/**
 * Daily cleanup. Only labeled threads that contain the site's exact contact
 * sender, recipient, and subject prefix are eligible to move to Trash.
 */
function processClosedContactEmails() {
  return withRetentionLock_(processClosedContactEmailsWithLock_);
}

function processClosedContactEmailsWithLock_() {
  const label = getClosedLabel_();
  const threadIds = listClosedThreadIds_(label.name);
  const labeledThreadIds = new Set(threadIds);
  const properties = PropertiesService.getScriptProperties();
  const active = properties.getProperty(RETENTION_ACTIVE_PROPERTY) === "true";
  if (!active) properties.setProperty(RETENTION_DRY_RUN_PROPERTY, "false");
  const now = Date.now();
  const stats = { checked: 0, trashed: 0, wouldTrash: 0, reopened: 0, wouldReopen: 0, skipped: 0, failed: 0 };

  for (const threadId of threadIds) {
    const propertyKey = `${RETENTION_PROPERTY_PREFIX}${threadId}`;
    try {
      const thread = Gmail.Users.Threads.get("me", threadId, {
        format: "metadata",
        metadataHeaders: ["From", "To", "Subject"],
      });
      if (!isTargetContactThread_(thread)) {
        properties.deleteProperty(propertyKey);
        stats.skipped += 1;
        continue;
      }

      const lastMessageAt = getLastMessageTimestamp_(thread);
      const state = readClosureState_(properties.getProperty(propertyKey));
      // A reply reopens the conversation. Remove the label so it must be
      // applied again after the conversation is actually closed.
      if (state && lastMessageAt > state.lastMessageAt) {
        if (active) {
          Gmail.Users.Threads.modify("me", threadId, { removeLabelIds: [label.id] });
          properties.deleteProperty(propertyKey);
          stats.reopened += 1;
        } else {
          stats.wouldReopen += 1;
        }
        continue;
      }

      const closedAt = state ? state.closedAt : now;
      properties.setProperty(propertyKey, JSON.stringify({
        closedAt,
        lastMessageAt: Math.max(state ? state.lastMessageAt : 0, lastMessageAt),
      }));
      stats.checked += 1;

      if (now - closedAt >= RETENTION_CONFIG.trashAfterDays * DAY_MS) {
        if (active) {
          // Recheck immediately before trashing so a reply noticed during the
          // run removes the closed label instead of moving the conversation.
          // Gmail does not make this read-and-trash sequence atomic.
          const latestThread = Gmail.Users.Threads.get("me", threadId, {
            format: "metadata",
            metadataHeaders: ["From", "To", "Subject"],
          });
          if (!isTargetContactThread_(latestThread)) {
            properties.deleteProperty(propertyKey);
            stats.skipped += 1;
            continue;
          }
          if (!hasClosedLabel_(latestThread, label.id)) {
            properties.deleteProperty(propertyKey);
            stats.skipped += 1;
            continue;
          }
          if (getLastMessageTimestamp_(latestThread) > lastMessageAt) {
            Gmail.Users.Threads.modify("me", threadId, { removeLabelIds: [label.id] });
            properties.deleteProperty(propertyKey);
            stats.reopened += 1;
            continue;
          }
          Gmail.Users.Threads.trash("me", threadId);
          properties.deleteProperty(propertyKey);
          stats.trashed += 1;
        } else {
          stats.wouldTrash += 1;
        }
      }
    } catch {
      // Keep failures retryable; never log thread IDs or message data.
      stats.failed += 1;
    }
  }

  // Remove abandoned timestamps after a label is removed. This also ensures
  // that a later, deliberate relabel starts a new closure timer.
  Object.keys(properties.getProperties()).forEach((key) => {
    if (key.startsWith(RETENTION_PROPERTY_PREFIX)) {
      const threadId = key.slice(RETENTION_PROPERTY_PREFIX.length);
      if (!labeledThreadIds.has(threadId)) properties.deleteProperty(key);
    }
  });

  console.log(JSON.stringify({ event: "contact_email_retention_run", active, scanned: threadIds.length, ...stats }));
  if (stats.failed > 0) {
    throw new Error("One or more labeled conversations could not be processed. Review the aggregate count and run the cleanup again.");
  }
  if (!active) properties.setProperty(RETENTION_DRY_RUN_PROPERTY, "true");
  return stats;
}

function listClosedThreadIds_(labelName) {
  const ids = new Set();
  let pageToken;

  do {
    const page = Gmail.Users.Threads.list("me", {
      q: `label:${labelName}`,
      maxResults: 100,
      pageToken,
    });
    for (const thread of page.threads || []) {
      if (thread.id) ids.add(thread.id);
    }
    pageToken = page.nextPageToken;
  } while (pageToken);

  return [...ids];
}

function getClosedLabel_() {
  const labels = Gmail.Users.Labels.list("me").labels || [];
  const label = labels.find((item) => item.name === RETENTION_CONFIG.closedLabel);
  if (!label) throw new Error(`Create the Gmail label "${RETENTION_CONFIG.closedLabel}" before setup.`);
  return label;
}

function readClosureState_(raw) {
  if (!raw) return null;
  try {
    const state = JSON.parse(raw);
    if (Number.isFinite(state.closedAt) && state.closedAt > 0
      && Number.isFinite(state.lastMessageAt) && state.lastMessageAt >= 0) {
      return state;
    }
  } catch {
    // A malformed state starts a fresh, conservative timer.
  }
  return null;
}

function isTargetContactThread_(thread) {
  return (thread.messages || []).some((message) => {
    const from = getHeader_(message, "From");
    const to = getHeader_(message, "To");
    const subject = getHeader_(message, "Subject");
    return (
      extractEmail_(from) === RETENTION_CONFIG.sender &&
      extractEmails_(to).some((email) =>
        email.endsWith(`@${RETENTION_CONFIG.recipientDomain}`),
      ) &&
      subject.startsWith(RETENTION_CONFIG.subjectPrefix)
    );
  });
}

function hasClosedLabel_(thread, labelId) {
  return (thread.messages || []).some((message) =>
    (message.labelIds || []).includes(labelId),
  );
}

function getHeader_(message, name) {
  const header = (message.payload?.headers || []).find(
    (item) => item.name?.toLowerCase() === name.toLowerCase(),
  );
  return header?.value || "";
}

function extractEmail_(value) {
  return extractEmails_(value)[0] || "";
}

function extractEmails_(value) {
  return (
    value.match(/[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}/gi) || []
  ).map((email) => email.toLowerCase());
}

function getLastMessageTimestamp_(thread) {
  return Math.max(
    0,
    ...(thread.messages || []).map((message) => Number(message.internalDate) || 0),
  );
}

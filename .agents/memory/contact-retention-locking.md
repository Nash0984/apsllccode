---
name: Contact retention locking
description: Why cleanup and its control functions must share one Apps Script lock.
---

Serialize scheduled cleanup, enable and pause operations through the same
`LockService.getScriptLock()` lock. A successful pause must wait for any active
cleanup operation to finish before it reports that future moves are disabled.
Control actions must fail visibly without changing state if they cannot acquire
the lock.

**Why:** A pause that changes properties without the cleanup lock can return
while an in-flight run still moves an eligible conversation to Trash. Apps
Script locks protect only code sections that acquire the same lock, and they do
not make Gmail's final metadata-check and Trash operation atomic.

**How to apply:** Any function that reads or changes shared retention state
must use the cleanup lock and release it in `finally`. Keep the remaining
reply-versus-Trash race disclosed because the lock cannot coordinate with
external Gmail activity.

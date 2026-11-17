/**
 * Development preview link repair.
 * @file Refresh the local VS Code preview manifest and replace outdated checkout asset symlinks.
 */

import { syncDevExtension, logReloadReminder } from "../../tooling/preview/sync.js";
import { withTerminalProgress } from "../../tooling/shared/terminal-progress.js";
import { formatMessage } from "../../tooling/shared/terminal-output.js";

try {
  /** Preview result indicating whether repaired links or registrations require a reload. */
  const { reloadRequired } = await withTerminalProgress("Resynchronizing VS Code preview", () =>
    syncDevExtension({ repairLinks: true }),
  );

  console.log(formatMessage("VS Code preview synchronized.", "success"));

  if (reloadRequired) logReloadReminder();
} catch (error) {
  console.error(formatMessage(error.message, "error"));
  process.exitCode = 1;
}

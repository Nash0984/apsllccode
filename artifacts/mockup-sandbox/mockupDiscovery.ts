import { readdir } from "node:fs/promises";
import path from "node:path";

/**
 * Discover previewable TSX mockups using the same rules as the previous glob:
 * recurse below the mockups directory, but exclude every underscore-prefixed
 * path segment.
 */
export async function discoverMockupFiles(
  root: string,
  mockupsDir = "src/components/mockups",
): Promise<string[]> {
  const startDir = path.join(root, mockupsDir);
  const files: string[] = [];

  async function visit(directory: string): Promise<void> {
    let entries;
    try {
      entries = await readdir(directory, { withFileTypes: true });
    } catch (error) {
      if (
        error instanceof Error &&
        "code" in error &&
        error.code === "ENOENT"
      ) {
        return;
      }
      throw error;
    }

    for (const entry of entries) {
      if (entry.name.startsWith("_")) continue;

      const absolutePath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        await visit(absolutePath);
      } else if (entry.isFile() && entry.name.endsWith(".tsx")) {
        files.push(
          path.relative(root, absolutePath).split(path.sep).join("/"),
        );
      }
    }
  }

  await visit(startDir);
  return files.sort();
}

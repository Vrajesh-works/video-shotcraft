// Directory links: Windows uses a junction (no admin rights or developer mode needed); other platforms use a plain symlink.
import { existsSync, lstatSync, readFileSync, statSync, symlinkSync, unlinkSync } from "node:fs";
import { dirname, join } from "node:path";

export const linkDir = (target, linkPath) =>
  symlinkSync(target, linkPath, process.platform === "win32" ? "junction" : undefined);

// With core.symlinks=false git checks a symlink out as a plain file holding the target path: turn it back into a directory link
export const restoreGitSymlink = (linkPath) => {
  if (!lstatSync(linkPath).isFile()) return false;
  const target = readFileSync(linkPath, "utf8").trim();
  const abs = join(dirname(linkPath), target);
  if (!target || /[\r\n]/.test(target) || !existsSync(abs) || !statSync(abs).isDirectory()) return false;
  unlinkSync(linkPath);
  linkDir(target, linkPath);
  return true;
};

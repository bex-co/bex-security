import { createRequire } from "node:module";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { nativeTarget } from "./platform.mjs";
const root = dirname(fileURLToPath(import.meta.url));
const output = join(root, "dist", nativeTarget);
const binaryPath = join(
  output,
  process.platform === "win32" ? "windows.node" : "unix.node"
);
function loadBinding() {
  return createRequire(import.meta.url)(binaryPath);
}
export {
  binaryPath,
  loadBinding,
  output,
  root
};

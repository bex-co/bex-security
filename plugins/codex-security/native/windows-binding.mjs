import { createRequire } from "node:module";
import { binaryPath } from "./binding.mjs";
import { windowsFlags } from "./windows-flags.mjs";
function loadWindowsBinding() {
  return createRequire(import.meta.url)(binaryPath);
}
export {
  loadWindowsBinding,
  windowsFlags
};

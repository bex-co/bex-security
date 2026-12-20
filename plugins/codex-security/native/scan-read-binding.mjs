import { createRequire } from "node:module";
import { binaryPath } from "./binding.mjs";
function loadScanReadBinding() {
  return createRequire(import.meta.url)(binaryPath);
}
export {
  loadScanReadBinding
};

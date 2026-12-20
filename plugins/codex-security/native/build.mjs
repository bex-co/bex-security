import { execFileSync } from "node:child_process";
import { copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { homedir } from "node:os";
import { join, resolve } from "node:path";
import { binaryPath, output, root } from "./binding.mjs";
import { checkPrivatePaths } from "./check.mjs";
import { libc, nativeTarget } from "./platform.mjs";
let windowsTarget;
if (process.platform === "win32") {
  const architecture = process.arch === "arm64" ? "aarch64" : process.arch === "x64" ? "x86_64" : void 0;
  if (architecture === void 0)
    throw new Error("Windows native builds support x64 and arm64.");
  windowsTarget = `${architecture}-pc-windows-msvc`;
}
const cargoHome = resolve(
  root,
  process.env["CARGO_HOME"] ?? join(homedir(), ".cargo")
);
const sysroot = execFileSync("rustc", ["--print", "sysroot"], {
  cwd: root,
  encoding: "utf8"
}).trim();
const inheritedFlags = process.env["CARGO_ENCODED_RUSTFLAGS"]?.split("") ?? process.env["RUSTFLAGS"]?.split(/\s+/u).filter(Boolean) ?? [];
const flags = [
  ...inheritedFlags,
  ...windowsTarget === void 0 ? [] : ["-C", "target-feature=+crt-static"],
  ...libc === "musl" ? ["-C", "target-feature=-crt-static"] : [],
  `--remap-path-prefix=${root}=codex-security-native`,
  `--remap-path-prefix=${cargoHome}=cargo`,
  `--remap-path-prefix=${sysroot}=rust-toolchain`
];
const target = resolve(root, process.env["CARGO_TARGET_DIR"] ?? "target");
const args = ["build", "--release", "--locked"];
if (windowsTarget !== void 0)
  args.push(
    "--target",
    windowsTarget,
    "--lib",
    "--example",
    "windows-wide-launcher"
  );
execFileSync("cargo", args, {
  cwd: root,
  stdio: "inherit",
  env: {
    ...process.env,
    CARGO_ENCODED_RUSTFLAGS: flags.join(""),
    ...process.platform === "darwin" ? { MACOSX_DEPLOYMENT_TARGET: "11.0" } : {}
  }
});
const library = join(
  target,
  ...windowsTarget === void 0 ? [] : [windowsTarget],
  "release",
  windowsTarget === void 0 ? `libcodex_security_native.${process.platform === "darwin" ? "dylib" : "so"}` : "codex_security_native.dll"
);
checkPrivatePaths(readFileSync(library), [root, cargoHome, sysroot, target]);
mkdirSync(output, { recursive: true });
copyFileSync(library, binaryPath);
if (windowsTarget !== void 0)
  copyFileSync(
    join(
      target,
      windowsTarget,
      "release",
      "examples",
      "windows-wide-launcher.exe"
    ),
    join(output, "windows-wide-launcher.exe")
  );
console.log(`Built ${nativeTarget} Node-API 8 primitives.`);

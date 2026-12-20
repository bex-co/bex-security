import { spawn } from "node:child_process";
const shim = `
process.once('message', ({ binary, executable, args, cwd, environment }) => {
const wide = value => Buffer.from(value, 'base64');
const disconnect = () => { if (process.connected) process.disconnect(); };
try {
  const result = require(binary).runWindowsProcess(wide(executable), args.map(wide), cwd === undefined ? undefined : wide(cwd), environment.map(({name,value}) => ({name:wide(name),value:wide(value)})));
  process.exitCode = result.status;
  if (result.error) process.send({ spawnError: { errno: result.error, message: result.message } }, disconnect);
  else disconnect();
} catch (error) {
  process.exitCode = 1;
  process.send({ spawnError: { message: error.message } }, disconnect);
}
});
`;
function spawnWindowsProcess(binary, executable, args, options, environment = {}) {
  const wide = (value) => Buffer.from(value, "utf16le").toString("base64");
  const inherited = options.env ?? process.env;
  const env = /* @__PURE__ */ Object.create(null);
  for (const name in inherited) env[name] = inherited[name];
  const coverage = process.env["NODE_V8_COVERAGE"];
  if (coverage && (!options.env || !Object.hasOwn(options.env, "NODE_V8_COVERAGE")))
    env["NODE_V8_COVERAGE"] = coverage;
  const targetEnvironment = {};
  for (const key of [
    "NODE_OPTIONS",
    "NODE_DEBUG",
    "NODE_DEBUG_NATIVE",
    "NODE_EXTRA_CA_CERTS",
    "NODE_V8_COVERAGE"
  ]) {
    const names = Object.keys(env).filter((name2) => name2.toUpperCase() === key).sort();
    const name = names[0];
    if (name !== void 0 && env[name] !== void 0)
      targetEnvironment[name] = env[name];
    for (const name2 of names) delete env[name2];
  }
  env["NODE_V8_COVERAGE"] = void 0;
  Object.assign(targetEnvironment, environment);
  const payload = {
    binary,
    executable: wide(executable),
    args: args.map(wide),
    environment: Object.entries(targetEnvironment).map(([name, value]) => ({
      name: wide(name),
      value: wide(value)
    })),
    ...typeof options.cwd === "string" ? { cwd: wide(options.cwd) } : {}
  };
  const child = spawn(process.execPath, ["--input-type=commonjs", "-e", shim], {
    ...options,
    env,
    cwd: void 0,
    stdio: [...options.stdio, "ipc"]
  });
  const cancelled = () => child.killed || options.signal?.aborted === true;
  child.once("spawn", () => {
    if (cancelled()) return;
    child.send(payload, (error) => {
      if (error && !cancelled()) child.emit("error", error);
    });
  });
  child.on("message", (message) => {
    const report = message;
    if (report.spawnError)
      child.emit(
        "error",
        Object.assign(new Error(report.spawnError.message), {
          code: "WINDOWS_PROCESS_ERROR",
          errno: report.spawnError.errno
        })
      );
  });
  return child;
}
export {
  spawnWindowsProcess
};

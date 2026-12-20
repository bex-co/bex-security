const libc = process.platform !== "linux" ? void 0 : process.report.getReport().header.glibcVersionRuntime === void 0 ? "musl" : "gnu";
const nativeTarget = `${process.platform}-${process.arch}${libc === void 0 ? "" : `-${libc}`}`;
export {
  libc,
  nativeTarget
};

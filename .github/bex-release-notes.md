<!-- release-version: 0.14.1-bex.1 -->

# Bex Security 0.14.1-bex.1

This release updates Bex Security to the Codex Security 0.14.1 baseline while
preserving the Bex-branded multi-agent CLI and TypeScript SDK. The
`codex-security` and `cs` commands remain available as compatibility aliases.

Highlights:

- Add native Antigravity (`agy`) ACP agent support, including Gemini Neon
  models and thinking-level negotiation (`low`, `medium`, `high`, `xhigh`).
- Adopt the upstream 0.14.1 Python-free Node.js and SQLite workbench runtime,
  including updated dependency validation, HTML/SARIF/ServiceNow exports,
  multi-pass patching, and macOS volume-identity tracking.
- Update `@bex-co/muse-code-acp` to `0.11.0`, report opaque provider-qualified
  model labels, and keep host-managed review inventory generation on the
  bundled Node.js helper.
- Continue supporting Codex, Claude Code (including Z.AI and Kimi providers),
  Kimi Code, Muse Code, Qwen Code, MiMo Code, and Antigravity over ACP.

Upstream base: `@openai/codex-security@0.14.1`
(`d76490a81d68573e55c55fc5feedf20b9859fe94`).

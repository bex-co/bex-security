# Security policy

Bex Security is a local tool for reviewing repositories you trust and have
permission to assess. This policy explains which security issues are in scope
and how to report them.

## Report a vulnerability

Report vulnerabilities in Bex-specific CLI, SDK, ACP, packaging, or release
behavior through this repository's private
[GitHub security advisory form](https://github.com/bex-co/bex-security/security/advisories/new).
Report vulnerabilities that reproduce in the unmodified upstream Codex
Security project through
[OpenAI's Bugcrowd program](https://bugcrowd.com/engagements/openai).
The **Codex** section defines the scope, supported configurations, and reward
eligibility. That policy takes precedence over this summary. Keep vulnerability
details out of public issues and pull requests.

## What qualifies

A report must demonstrate a software flaw that lets a less-privileged attacker
bypass an enforced security restriction in a current, supported release and
configuration. Examples include filesystem and network restrictions, required
approvals, and administrator-enforced controls.

Prompt injection or a model misusing access it already has does not qualify
by itself, even if it leaks data or performs an unwanted action. Model-behavior
reports may qualify under the separate
[Safety Bug Bounty](https://bugcrowd.com/engagements/openai-safety).

Missed findings, false positives, incorrect scan results, and performance issues
are ordinary bugs unless they demonstrate a security restriction bypass. Report
ordinary bugs through [GitHub issues](https://github.com/openai/codex-security/issues)
with a synthetic example that can be shared publicly.

## Bex package scope

- The published `@bex-co/bex-security` package and its `bex-security` and
  compatibility `codex-security` CLIs.
- The TypeScript SDK, including target selection, authentication,
  configuration, execution, and result validation.
- The Codex Security plugin, interpreter, and Codex runtime bundled with an
  official release.
- Scan output, including manifests, findings, coverage, reports, SARIF, and
  scan history.
- Official package, build, and release integrity.

## Scan permissions

Codex Security runs under your local account. Scan only repositories you trust
and have permission to assess.

On Windows, the CLI and SDK trust the local machine and its storage. Files and
folders created through Node inherit their parent's permissions, including login
credentials, staged plugin code, reports, and publication checkpoints. Treat that
access as trusted: anyone with read access may be able to read stored tokens and
findings, and anyone with write access may be able to replace plugin code or
modify saved results.

Deep Scan workers use read-only execution to prevent concurrent workspace writes.
Read-only execution does not isolate workers from each other or the host. They
must stay within the parent session's permissions, which may allow network
access and the use of inherited MCP servers. To report a bypass involving an
inherited tool, show which enforced restriction on the tool or operation failed.

## What to report

Include the product version, operating system, active configuration, attacker's
starting permissions, control that fails, and steps that reproduce the security
impact. Remove credentials and unrelated private data from examples and logs.

For vulnerabilities found in a repository you scan, follow that project's
security policy.

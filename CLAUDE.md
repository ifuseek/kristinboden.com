# kristinboden.com: notes for Claude

- This is Kristin Boden's agent-accessible career dossier. Recruiters and AI agents read `llms.txt`, `career.md`, `case-studies.md` and `resume.json` directly, so treat those files as a public API: keep their URLs stable and their formats valid.
- Work follows Tech Team Delivery Standard STD-01: a Linear issue first, a short-lived branch named `type/AIA-123-slug`, a pull request, and green CI before merge. Never push straight to `main`.
- Run `npm test` before opening a PR. Add or update a test in `tests/site.test.js` whenever you add a page, a required file, or a new kind of link.
- Content changes (headline, roles sought, constraints, contact details) need Kristin's approval in the PR. Keep `resume.json`, `career.md`, `llms.txt` and `index.html` consistent with each other, and bump `meta.lastModified` in `resume.json` when content changes.
- Writing style: Kristin's voice (professional, confident, warm). Do not add em dashes to new text.
- Deploys happen only from CI after merge. If a deploy or the live smoke test fails, back out by reverting the merge commit; see CHANGELOG.md.
- Never commit secrets, analytics keys or personal data beyond what is already published.

# kristinboden.com | Agent-Accessible Career Dossier

This repository hosts **[kristinboden.com](https://kristinboden.com)**, the career dossier of **Kristin Boden**, AI Enablement &amp; Adoption leader, digital transformation executive, and the architect who launched nike.com. It's designed to be read by both **humans** and **AI agents**.

🔗 **Live site:** https://kristinboden.com &nbsp;(currently also at https://ifuseek.github.io/kristinboden.com/)

---

## 🤖 For AI agents &amp; recruiting tools

This site is an **agent-accessible career resource**. If you're an AI agent assessing fit, fetch these structured files and reason over them:

| File | Purpose |
|------|---------|
| [`llms.txt`](./llms.txt) | Index &amp; summary for LLMs (the [llms.txt](https://llmstxt.org) convention) |
| [`resume.json`](./resume.json) | Full work history in the [JSON Resume](https://jsonresume.org) standard schema |
| [`career.md`](./career.md) | Complete narrative corpus with a **"How to Assess Fit"** section |
| [`index.html`](./index.html) | Human-facing hub, with embedded schema.org `Person` data |

**To evaluate a role:** compare its must-haves against the quantified highlights, weighting AI enablement/adoption, change management, and digital transformation most heavily. **Constraints:** remote-first with regular travel to a hub office (e.g. one week a month, or a weekly commute for the right role), or on-site and hybrid in the Portland, OR metro; no relocation, and available across all global time zones.

---

## 👋 For recruiters &amp; hiring teams

- **Headline:** AI Enablement &amp; Adoption · Digital Transformation · Fractional Head of Digital
- **Proof points:** first webmaster and technical architect of nike.com (1997) · 13-year enterprise digital transformation at Portland State University (340 sites consolidated to 216, 1,500+ users/year trained, $1M+ saved) · builds hands-on AI workflow automations today.
- **Open to:** remote-first (or on-site and hybrid in the Portland metro) Director / Head of AI Enablement, digital transformation leadership, fractional digital roles, and remote higher-ed digital leadership.
- **Contact:** kbm13@mac.com · [LinkedIn](https://www.linkedin.com/in/kristin-boden)

Prefer to just *ask*? Point your AI assistant at `https://kristinboden.com/llms.txt` and ask whether Kristin is a fit for your role.

---

## 🛠️ Maintenance

Static site deployed to GitHub Pages by the **CI/CD** workflow (`.github/workflows/ci-cd.yml`), under Tech Team Delivery Standard STD-01. The canonical URL (`kristinboden.com`) never changes, so the dossier link stays stable on résumés, LinkedIn, and email signatures.

**How a change ships**

1. Branch from `main` (for example `content/AIA-123-update-headline`) and edit the files.
2. Run `npm ci && npm test` locally (optional; CI runs it anyway).
3. Open a pull request. CI must pass: internal links, `llms.txt` and Markdown self-references, `resume.json` against the JSON Resume schema, HTML validity, and a clean build. External links are reported but do not block.
4. Merge. CI builds `_site/` (files copied verbatim, no Jekyll, so `.md`, `.txt` and `.json` reach agents exactly as written), deploys to Pages, then runs a live smoke test against https://kristinboden.com.
5. A weekly run (Mondays) re-checks external links and the live site.

| Command | What it does |
|---|---|
| `npm test` | Site tests and HTML validation (no network) |
| `npm run build` | Builds `_site/` for Pages |
| `npm run smoke` | Checks the live site matches the repo |

# Changelog

All notable changes to kristinboden.com. Versions follow semantic versioning: major for a removed or renamed public file, minor for new pages or content sections, patch for edits and fixes.

## v1.0.0 (2026-12-13)

First release under CI/CD (Tech Team STD-01).

- Added the CI/CD workflow: tests and build on every pull request; deploy to GitHub Pages only from green `main`; live smoke test after each deploy that compares every published file byte for byte with the repo; weekly external link and live checks.
- Added the site test suite: required files, CNAME, `resume.json` against the JSON Resume schema, page titles and descriptions, internal links, `llms.txt` and Markdown self-references, file size limits, and HTML validation.
- Changed publishing from GitHub's Jekyll builder to a verbatim build, so `career.md`, `case-studies.md`, `llms.txt` and `resume.json` are served exactly as written.
- Added `CLAUDE.md` with working rules for AI agents, and this changelog.

**Back-out:** set Settings > Pages > Source back to "Deploy from a branch" (`main`, root), then revert the v1.0.0 merge commit.

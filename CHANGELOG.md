# Changelog

All notable changes to kristinboden.com. Versions follow semantic versioning: major for a removed or renamed public file, minor for new pages or content sections, patch for edits and fixes.

## v1.1.0 (2026-12-28)

- Added `career-story.html`, the full first-person career story (Lewis & Clark, NWREL, Nike, Portland State, AI today), with a linkable section for each chapter. Linked from `index.html`, `llms.txt` and `career.md` (AIA-348).
- Corrected `origins.html`: the timeline now shows Lewis & Clark for 1991 to 1994 and the NWREL gopher from 1994, and the header says "one of the first" educational gophers, matching the page text.

## v1.0.3 (2026-12-28)

- Added openness to a weekly commute for the right role to the location and constraint wording. Remote-first and no relocation are unchanged (AIA-346).
- Portland State: replaced "375+" properties with the documented figure, 340 sites consolidated to 216, matching the published case study.
- Nike: removed "sole" and credited the core team of twelve for the e-commerce launch; corrected the e-commerce dates, with the first sale in February 1999.
- CSPO: labelled as earned and now expired in the certification lists, and removed from the skills and fit lists.
- Bumped `resume.json` `meta.lastModified` and the "Last updated" date in `career.md`.

## v1.0.2 (2026-12-17)

- Added on-site and hybrid availability in the Portland, OR metro to the location and constraint wording in `index.html` (header, agent notes, schema.org description, call to action), `llms.txt`, `career.md` and `README.md`, matching LinkedIn's Open to Work settings. Remote-first with hub travel and no relocation are unchanged (AIA-333).
- Bumped `resume.json` `meta.lastModified` and the "Last updated" date in `career.md`.

## v1.0.1 (2026-12-16)

- Removed the `https://tboden.com` link from the (TB)oden / digital entry in `resume.json`: the domain has no website yet, and the weekly link check flagged it as dead. Add the consulting site's URL back when it launches (AIA-332).
- Bumped `resume.json` `meta.version` to 2026.12 and `meta.lastModified`, and the "Last updated" date in `career.md`, to reflect the December content updates.

## v1.0.0 (2026-12-13)

First release under CI/CD (Tech Team STD-01).

- Added the CI/CD workflow: tests and build on every pull request; deploy to GitHub Pages only from green `main`; live smoke test after each deploy that compares every published file byte for byte with the repo; weekly external link and live checks.
- Added the site test suite: required files, CNAME, `resume.json` against the JSON Resume schema, page titles and descriptions, internal links, `llms.txt` and Markdown self-references, file size limits, and HTML validation.
- Changed publishing from GitHub's Jekyll builder to a verbatim build, so `career.md`, `case-studies.md`, `llms.txt` and `resume.json` are served exactly as written.
- Added `CLAUDE.md` with working rules for AI agents, and this changelog.

**Back-out:** set Settings > Pages > Source back to "Deploy from a branch" (`main`, root), then revert the v1.0.0 merge commit.

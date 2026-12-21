# Contributing to ARA 2699 — 26xx Family Catalog

Thanks for helping the 99-agent catalog stay accurate.

## Ground rules
- **Local-first:** single `index.html`, no account/tracking/network for browsing catalog. No analytics/remote fonts/third-party scripts.
- **i18n parity:** EN, PT-BR, ES for every label/description; three READMEs together; guide trilingual.
- **Catalog integrity:** exactly ara2600–ara2698 (99 agents), no duplicates/gaps, role/theme/link correct per agent. Climates closers: 2695 Mountaineer, 2696 Meteorologist, 2697 Earth Cartographer, 2698 Seasons Chronicler.
- **Accessibility:** search/filter keyboard usable, labels/contrast intact.

## Development
Clone, open `index.html`. Small commits. Run `node tests/run.mjs`; all pass, extend tests when catalog data changes. Verify EN/PT/ES and a sample of agent links.

## PRs / Issues
What/why, test output, one topic. Issues: agent number, expected role/theme/link, language, browser.

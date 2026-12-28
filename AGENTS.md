# AGENTS.md — Saphira

## Product and clinical context
Saphira is a Persian-first RTL pediatric medication dose and liquid-volume calculator/PWA. It is a calculation aid, not an EHR, diagnostic system, prescription system or substitute for clinical judgement.

## Read before changing code
1. `docs/ARCHITECTURE.md`
2. `docs/CLINICAL_SAFETY.md`
3. `docs/CLINICAL_DATA_PROVENANCE.md`
4. `docs/DATA_DICTIONARY.md`
5. `docs/RESEARCH_NOTES.md`
6. `docs/REFERENCES.md`
7. `QA_CHECKLIST.md`

## Non-negotiable clinical rules
- Never invent, extrapolate, normalize or silently correct a dose, age band, indication, route, concentration or maximum.
- Do not modify clinical data or formulas during UI/architecture refactors.
- Distinguish mg/kg/day, mg/kg/dose, single-dose maximum and daily maximum.
- Preserve product-specific concentration and combination-component rules.
- Missing/invalid parameters must fail closed; never guess a volume.
- Passing code tests are not clinical validation. Clinical review is separate.
- Clinical-data changes require exact source, edition/date, population, indication, route, units, frequency, duration, maxima, reviewer and golden tests.

## Architecture
- Keep the static, dependency-light app. No framework, bundler, telemetry, analytics, backend or new runtime dependency without explicit approval.
- `index.html` is markup only; `assets/css/app.css` is styling; `assets/js/data/*.mjs` are data-only category modules aggregated by `assets/js/data/drug-data.mjs`.
- `assets/js/app.js` is the composition root; shared state is created there and injected into features.
- `assets/js/core/formatters.mjs` contains display-only helpers.
- `assets/js/features/drug-search.mjs` filters the native select; blank query must restore every drug.
- `assets/js/features/weight-mode.mjs` and `age-mode.mjs` own selection workflows.
- `assets/js/calculators/weight-calculator.mjs` and `age-calculator.mjs` own the existing calculation handlers.
- Search must never auto-select. If the selected option is filtered out, clear selection and dependent state.
- Use DOM APIs and textContent; never inject untrusted data through innerHTML.
- Preserve Persian copy, RTL, Vazirmatn, themes, visible focus, keyboard operation and offline shell.
- Update Service Worker precache whenever an asset changes.
- Do not split drug data into lazy chunks without offline strategy and data-integrity tests.

## Required checks
```bash
python scripts/validate.py
node --input-type=module --check < assets/js/data/drug-data.mjs
node --input-type=module --check < assets/js/data/antibiotic.mjs
node --input-type=module --check < assets/js/data/antipyretic.mjs
node --input-type=module --check < assets/js/data/respiratory.mjs
node --input-type=module --check < assets/js/data/gastro.mjs
node --input-type=module --check < assets/js/data/antifungal.mjs
node --input-type=module --check < assets/js/data/antihistamine.mjs
node --input-type=module --check < assets/js/data/injectable.mjs
node --input-type=module --check < assets/js/data/age-based.mjs
node --input-type=module --check < assets/js/app.js
node --input-type=module --check < assets/js/core/formatters.mjs
node --input-type=module --check < assets/js/features/drug-search.mjs
node --input-type=module --check < assets/js/features/weight-mode.mjs
node --input-type=module --check < assets/js/features/age-mode.mjs
node --input-type=module --check < assets/js/calculators/weight-calculator.mjs
node --input-type=module --check < assets/js/calculators/age-calculator.mjs
node tests/drug-data.test.mjs
node tests/drug-search.test.mjs
node scripts/audit-provenance.mjs
node --check sw.js
```

## Change management
- Use a focused branch and PR; inspect current branch and diff before editing.
- Keep changes incremental; do not rewrite dose formulas without approved clinical review.
- For calculation changes, add golden tests for normal, boundary, maximum and invalid cases.
- For UI changes, test mobile/desktop, keyboard, focus, screen reader, RTL, themes and offline.
- State exactly which checks were automated and which were not run.

# AGENTS.md — Saphira

## Product and clinical context

Saphira is a Persian-first, right-to-left pediatric medication dose and liquid-volume calculator. It is a static web application/PWA intended as a clinician-facing calculation aid. It is not an EHR, prescribing system, diagnostic system, or a substitute for an independent clinical decision.

## Read before changing code

1. `docs/ARCHITECTURE.md`
2. `docs/CLINICAL_SAFETY.md`
3. `docs/DATA_DICTIONARY.md`
4. `docs/RESEARCH_NOTES.md`
5. `QA_CHECKLIST.md`

## Non-negotiable clinical rules

- Never invent, extrapolate, normalize, or silently "correct" a drug dose, age band, indication, route, concentration, maximum single dose, or maximum daily dose.
- Do not modify medication data or calculation formulas unless the task explicitly asks for that clinical change.
- Any proposed clinical-data change must identify the exact drug, indication, population, dosage basis, route, concentration assumptions, maximums, source title/URL, publication or label date, and review date.
- Distinguish mg/kg/day from mg/kg/dose and distinguish a single-dose maximum from a daily maximum.
- Preserve product-specific concentration and combination-component rules. For combination products, make the active ingredient used as the dose basis explicit.
- A missing or invalid dose parameter must fail closed: do not show a guessed dose or volume.
- Never convert a contraindication, missing age band, or unsupported population into a numeric dose.
- A passing code test does not establish clinical validity. Keep clinical review and software verification separate.
- Do not claim Saphira is certified, validated as a medical device, or regulator-approved.

## Architecture and code conventions

- Keep the application static and dependency-light. Do not add a framework, bundler, telemetry, analytics, backend, or new third-party runtime dependency without explicit approval.
- Keep HTML in `index.html`, CSS in `assets/css/app.css`, application behavior in `assets/js/app.js`, and medication records in `assets/js/drug-data.js`.
- Drug data must remain data-only. Do not place DOM access or calculation logic in `drug-data.js`.
- Load `drug-data.js` before `app.js`; preserve this order.
- Keep Persian UI copy, RTL layout, Vazirmatn typography, and consistent Persian digits. Keep standard scientific units legible and unambiguous.
- Prefer small named functions and explicit guards. Avoid clever abstractions and broad rewrites of clinical logic.
- Use DOM APIs and `textContent` for dynamic output. Do not concatenate medication/user-controlled strings into `innerHTML`.
- Do not send patient inputs or calculation data to third-party services. No tracking or analytics.
- Preserve the offline shell: update `sw.js` whenever an app asset is added, renamed, or removed.
- Do not add decorative gradients, excessive cards, generic marketing copy, fake metrics, or animations without a task-related reason.

## Required checks

Run before opening or updating a PR:

```bash
python scripts/validate.py
node --check assets/js/drug-data.js
node --check assets/js/app.js
node --check sw.js
node tests/drug-data.test.js
```

- Add tests for every changed calculation path. Test boundary ages, dose caps, invalid input, concentration conversion, and each dosing mode affected.
- For UI changes, manually verify mobile and desktop, keyboard navigation, focus visibility, light/dark themes, RTL, and offline behavior.
- If a test cannot be run in the available environment, state that limitation; do not imply it passed.

## Change management

- Prefer a focused branch and pull request; never force-push or overwrite unrelated user work.
- Inspect the current branch and diff before editing.
- Keep changes incremental and explain the clinical/software risk addressed.
- Do not merge while required checks are failing or while a clinical-data change lacks human clinical review.
- Update the architecture, data dictionary, safety notes, and QA checklist when behavior or structure changes.

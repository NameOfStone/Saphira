#!/usr/bin/env python3
"""Static integrity checks for the Saphira web application."""

from html.parser import HTMLParser
from pathlib import Path
import subprocess
import sys

ROOT = Path(__file__).resolve().parents[1]


class MarkupAudit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.weight_chips = 0
        self.weight_datalist = False
        self.inline_scripts = 0
        self.script_sources = []
        self.stylesheets = []
        self.validation_alert = False
        self.inline_styles = 0

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "button" and "weight-chip" in attrs.get("class", "").split():
            self.weight_chips += 1
        if tag == "datalist":
            self.weight_datalist = True
        if tag == "script":
            src = attrs.get("src")
            if src:
                self.script_sources.append(src.removeprefix("./"))
            else:
                self.inline_scripts += 1
        if tag == "link" and attrs.get("rel") == "stylesheet":
            self.stylesheets.append(attrs.get("href", "").removeprefix("./"))
        if tag == "style":
            self.inline_styles += 1
        if attrs.get("id") == "validationMessage" and attrs.get("role") == "alert":
            self.validation_alert = True


def fail(message):
    print("FAIL: " + message)
    sys.exit(1)


html_path = ROOT / "index.html"
html = html_path.read_text(encoding="utf-8")
audit = MarkupAudit()
audit.feed(html)

duplicates = sorted({item for item in audit.ids if audit.ids.count(item) > 1})
if duplicates:
    fail("Duplicate HTML ids: " + ", ".join(duplicates))
if audit.weight_datalist:
    fail("Weight input must not use a browser datalist.")
if audit.weight_chips != 9:
    fail("Expected 9 quick weight controls; found " + str(audit.weight_chips))
if audit.inline_scripts or audit.inline_styles:
    fail("Application JavaScript and CSS must be external files.")
if audit.script_sources != ["assets/js/app.js"]:
    fail("Script files are missing or loaded in the wrong order: " + repr(audit.script_sources))
if 'type="module"' not in html:
    fail("Application entry point must load as an ES module.")
for module_path in ["assets/js/core/formatters.mjs", "assets/js/features/drug-search.mjs", "assets/js/features/weight-mode.mjs", "assets/js/features/age-mode.mjs", "assets/js/calculators/weight-calculator.mjs", "assets/js/calculators/age-calculator.mjs", "assets/js/data/drug-data.mjs", "assets/js/data/age-based.mjs", "assets/js/data/antibiotic.mjs", "assets/js/data/antipyretic.mjs", "assets/js/data/respiratory.mjs", "assets/js/data/gastro.mjs", "assets/js/data/antifungal.mjs", "assets/js/data/antihistamine.mjs", "assets/js/data/injectable.mjs"]:
    if not (ROOT / module_path).is_file():
        fail("Required JavaScript module is missing: " + module_path)
if 'id="drugSearch"' not in html or 'id="ageDrugSearch"' not in html:
    fail("Search fields for both drug lists are required.")
if 'id="drugSelect"' not in html or 'id="ageDrugSelect"' not in html:
    fail("Native drug selects must remain available.")
if "assets/css/app.css" not in audit.stylesheets:
    fail("Dedicated application stylesheet is not linked.")
if not audit.validation_alert:
    fail("Inline validation region with role=alert is missing.")
if "maximum-scale=1" in html or "user-scalable=no" in html:
    fail("Viewport must allow user zoom for accessibility.")
if "goatcounter" in html.lower() or "dailyvisits" in html.lower():
    fail("Analytics/counting references must be removed.")

required_files = [
    "assets/css/app.css",
    "assets/js/data/drug-data.mjs",
    "assets/js/data/age-based.mjs",
    "assets/js/data/antibiotic.mjs",
    "assets/js/data/antipyretic.mjs",
    "assets/js/data/respiratory.mjs",
    "assets/js/data/gastro.mjs",
    "assets/js/data/antifungal.mjs",
    "assets/js/data/antihistamine.mjs",
    "assets/js/data/injectable.mjs",
    "assets/js/app.js",
    "sw.js",
    "tests/drug-data.test.mjs",
    "tests/drug-search.test.mjs",
    "scripts/audit-provenance.mjs",
]
for relative in required_files:
    if not (ROOT / relative).is_file():
        fail("Required project file is missing: " + relative)

app_js = (ROOT / "assets/js/app.js").read_text(encoding="utf-8")
drug_data = (ROOT / "assets/js/data/drug-data.mjs").read_text(encoding="utf-8")
sw = (ROOT / "sw.js").read_text(encoding="utf-8")

if "initDailyVisits" in app_js or "goatcounter" in app_js.lower():
    fail("Analytics code remains in the application.")
if "daily-visits-count" in (ROOT / "assets/css/app.css").read_text(encoding="utf-8") or ".daily-visits" in (ROOT / "assets/css/app.css").read_text(encoding="utf-8"):
    fail("Obsolete visit-counter styling remains.")
if "target.innerHTML" in app_js:
    fail("Dose result rendering must not use target.innerHTML.")
for relative in ["assets/js/features/weight-mode.mjs", "assets/js/features/age-mode.mjs",
                 "assets/js/calculators/weight-calculator.mjs", "assets/js/calculators/age-calculator.mjs"]:
    module_source = (ROOT / relative).read_text(encoding="utf-8")
    if "DOM.doseInfo.innerHTML" in module_source or "target.innerHTML" in module_source:
        fail(relative + " must not inject result or clinical text through innerHTML.")
if "state.state." in (ROOT / "assets/js/features/weight-mode.mjs").read_text(encoding="utf-8"):
    fail("Invalid nested state reference in weight mode.")
data_files = list((ROOT / "assets/js/data").glob("*.mjs"))
for data_file in data_files:
    source = data_file.read_text(encoding="utf-8")
    if "document." in source or "addEventListener" in source:
        fail(str(data_file.relative_to(ROOT)) + " must remain data-only.")
if "request.mode === 'navigate'" not in sw or "fetch(request)" not in sw:
    fail("Service worker navigation strategy is not network-first.")
for asset in ["./assets/css/app.css", "./assets/js/app.js", "./assets/js/core/formatters.mjs", "./assets/js/features/drug-search.mjs", "./assets/js/features/weight-mode.mjs", "./assets/js/features/age-mode.mjs", "./assets/js/calculators/weight-calculator.mjs", "./assets/js/calculators/age-calculator.mjs", "./assets/js/data/drug-data.mjs", "./assets/js/data/age-based.mjs", "./assets/js/data/antibiotic.mjs", "./assets/js/data/antipyretic.mjs", "./assets/js/data/respiratory.mjs", "./assets/js/data/gastro.mjs", "./assets/js/data/antifungal.mjs", "./assets/js/data/antihistamine.mjs", "./assets/js/data/injectable.mjs"]:
    if asset not in sw:
        fail("Service worker app shell does not precache " + asset)
if not (".css" in sw and ".js" in sw and ".mjs" in sw):
    fail("Service worker must cache CSS and JavaScript assets.")

for relative in ["assets/js/app.js", "assets/js/core/formatters.mjs", "assets/js/features/drug-search.mjs", "assets/js/features/weight-mode.mjs", "assets/js/features/age-mode.mjs", "assets/js/calculators/weight-calculator.mjs", "assets/js/calculators/age-calculator.mjs", "assets/js/data/drug-data.mjs", "assets/js/data/age-based.mjs", "assets/js/data/antibiotic.mjs", "assets/js/data/antipyretic.mjs", "assets/js/data/respiratory.mjs", "assets/js/data/gastro.mjs", "assets/js/data/antifungal.mjs", "assets/js/data/antihistamine.mjs", "assets/js/data/injectable.mjs", "sw.js"]:
    source_path = ROOT / relative
    if relative.endswith((".js", ".mjs")) :
        check = subprocess.run(["node", "--input-type=module", "--check"], input=source_path.read_text(encoding="utf-8"), capture_output=True, text=True)
    else:
        check = subprocess.run(["node", "--check", str(source_path)], capture_output=True, text=True)
    if check.returncode:
        fail(relative + " JavaScript syntax check failed:\n" + check.stderr)

data_test = subprocess.run(
    ["node", str(ROOT / "tests/drug-data.test.mjs")],
    cwd=ROOT,
    capture_output=True,
    text=True,
)
if data_test.returncode:
    fail("Medication data structural tests failed:\n" + data_test.stdout + data_test.stderr)

provenance_audit = subprocess.run(
    ["node", "scripts/audit-provenance.mjs"], cwd=ROOT, capture_output=True, text=True,
)
if provenance_audit.returncode:
    fail("Clinical data provenance audit failed:\\n" + provenance_audit.stdout + provenance_audit.stderr)

search_test = subprocess.run(
    ["node", "tests/drug-search.test.mjs"],
    cwd=ROOT,
    capture_output=True,
    text=True,
)
if search_test.returncode:
    fail("Medication search tests failed:\n" + search_test.stdout + search_test.stderr)

print("PASS: HTML structure, asset order, no analytics, safe result rendering, offline asset shell, JavaScript syntax and medication-data structure.")
print(data_test.stdout.strip())
print(search_test.stdout.strip())
print(provenance_audit.stdout.strip())

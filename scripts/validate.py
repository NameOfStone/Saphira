#!/usr/bin/env python3
"""Static integrity checks for the Saphira single-page application."""

from html.parser import HTMLParser
from pathlib import Path
import re
import subprocess
import tempfile
import sys


ROOT = Path(__file__).resolve().parents[1]
HTML_PATH = ROOT / "index.html"
SW_PATH = ROOT / "sw.js"


class MarkupAudit(HTMLParser):
    def __init__(self):
        super().__init__()
        self.ids = []
        self.weight_chips = 0
        self.weight_datalist = False
        self.live_results = set()

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if "id" in attrs:
            self.ids.append(attrs["id"])
        if tag == "button" and "weight-chip" in attrs.get("class", "").split():
            self.weight_chips += 1
        if tag == "datalist" and attrs.get("id") == "weightOptions":
            self.weight_datalist = True
        if attrs.get("id") in {"resultWeight", "resultAge"} and attrs.get("aria-live") == "polite":
            self.live_results.add(attrs["id"])


def fail(message):
    print(f"FAIL: {message}")
    sys.exit(1)


html = HTML_PATH.read_text(encoding="utf-8")
audit = MarkupAudit()
audit.feed(html)

duplicates = sorted({item for item in audit.ids if audit.ids.count(item) > 1})
if duplicates:
    fail("Duplicate HTML ids: " + ", ".join(duplicates))
if audit.weight_datalist:
    fail("The weight input must not use the browser datalist dropdown.")
if audit.weight_chips < 1:
    fail("Quick weight controls are missing.")
if audit.live_results != {"resultWeight", "resultAge"}:
    fail("Both calculation result areas must announce updates politely.")
if 'name="goatcounter-endpoint"' not in html:
    fail("The daily analytics endpoint configuration is missing.")
if "caches.keys().then(names =>" in html:
    fail("The page must not purge every browser cache on each load.")
if "navigator.serviceWorker.getRegistrations()" in html:
    fail("The page must not unregister all service workers.")

inline_scripts = re.findall(r"<script(?:\s[^>]*)?>(.*?)</script>", html, flags=re.DOTALL | re.IGNORECASE)
if not inline_scripts:
    fail("No inline application script found.")
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as temp:
    temp.write("\n".join(inline_scripts))
    js_path = temp.name

check = subprocess.run(["node", "--check", js_path], capture_output=True, text=True)
Path(js_path).unlink(missing_ok=True)
if check.returncode:
    fail("Inline JavaScript syntax check failed:\n" + check.stderr)

sw = SW_PATH.read_text(encoding="utf-8")
with tempfile.NamedTemporaryFile("w", suffix=".js", encoding="utf-8", delete=False) as temp:
    temp.write(sw)
    sw_js_path = temp.name

sw_check = subprocess.run(["node", "--check", sw_js_path], capture_output=True, text=True)
Path(sw_js_path).unlink(missing_ok=True)
if sw_check.returncode:
    fail("Service worker JavaScript syntax check failed:\\n" + sw_check.stderr)
if "request.mode === 'navigate'" not in sw or "fetch(request)" not in sw:
    fail("Service worker navigation strategy is not network-first.")
if "saphira-shell-" not in sw:
    fail("Service worker cache versioning/cleanup is missing.")

print("PASS: unique IDs, weight controls, live result regions, analytics config, cache safety, JavaScript syntax and service-worker checks.")

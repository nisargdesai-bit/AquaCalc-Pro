# AquaCalc Pro — AQUAPURE SOLUTIONS
Version 4.1.1 · Prototype · Public GitHub Repository

A dependency-free, mobile-first static Progressive Web App for preliminary water treatment engineering calculations. No login, server, analytics, API keys or database required. English inputs/results; Indian number and rupee formatting.

## Start
Extract this ZIP into a folder. For a simple preview, open `index.html` in a modern browser. The calculations work directly from the file; browser file-URL restrictions may limit clipboard, saved history and installation. For full PWA behavior, serve the extracted folder over localhost or HTTPS. For example, from the folder run:
 
    python -m http.server 8000

Open http://localhost:8000 in Chrome or Edge. The service worker caches the app after the first successful visit. Wait for caching to complete before going offline. Install using the app's Install button when offered by the browser, or the browser's install/add-to-home-screen option. On iOS, open in Safari and use Share → Add to Home Screen; availability varies by browser/OS.

## Cloudflare Pages / GitHub
GitHub Repository: https://github.com/nisargdesai-bit/AquaCalc-Pro.This is a static site. No build step required. For Cloudflare Pages Direct Upload, upload the ZIP (its root contains index.html) or the extracted folder. For a GitHub-backed project, commit the contents of the extracted folder at the repository root; connect that repository to Cloudflare Pages. Select no framework, leave build command empty, and use the repository root as the output directory (or place the static files in a separate public folder and use that as output). Verify index.html, manifest.webmanifest, sw.js and icons are served over HTTPS. GitHub Pages can also serve the directory as static files; relative paths are used throughout. Hosting steps and free plan limits can change. Source code is publicly available on GitHub. Live deployment status is separate.

## Calculators (44)
- RO (3): RO recovery and reject TDS; target feed/reject flow; membrane count and flux.
- Branded membranes (2): preliminary 1–3-stage single-pass RO layout and pressure-vessel quantity with stage-wise feed/permeate/concentrate, input limit screening; 23 models spanning Toray, Hydranautics, DuPont FilmTec, LG Water Solutions and Veolia, with verified catalogue GPD, surface area, test conditions and source links; design-flux estimates for installed flow and target quantity. 4040 and 8040 options for each brand.
- Vessels/media (7): 23-model Pentair nominal FRP vessel shortlist and automatic four-layer media volume/mass/purchase calculation; diameter and straight internal height; existing vessel hydraulic loading and EBCT; layer media volume/mass; backwash water; usable media/resin volume by vessel geometry.
- Chemical dosing (2): product and active-ingredient consumption/pump rate; actual delivered dose.
- Resin (6): sodium softener resin estimate; throughput and salt; generic DM/MB resin sizing by ionic equivalents; separate SAC and SBA sizing; mixed-bed volume split; salt quantity and purity.
- Pipe hydraulics (3): full-bore velocity, required internal diameter and flow at a selected velocity.
- Pump & head (3): total dynamic head, hydraulic/shaft/electrical power and mechanical HP, Darcy friction and fitting losses.
- ETP (3): BOD/COD/TSS load and removal, clarifier area and weir loading, measured sludge and cake mass.
- STP (3): activated sludge F/M, SVI, MBBR fill and protected surface loading.
- UF (2): net cyclic production and module count; observed TMP and permeability.
- WSP/WTP (2): hydraulic plant intake and daily production, disinfection contact-time arithmetic (not compliance).
- Utilities (8): tank working volume/HRT, RO operating cost, and 6 conversions (flow, daily capacity, pressure, length, volume, mass).

Each calculation shows its own assumptions and formula. Example values are intentionally illustrative, not supplier recommendations. The app does not select a chemical, establish safe dosing, determine optimal flux/recovery, provide a regeneration SOP, size pressure-rated mechanical equipment, or certify any design. Use actual internal dimensions and vendor-confirmed design criteria. Inputs with mm, LPH, m³/h or m³ support switchable units; calculations retain canonical values. Vessel geometry results show diameter × height together in inches and mm. The standard FRP calculator provides a preliminary catalogue shortlist only, never a certified vessel selection; pipe pressure-loss estimates are available but pump catalogue selection, NPSH and surge analysis are not.

## Implementation
- index.html / style.css / app.js: responsive UI, search, routing, results, copy and local saved history.
- calculators.js: pure calculation and validation engine.
- vessel-data.js: 23 Pentair Structural nominal-size records with published gross capacities, selected configurations and source datasheets.
- membrane-data.js: 23 sourced model records; rated test flow and estimated design flux are kept separate. Veolia references are manufacturer-branded datasheets mirrored by a distributor; model availability and latest revisions must be confirmed.
- icons/aps-logo.webp: original company artwork displayed in the interface without modifying the source.
- manifest.webmanifest / sw.js / icons: installable/cached PWA shell.
- _headers: Cloudflare Pages static headers.
- tests/formulas.test.cjs: no-dependency Node tests.
- tests/browser.test.cjs: optional Playwright end-to-end smoke test.
- About: source links for core engineering definitions.

## Verification
Run `node tests/formulas.test.cjs` and `node tests/pwa.test.cjs` from the extracted folder. All 44 example calculations, representative independent expected numeric outputs, every catalog model and invalid-input cases are tested (882 checks). JavaScript syntax was checked. The end-to-end test is supplied but was not completed in the build environment because Chromium could not launch. Verify mobile layout, history, clipboard, installation and offline reload before publishing; no field-validated engineering certification is implied. For browser smoke tests, install Playwright and its Chromium browser, then run `node tests/browser.test.cjs` (optionally set CHROMIUM_PATH to a working Chromium executable). The test starts a local Python server. It also expects a free port 8765.

## Privacy
Saved results use browser localStorage (up to 80 items). Clearing browser site data deletes them. No cloud sync. A previous V1/V2/V3 history may remain available when using exactly the same browser origin. Saved result inputs are in canonical units. External reference and company links open only when clicked and need connectivity. Version the service worker cache name when changing files. Existing open tabs may need a reload to use the new version.

## Reference basis
DuPont FilmTec RO/NF technical manual (flow, recovery, rejection, flux); EPA granular activated carbon webinar (loading/EBCT) and optimization handbook (chemical feed mass balance); Purolite C100 sodium cycle resin guide (capacity must be appropriate to operating conditions); DuPont IntegraTec UF process manual (flux). Direct links in the app's About screen. Vessel, pipe and volume geometry, unit conversions and mass/equivalent balances use dimensional arithmetic.

## V3 safety and reference notes
- FRP reference: Pentair Structural FRP residential specification 41422, and Structural Composite specification 40846. Each catalogue candidate links to its source. The data are nominal dimensions, published total volume, and overall height with base for the specified variant; not actual internal ID, usable height or usable media volume. A candidate can pass the approximate screen and still be unsuitable; require supplier drawings, pressure and backwash verification before purchase.
- Multilayer media uses user-confirmed actual inside diameter and straight height. Illustrative depths and bulk densities are not a recommended combination. Set unused layers to zero, and ensure approved media / backwash expansion. All purchase masses include the chosen extra allowance.
- RO staging uses integer full pressure vessels, chosen taper ratio and uniform average flux (single pass, no recycle). The achieved integer stage ratio can differ. The two flow-limit checks use user inputs only; they do not establish validity. Stage and element recovery, pressure, scaling, pressure drops, water hammer and actual performance require OEM projection. Reference: DuPont FilmTec RO/NF technical manual, system design (sections 3.5, 3.7, 3.11), https://www.dupont.com/content/dam/water/amer/us/en/water/public/documents/en/RO-NF-FilmTec-Manual-45-D01504-en.pdf
- V3 test run: 762 arithmetic/validation checks passed. Browser test attempted, but installed Playwright Chromium executable unavailable. Mobile rendering, offline cache and installation require user testing before public deployment. V2 is unchanged.

## V4.1.1 changes and use
- 12 dedicated categories with shared tools linked into relevant plant sections without duplicating calculation IDs.
- Open any calculation, enter confirmed inputs, then Calculate. The WhatsApp share button opens a pre-filled message; nothing is sent automatically. Requires internet and WhatsApp availability; review the data and recipient before sending.
- Print / Save PDF builds an AQUAPURE-branded report with the current calculator, inputs, outputs, formula, assumptions, relevant source references, date and contact details. Choose Save as PDF in the browser/OS print dialog if supported. This is local browser printing, not a PDF download service. Report values use canonical units. No client data or results are uploaded by this app; the WhatsApp link transfers the text to WhatsApp only when explicitly clicked.
- Pump, ETP/STP, UF and WSP formulas are educational/preliminary estimates. No sizing approval, dosing advice, effluent compliance prediction, disinfection compliance assessment, microbiological safety claim, pump model recommendation or guarantee of process performance. Confirm all real operating parameters and supplier data with qualified engineers.
- V4 check: 882 formula/validation checks passed and files parse successfully. Browser smoke test could not launch because Chromium is not installed in this environment. The updated mobile hero layout removes the duplicate hero logo and gives the heading more width. The new print output, mobile navigation, WhatsApp open and offline caching need live-device verification. Previous V3 unchanged, no publication.


## V4.1.1 maintenance patch
- Corrected the service-worker cache identifier to `aquacalc-pro-v4.1.1` so browsers detect a changed service worker and install the updated app shell rather than continuing to use the previous cache generation.
- Added `tests/pwa.test.cjs` to verify the cache identifier and that all precache assets exist.
- No engineering formulas or catalogue records were changed in this maintenance patch.

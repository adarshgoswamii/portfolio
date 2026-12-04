# Engineering status

Release review on 4 December 2026. The original ten draft PRs contain the current implementations. The production branches are older than the review branches.

| Release candidate | Verified work | PR and tested revision |
| --- | --- | --- |
| Portfolio | Responsive HTML and CSS, real local screenshots, source links, and a static deployment policy | [Portfolio PR](https://github.com/adarshgoswamii/portfolio/pull/1). The revision containing this record. |
| Inbox Cleaner | Synthetic messages, category filters, selection, read state, confirmation, restore, reset, and local storage | [Static demo PR](https://github.com/adarshgoswamii/gmail-cleaner/pull/1) · `9410739` |
| Gmail connector | Flask OAuth with PKCE, read-only metadata by default, and optional reversible batch changes. Confirmations list the exact subjects and are restricted to the displayed mailbox. Verified using a fake Google provider. | [Stacked connector PR](https://github.com/adarshgoswamii/gmail-cleaner/pull/2) · `6d4fcbe` |
| PlayWise | Java track library, playlists, favorites, FIFO queue, and simulated playback. State lives in the server process. | [PlayWise PR](https://github.com/adarshgoswamii/playwise/pull/1) · `c65a42a` |
| API Monitor | Scheduled and manual checks, now with persistent pause/resume and migration of older SQLite histories. Live transport remains unverified. | [API Monitor PR](https://github.com/adarshgoswamii/api-monitor/pull/1) · `ba453e9` |
| FlowEngine | DAG authoring, cycle diagnostics, and browser simulation of stage execution. Distributed workers and execution remain planned. | [FlowEngine PR](https://github.com/adarshgoswamii/flowengine/pull/1) · `26682c0` |
| TradeOS | Simulated roles, supplier setup, one order per approved request, local activity history, and keyboard feedback. Authentication and server persistence remain planned. | [TradeOS PR](https://github.com/adarshgoswamii/tradeos/pull/1) · `b8b9ae2` |
| ContextIQ | Local document ingestion, BM25 search, and inspectable source passages. Search appears first on mobile. | [ContextIQ PR](https://github.com/adarshgoswamii/contextiq/pull/1) · `da29599` |
| GeoSenseDoc demo | Independent English/Spanish OCR demonstrator with term locations and recoverable malformed OCR errors. The original academic artifacts are pending import. | [OCR demo PR](https://github.com/adarshgoswamii/geosensedoc/pull/1) · `afb92d5` |
| GitHub profile | Confirmed professional context and links to source and PRs | [Profile PR](https://github.com/adarshgoswamii/adarshgoswamii/pull/1) · `f9bbdab` |

## Automated verification

Used Node.js 24.22.3, Python 3.12.14, Java 21.0.13, Chromium 156, and Playwright 1.62.1. The browser suites passed against local servers, with the committed Vercel response headers applied locally for the two static release candidates. At 1280 and 390 pixels, inspected desktop and mobile captures and used axe-core 4.14.1 with WCAG A/AA tags. The inspected states showed no horizontal page overflow or axe violations. This scan covers the inspected states.

Start the servers as documented in each repository, then run `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` in each application directory. Set the application-specific URL variable for a different port. The review used ports 3200–3208, a fresh in-memory monitor database, and an intercepted consent flow for the connector.

| Application | Unit or integration command | Result in addition to its browser suite |
| --- | --- | --- |
| Portfolio | Static assets, navigation, and responsive browser test | Passed |
| Inbox Cleaner | `node --test inbox.test.mjs` | 10 passed |
| Gmail connector | In `live/`, `uv sync --locked` and `uv run --locked python -m unittest discover -s tests -v` | 7 passed |
| PlayWise | `./dev.sh test` | 4 Java test groups passed |
| API Monitor | `node --test tests/*.test.mjs` | 13 passed |
| FlowEngine | `node --test tests/graph.test.mjs` | 4 passed |
| TradeOS | `node --test tests/procurement.test.mjs` | 5 passed |
| ContextIQ | `node --test tests/retrieval.test.mjs` | 4 passed. Six fixture questions retrieved the expected first source. |
| GeoSenseDoc demo | In `demo/`, `./fetch_models.sh`, `uv sync --locked`, and `uv run --locked python -m unittest discover -s tests -v` | 4 passed. Real OCR matched eight expected lines and six place names across two synthetic images. |

Both Python installs respected their lockfiles. Use `UV_CACHE_DIR="$PWD/.uv-cache"` when a writable local uv cache is needed. Use `PYTHONPATH=. PORT=3208 uv run --locked python tests/mock_server.py` in `live/` for the connector browser test with `GMAIL_MOCK_URL=http://127.0.0.1:3208/`. The profile is Markdown and its repository and review links were checked through GitHub.

## Measured evidence

The complete portfolio HTML, CSS, favicon, and three project images total **263,786 bytes uncompressed**, measured with `wc -c index.html styles.css images/*.png`. HTML and CSS account for 12,074 of those bytes. These are local asset sizes. The monitor screenshot shows deterministic fixtures. The retrieval and OCR counts describe their small regression datasets.

## Deployment and ownership

- **Inbox Cleaner:** GitHub reports a successful Vercel build on the updated sample PR and on the existing production branch. The [sample preview build](https://vercel.com/poolbuy/gmail-cleaner/5gChcAs2jZ7ynmkXoVBASZPGWuPg) is available through the existing project. The Cloud proxy denied signed-out requests to the preview hostname and the supplied production URL. This verifies build integration only.
- **Portfolio:** The review branch and current `main` expose no Vercel check through GitHub. The intended `adarsh-portfolio-poolbuy.vercel.app` origin returned a proxy denial. Use the existing portfolio project and confirm its Git connection before release. The portfolio does not present unverified project URLs as live demonstrations.
- **Backend deployments:** PlayWise and API Monitor are loopback applications. A public service needs a suitable runtime and isolation. The Gmail connector requires an authorized OAuth client and test account. GeoSenseDoc requires Tesseract and pinned model files. FlowEngine, TradeOS, and ContextIQ can be served as static prototypes. This review added no hosting resources and incurred no additional cost.
- **Security and licensing:** A pattern scan of reachable Git history found no apparent credentials. The single finding was a synthetic invalid-URL fixture. PyPI release metadata returned no active advisories for the 24 locked package versions checked. The six existing MIT project licenses remain applicable, and the OCR demo documents upstream model terms separately from the academic project. The credential and dependency checks are scoped evidence.
- **Resume:** The supplied internship start is July 2026. A publishable resume and an independently confirmed internship end date are pending. Role-specific copy and verified claims are in [Resume evidence](resume-evidence.md).

# Engineering status

Release record for 4 December 2026. The owner confirmed the three GitHub Pages demonstrations and connected the existing portfolio Vercel project. The optional Gmail connector remains on its separate draft PR.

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
| GitHub profile | Published profile with current internship dates and public source links | [Merged profile PR](https://github.com/adarshgoswamii/adarshgoswamii/pull/1) · `7078505` |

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

The complete portfolio HTML, CSS, favicon, and three project images total **265,715 bytes uncompressed**, measured with `wc -c index.html styles.css images/*.png`. HTML and CSS account for 14,003 of those bytes. These are local asset sizes. The monitor screenshot shows deterministic fixtures. The retrieval and OCR counts describe their small regression datasets.

## GitHub release results

| Merged PR | Main merge commit |
| --- | --- |
| [PlayWise](https://github.com/adarshgoswamii/playwise/pull/1) | `58e9443` |
| [API Monitor](https://github.com/adarshgoswamii/api-monitor/pull/1) | `1583492` |
| [FlowEngine](https://github.com/adarshgoswamii/flowengine/pull/1) | `6077d1c` |
| [TradeOS](https://github.com/adarshgoswamii/tradeos/pull/1) | `6bad2bf` |
| [ContextIQ](https://github.com/adarshgoswamii/contextiq/pull/1) | `ae6a411` |
| [GeoSenseDoc](https://github.com/adarshgoswamii/geosensedoc/pull/1) | `836ecbc` |
| [GitHub profile](https://github.com/adarshgoswamii/adarshgoswamii/pull/1) | `6a153d6` |

GitHub showed no required review rules on these main branches. The release used GitHub's standard merge methods with the expected tested head SHA. The branch and review links remain available for audit.

## Deployment and ownership

- **Inbox Cleaner:** The [static release PR](https://github.com/adarshgoswamii/gmail-cleaner/pull/1) passed the unit suite, browser workflow, and [Vercel preview build](https://vercel.com/poolbuy/gmail-cleaner/5gChcAs2jZ7ynmkXoVBASZPGWuPg). The production site uses synthetic data and requires no account. Signed-out smoke check: [gmail-cleaner-eight.vercel.app](https://gmail-cleaner-eight.vercel.app/).
- **Portfolio:** The owner connected `adarshgoswamii/portfolio` to the existing `adarsh-portfolio` Vercel project. The release adds the three independently built Pages demo links and keeps their source links. The browser test verifies each demo and source URL in the page. Signed-out smoke check at the existing public origin: [adarsh-portfolio-poolbuy.vercel.app](https://adarsh-portfolio-poolbuy.vercel.app/).
- **GitHub Pages:** GitHub reports successful `gh-pages` builds for [ContextIQ](https://adarshgoswamii.github.io/contextiq/), [FlowEngine](https://adarshgoswamii.github.io/flowengine/), and [TradeOS](https://adarshgoswamii.github.io/tradeos/). The owner confirmed all three sites load publicly. Their exact static distributions previously passed browser tests under their project subpaths.
- **Public verification:** The release shell's proxy returned HTTP 403 during CONNECT to the Vercel and GitHub Pages sites. GitHub deployment and build checks are recorded separately from browser accessibility.
- **Backend releases:** PlayWise and API Monitor require a suitable isolated runtime for public deployment. GeoSenseDoc additionally needs Tesseract and verified model files. The OAuth connector stays in its draft PR. No additional paid resources were created.
- **Security and licensing:** The reachable-history scan found one synthetic invalid-URL fixture and no apparent credentials. PyPI returned no active advisories for the 24 locked package versions checked. Existing MIT licenses remain in place. The GeoSenseDoc demo documents the upstream OCR model terms and its separation from the academic project.
- **Resume:** The internship is shown as July 2026 – Present. Role-specific copy and evidence for all four roles are in [Resume evidence](resume-evidence.md).

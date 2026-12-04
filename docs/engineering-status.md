# Engineering status

## Review milestone

| Project | Status | Evidence and limitation |
| --- | --- | --- |
| Gmail Cleaner sample | Tested application | [Draft PR](https://github.com/adarshgoswamii/gmail-cleaner/pull/1). Local unit and browser checks passed. GitHub reports a successful Vercel preview build. Signed-out access is pending. |
| Gmail Cleaner connector | Tested with a fake provider | [Stacked draft PR](https://github.com/adarshgoswamii/gmail-cleaner/pull/2). OAuth, metadata views and confirmed Trash and restore implemented. Mocked OAuth and the browser flow passed. Needs an authorized client and test account for live verification. |
| PlayWise | Tested functional prototype | [Draft PR](https://github.com/adarshgoswamii/playwise/pull/1). Java server and browser workflow passed locally. Simulated playback and in-memory state. |
| API Monitor | Tested functional prototype | [Draft PR](https://github.com/adarshgoswamii/api-monitor/pull/1). Scheduled sample workflow, SQLite history and guarded probe logic tested. Live outbound transport is pending. |
| Portfolio | Tested static site | Local desktop and mobile checks. App screenshots are from local runs. Existing Vercel project retained. |
| GitHub profile | Draft review | [Draft PR](https://github.com/adarshgoswamii/adarshgoswamii/pull/1). Links the reviewed projects and confirmed professional experience. |
| FlowEngine | Tested functional prototype | [Draft PR](https://github.com/adarshgoswamii/flowengine/pull/1). DAG authoring, cycle diagnosis and stage simulation. Durable execution, workers and recovery are pending. |
| TradeOS | Tested functional prototype | [Draft PR](https://github.com/adarshgoswamii/tradeos/pull/1). Role simulation, supplier management, request approvals, sample orders and local activity history. Authentication and persistent backend are pending. |
| ContextIQ | Tested offline prototype | [Draft PR](https://github.com/adarshgoswamii/contextiq/pull/1). Browser text ingestion, BM25, and source excerpts. Six sample questions returned their expected top source. Embeddings and generation are pending. |
| GeoSenseDoc | Tested independent demo | [Draft PR](https://github.com/adarshgoswamii/geosensedoc/pull/1). English and Spanish Tesseract OCR with location boxes on two synthetic images. Academic source and results remain unavailable. |

## Verification record

All runs used the Cloud Linux environment, Node.js 24.22.3, Python 3.12.14, OpenJDK 21.0.13 and system Chromium. Each command is relative to its repository.

| Revision | Commands and results |
| --- | --- |
| Gmail Cleaner `fcf6787` | `node --check app.mjs` and `node --test inbox.test.mjs` passed. `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed against `python3 -m http.server 3001 --bind 127.0.0.1`. |
| PlayWise `600c139` | `./dev.sh test` passed four groups. `./dev.sh run 3102` served the app, and `PLAYWISE_URL=http://127.0.0.1:3102/ CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| API Monitor `6c4fa9c` | `node --check server.mjs` and `node --test tests/*.test.mjs` passed. With `PORT=3113 MONITOR_DB=:memory: node server.mjs`, `MONITOR_URL=http://127.0.0.1:3113/ CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| Gmail Connector `6a4f401` | In `live/`, `UV_CACHE_DIR="$PWD/.uv-cache" uv sync --locked` installed dependencies, and `UV_CACHE_DIR="$PWD/.uv-cache" uv run --locked python -m unittest discover -s tests -v` passed six mocked-provider tests. With `PYTHONPATH=. UV_CACHE_DIR="$PWD/.uv-cache" uv run --locked python tests/mock_server.py`, `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| FlowEngine `c03fabd` | `node --test tests/graph.test.mjs` passed four tests. With the documented static server on port 3004, `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| TradeOS `d7b8efc` | `node --test tests/procurement.test.mjs` passed five tests. With the documented static server on port 3005, `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| ContextIQ `eafa8ee` | `node --test tests/retrieval.test.mjs` passed four tests. With the documented static server on port 3006, `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| GeoSenseDoc demonstrator `b489cf0` | From `demo/`, `./fetch_models.sh` and `UV_CACHE_DIR="$PWD/.uv-cache" uv sync --locked` succeeded. `UV_CACHE_DIR="$PWD/.uv-cache" uv run --locked python -m unittest discover -s tests -v` passed three tests. With Uvicorn on port 3107, `GEOSENSE_URL=http://127.0.0.1:3107/ CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed. |
| Portfolio revision containing this record | `python3 -m http.server 3000 --bind 127.0.0.1` served the site. `CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs` passed at 1280, 390 and 320 px. |

Desktop and mobile screenshots were inspected for the sample applications and the portfolio. The portfolio captions identify sample and local environments. The site uses local image assets, system fonts and lazy loading for project screenshots. Verification covered browser layout and representative workflows. A comprehensive accessibility audit and performance benchmark were outside this milestone.

## Deployment and ownership

The workspace proxy returned HTTP 403 during CONNECT to each of the three Vercel origins listed in the project directive. GitHub reported that the Inbox Cleaner sample preview deployment completed. No Vercel check appeared for the portfolio PR during this run. Verify the repository connection in the existing Vercel portfolio project. Signed-out HTTP and browser verification remain pending. No Vercel project, paid resource, or PoolBuy deployment was modified. PlayWise and API Monitor require local or long-running hosting.

The internship start is shown as July 2026. An official completion date and a publishable resume are still needed before adding the end date or a download link.

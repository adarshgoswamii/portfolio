# Resume evidence

This file supports resume updates with code, tests, and confirmed contributions. The private resume repository currently exposes a README and no editable resume or PDF. List the Click Microsystem internship as **July 2026 – Present** until the end date is officially confirmed. The owner confirmed the ContextIQ, FlowEngine, and TradeOS GitHub Pages demos load publicly.

## PoolBuy

- **Implemented work:** Contributions to product catalogs and categories, search and filtering, storefront customization, database work, REST API integration, authentication, cart and checkout, responsive design, debugging and deployment during the Click Microsystem internship.
- **Stack:** PHP, MySQL, OpenCart, Twig, JavaScript, HTML, CSS, Docker, Git, MVC and REST APIs.
- **Evidence:** [PoolBuy source](https://github.com/adarshgoswamii/PoolBuy). Contributions and internship context were supplied by Adarsh. No application audit, deployment check or test run was performed for this milestone.
- **Resume bullet:** Contributed to OpenCart catalog, category, search, and checkout features across a Twig storefront, PHP MVC application, and MySQL database.
- **Relevant roles:** Software Engineer, Backend Engineer, Full Stack Engineer.

## Inbox Cleaner

- **Implemented work:** Sample inbox, case-insensitive search, category filters, bulk read and unread actions, confirmed moves to Trash, restore, statistics and local persistence of sample flags.
- **Stack:** JavaScript modules, HTML, CSS, Node.js test runner, Playwright.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/gmail-cleaner) · [Implementation review](https://github.com/adarshgoswamii/gmail-cleaner/pull/1). At `9410739`, 10 unit tests and one end-to-end browser test passed.
- **Resume bullet:** Built a synthetic inbox with composable filters, reversible bulk actions and validated local state, and regression-tested it from filtering through restoration.
- **Limits:** The static release uses synthetic messages and requires no account. GitHub reports a successful Vercel preview build. The owner can smoke-test the [production site](https://gmail-cleaner-eight.vercel.app/) signed out. The optional Gmail connector stays on its separate draft PR.
- **Relevant roles:** Software Engineer, Full Stack Engineer.

## PlayWise

- **Implemented work:** Java track catalog, playlist management, substring search, title and artist sort, favorites, FIFO queue and bounded playback history.
- **Stack:** Java 21, JDK HTTP server, Java Collections, HTML and CSS.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/playwise) · [Merged implementation](https://github.com/adarshgoswamii/playwise/pull/1). At `c65a42a`, four Java test groups and one end-to-end browser test passed locally.
- **Resume bullet:** Built a Java playlist manager backed by hash-based track lookup, a balanced title index, and a FIFO queue, with server-rendered controls and tests for duplicates and deletion.
- **Limits:** Simulated playback and in-memory state. No public live URL.
- **Relevant roles:** Software Engineer, Backend Engineer, Full Stack Engineer.

## API Monitor

- **Implemented work:** Endpoint registration, scheduled and manual checks, persistent pause and resume, SQLite-backed history, observed availability, latency visualization and failure feedback. Live probe code validates exact host allowlists, DNS answers and redirect targets.
- **Stack:** Node.js 24, SQLite, HTTPS, JavaScript, HTML and CSS.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/api-monitor) · [Merged implementation](https://github.com/adarshgoswamii/api-monitor/pull/1). At `ba453e9`, 13 tests and one end-to-end browser test passed locally. Tests controlled DNS and HTTP responses. The browser ran the sample scenarios.
- **Resume bullet:** Built an endpoint monitoring dashboard with persisted SQLite history, bounded check frequency, and mocked regression tests for DNS restrictions, redirects, and timeouts.
- **Limits:** Sample history is simulated. Live outbound transport needs validation on a supported host. No public live URL.
- **Relevant roles:** Software Engineer, Backend Engineer, Full Stack Engineer.

## ContextIQ

- **Implemented work:** Browser-local text and Markdown ingestion, overlapping chunk extraction, BM25 ranking, and excerpts linked to inspectable source text.
- **Stack:** JavaScript modules, HTML and CSS.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/contextiq) · [Merged implementation](https://github.com/adarshgoswamii/contextiq/pull/1). At `da29599`, six predefined questions returned their expected first source and supporting phrases. Four tests and an end-to-end test passed. [Public demonstration](https://adarshgoswamii.github.io/contextiq/)
- **Resume bullet:** Built offline document retrieval with BM25-ranked passages and source citations, and verified expected top results against six sample questions.
- **Limits:** Lexical retrieval on a small synthetic corpus. Embeddings and generation are pending.
- **Relevant roles:** AI Engineer, Backend Engineer, Software Engineer.

## FlowEngine and TradeOS

- **FlowEngine** creates a DAG, explains cyclic dependencies, and schedules ready tasks into topological stages. Four tests and one browser test passed at `26682c0`. Use “Built an interactive DAG builder with cycle diagnostics and simulated stage scheduling.” [Merged implementation](https://github.com/adarshgoswamii/flowengine/pull/1) · [Public demonstration](https://adarshgoswamii.github.io/flowengine/)
- **TradeOS** simulates supplier administration, approval and rejection, one order per approved request, and timestamped local history. Five tests and one browser test passed at `b8b9ae2`. Use “Implemented role-gated procurement transitions with integer currency handling and an activity history in a local prototype.” [Merged implementation](https://github.com/adarshgoswamii/tradeos/pull/1) · [Public demonstration](https://adarshgoswamii.github.io/tradeos/)

## GeoSenseDoc

- **Confirmed scope:** Academic exploration of multilingual document understanding, spatial document context, OCR and geographic named entity recognition. The listed project stack includes Python, FastAPI, PyTorch and Gemini.
- **Evidence:** [Project repository](https://github.com/adarshgoswamii/geosensedoc). The original implementation and evaluation artifacts are absent from the checkout.
- **Resume wording:** Explored multilingual document understanding with OCR, spatial context, and geographic entity recognition during academic project work.
- **Separate demonstrator:** [Implementation review](https://github.com/adarshgoswamii/geosensedoc/pull/1). At `afb92d5`, FastAPI and Tesseract extracted eight expected lines and found six expected place names on two synthetic English and Spanish images. Four tests and the browser test passed. Use “Built a separate bilingual OCR demonstrator that maps matched place names to word bounding boxes.”
- **Limits:** Keep academic claims at the research-scope level until original source and results are available. The demonstrator results cover two fixtures.
- **Relevant roles:** AI Engineer, Software Engineer.

## Role-specific resume copy

### Software Engineer

**Summary:** B.Tech Computer Science and Engineering graduate with full-stack internship experience and hands-on work in web applications, Java data structures, and automated testing.

- Contributed to OpenCart catalog, category, search and checkout features across Twig storefront views, PHP MVC code and MySQL.
- Built a Java playlist manager using hash-based lookup, a balanced title index and a FIFO queue. Tested duplicate tracks, removal and playback history.
- Implemented a browser DAG builder that reports dependency cycles and groups independent tasks into execution stages.

**Stack:** Java, JavaScript, PHP, MySQL, Git, Docker. [PlayWise](https://github.com/adarshgoswamii/playwise/pull/1) · [FlowEngine](https://github.com/adarshgoswamii/flowengine/pull/1)

### Backend Engineer

**Summary:** Graduate engineer with PHP MVC and MySQL internship experience and projects involving Java server-side logic, SQLite persistence, and guarded HTTP requests.

- Contributed to product search, authentication, cart and checkout, and REST API integration in an OpenCart application.
- Built an endpoint monitor with scheduled checks, retained SQLite history and latency reporting. Tested destination restrictions, DNS and redirect handling with controlled responses.
- Connected a Java playlist catalog and queue to server-rendered HTTP forms, with tests for invalid actions and state transitions.

**Stack:** Java, Node.js, PHP, REST APIs, MySQL, SQLite, Docker. [API Monitor](https://github.com/adarshgoswamii/api-monitor/pull/1) · [PlayWise](https://github.com/adarshgoswamii/playwise/pull/1)

### Full Stack Engineer

**Summary:** Full-stack engineering graduate with e-commerce internship experience across storefront, application, and database layers.

- Customized responsive OpenCart storefront views and contributed to catalog, search, filtering and checkout workflows using Twig, PHP, JavaScript and MySQL.
- Built a synthetic inbox with search and category filters, bulk read and unread actions, reversible Trash, and browser-local state. Verified its end-to-end workflow with Chromium.
- Built a local procurement workflow that enforces role and state transitions, records sample approval activity, and prevents duplicate order issuance.

**Stack:** PHP, OpenCart, Twig, JavaScript, HTML, CSS, MySQL, Playwright. [Inbox Cleaner](https://github.com/adarshgoswamii/gmail-cleaner/pull/1) · [TradeOS](https://github.com/adarshgoswamii/tradeos/pull/1)

### AI Engineer

**Summary:** Computer science graduate interested in document understanding and retrieval, with practical work in source-grounded search and bilingual OCR.

- Built offline document retrieval that chunks local text and returns BM25-ranked passages with inspectable citations. Verified the expected top source and phrase for six predefined sample questions.
- Built a separate FastAPI and Tesseract demonstrator for English and Spanish dispatch images. Matched six expected place names to OCR word boxes across two synthetic documents.
- Explored OCR, spatial context and geographic entity recognition during the GeoSenseDoc academic project.

**Stack:** Python, FastAPI, Tesseract, JavaScript, BM25. [ContextIQ](https://github.com/adarshgoswamii/contextiq/pull/1) · [GeoSenseDoc demonstrator](https://github.com/adarshgoswamii/geosensedoc/pull/1)

The portfolio’s HTML, CSS, favicon, and three screenshots total 265,715 uncompressed bytes in the reviewed revision. Sample monitor latencies are fixture data. The [engineering status](engineering-status.md) records commands and deployment checks.

# Resume evidence

This file supports resume updates with code, tests, and confirmed contributions. The private resume repository currently exposes a README and no editable resume or PDF. No internship end date, business metric, certification, or published demo verification has been added.

## PoolBuy

- **Implemented work:** Contributions to product catalogs and categories, search and filtering, storefront customization, database work, REST API integration, authentication, cart and checkout, responsive design, debugging and deployment during the Click Microsystem internship.
- **Stack:** PHP, MySQL, OpenCart, Twig, JavaScript, HTML, CSS, Docker, Git, MVC and REST APIs.
- **Evidence:** [PoolBuy source](https://github.com/adarshgoswamii/PoolBuy). Contributions and internship context were supplied by Adarsh. No application audit, deployment check or test run was performed for this milestone.
- **Resume bullet:** Contributed to OpenCart catalog, category, search, and checkout features across a Twig storefront, PHP MVC application, and MySQL database.
- **Relevant roles:** Software Engineer, Backend Engineer, Full Stack Engineer.

## Inbox Cleaner

- **Implemented work:** Sample inbox, case-insensitive search, category filters, bulk read and unread actions, confirmed moves to Trash, restore, statistics and local persistence of sample flags.
- **Stack:** JavaScript modules, HTML, CSS, Node.js test runner, Playwright.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/gmail-cleaner) · [Implementation review](https://github.com/adarshgoswamii/gmail-cleaner/pull/1). At `fcf6787`, 10 unit tests and one end-to-end browser test passed.
- **Resume bullet:** Built a synthetic inbox with composable filters, reversible bulk actions and validated local state, and regression-tested it from filtering through restoration.
- **Limits:** Synthetic messages only. A separate Flask OAuth connector has passed six mocked-provider tests. Live consent and Gmail operations remain unverified. Existing demo URL awaits public verification.
- **Relevant roles:** Software Engineer, Full Stack Engineer.

## PlayWise

- **Implemented work:** Java track catalog, playlist management, substring search, title and artist sort, favorites, FIFO queue and bounded playback history.
- **Stack:** Java 21, JDK HTTP server, Java Collections, HTML and CSS.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/playwise) · [Implementation review](https://github.com/adarshgoswamii/playwise/pull/1). At `600c139`, four Java test groups and one end-to-end browser test passed locally.
- **Resume bullet:** Built a Java playlist manager backed by hash-based track lookup, a balanced title index, and a FIFO queue, with server-rendered controls and tests for duplicates and deletion.
- **Limits:** Simulated playback and in-memory state. No public live URL.
- **Relevant roles:** Software Engineer, Backend Engineer, Full Stack Engineer.

## API Monitor

- **Implemented work:** Endpoint registration, scheduled and manual checks, SQLite-backed history, observed availability, latency visualization and failure feedback. Live probe code validates exact host allowlists, DNS answers and redirect targets.
- **Stack:** Node.js 24, SQLite, HTTPS, JavaScript, HTML and CSS.
- **Evidence:** [Repository](https://github.com/adarshgoswamii/api-monitor) · [Implementation review](https://github.com/adarshgoswamii/api-monitor/pull/1). At `6c4fa9c`, 11 tests and one end-to-end browser test passed locally. Tests controlled DNS and HTTP responses. The browser ran the sample scenarios.
- **Resume bullet:** Built an endpoint monitoring dashboard with persisted SQLite history, bounded check frequency, and mocked regression tests for DNS restrictions, redirects, and timeouts.
- **Limits:** Sample history is simulated. Live outbound transport needs validation on a supported host. No public live URL.
- **Relevant roles:** Software Engineer, Backend Engineer, Full Stack Engineer.

## ContextIQ

- **Implemented work:** Browser-local text and Markdown ingestion, overlapping chunk extraction, BM25 ranking, and excerpts linked to inspectable source text.
- **Stack:** JavaScript modules, HTML and CSS.
- **Evidence:** [Implementation review](https://github.com/adarshgoswamii/contextiq/pull/1). At `eafa8ee`, six predefined questions returned their expected first source and supporting phrases. Four tests and an end-to-end test passed.
- **Resume bullet:** Built offline document retrieval with BM25-ranked passages and source citations, and verified expected top results against six sample questions.
- **Limits:** Lexical retrieval on a small synthetic corpus. Embeddings and generation are pending.
- **Relevant roles:** AI Engineer, Backend Engineer, Software Engineer.

## FlowEngine and TradeOS

- **FlowEngine** creates a DAG, explains cyclic dependencies, and schedules ready tasks into topological stages. Four tests and one browser test passed at `c03fabd`. Use “Built an interactive DAG builder with cycle diagnostics and simulated stage scheduling.” [Implementation review](https://github.com/adarshgoswamii/flowengine/pull/1)
- **TradeOS** simulates supplier administration, approval and rejection, one order per approved request, and timestamped local history. Five tests and one browser test passed at `d7b8efc`. Use “Implemented role-gated procurement transitions with integer currency handling and an activity history in a local prototype.” [Implementation review](https://github.com/adarshgoswamii/tradeos/pull/1)

## GeoSenseDoc

- **Confirmed scope:** Academic exploration of multilingual document understanding, spatial document context, OCR and geographic named entity recognition. The listed project stack includes Python, FastAPI, PyTorch and Gemini.
- **Evidence:** [Project repository](https://github.com/adarshgoswamii/geosensedoc). The original implementation and evaluation artifacts are absent from the checkout.
- **Resume wording:** Explored multilingual document understanding with OCR, spatial context, and geographic entity recognition during academic project work.
- **Separate demonstrator:** [Implementation review](https://github.com/adarshgoswamii/geosensedoc/pull/1). At `b489cf0`, FastAPI and Tesseract extracted eight expected lines and found six expected place names on two synthetic English and Spanish images. Three tests and the browser test passed. Use “Built a separate bilingual OCR demonstrator that maps matched place names to word bounding boxes.”
- **Limits:** Keep academic claims at the research-scope level until original source and results are available. The demonstrator results cover two fixtures.
- **Relevant roles:** AI Engineer, Software Engineer.

## Role-specific content

- **Software Engineer:** Lead with PoolBuy and PlayWise. Follow with API Monitor to show testing and reliability. Highlight Java, JavaScript, data structures, SQL and Git.
- **Backend Engineer:** Lead with PHP MVC and MySQL work on PoolBuy. Emphasize API Monitor's persistence, bounded scheduling and guarded request flow. Use PlayWise to demonstrate collections and server-side state.
- **Full Stack Engineer:** Lead with PoolBuy storefront and backend contributions. Use Inbox Cleaner for accessible UI, state and browser QA. Include Java and REST API experience as relevant.
- **AI Engineer:** Lead with confirmed GeoSenseDoc research scope and programming foundations. Use ContextIQ and the separate spatial OCR demonstrator as tested applied AI projects. Keep fixture results distinct from academic model and dataset claims.

No application performance benchmark is included. The sample monitor latencies are fixture data. The [engineering status](engineering-status.md) records commands and deployment checks.

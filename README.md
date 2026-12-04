# Adarsh Goswami · Engineering portfolio

A static portfolio featuring Full Stack Developer internship contributions at Click Microsystem and selected personal projects. Project screenshots come from local runs of the actual applications.

## Develop

From the repository root:

```sh
python3 -m http.server 3000 --bind 127.0.0.1
```

Open `http://127.0.0.1:3000/`. Edit text and links in `index.html`, styling in `styles.css`, and local images in `images/`. Set each screenshot's actual width and height in its markup. The site uses system fonts and plain HTML and CSS. There is no build step.

With the site running and Playwright available to Node, run:

```sh
CHROMIUM_PATH=/usr/bin/chromium node --test tests/browser.cjs
```

The browser test checks layout at desktop and narrow widths, keyboard navigation, local links, image loading and metadata.

## Release

The intended public origin is `https://adarsh-portfolio-poolbuy.vercel.app/`. Use the existing Vercel project. Connect this repository at its root using the Other preset and serve it as static files. The committed configuration supplies security headers and keeps the engineering notes and tests out of the deployment. Confirm a preview and its assets in a signed-out browser before promoting the release.

[Engineering status](docs/engineering-status.md) tracks review and deployment. [Resume evidence](docs/resume-evidence.md) tracks supported project claims.

Personal content remains reserved. Third-party materials retain their own terms.

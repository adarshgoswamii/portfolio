const { test } = require("node:test");
const assert = require("node:assert/strict");
const { chromium } = require("playwright");

test("portfolio serves assets and supports responsive keyboard navigation", async () => {
  const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH });
  try {
    const page = await browser.newPage();
    const errors = [];
    page.on("pageerror", error => errors.push(error.message));
    const url = process.env.PORTFOLIO_URL || "http://127.0.0.1:3000/";
    for (const width of [1280, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      assert.equal((await page.goto(url)).status(), 200);
      assert.match(await page.title(), /Adarsh Goswami/);
      assert.equal(await page.getByRole("heading", { level: 1 }).count(), 1);
      assert.equal(await page.evaluate(() => Boolean(document.styleSheets[0]?.cssRules.length)), true);
      assert.ok(await page.locator('meta[property="og:image"]').getAttribute("content"));
      assert.equal(await page.locator("#experience .muted").textContent(), "July 2026 – Present");
      assert.equal(await page.getByRole("link", { name: "Education", exact: true }).getAttribute("href"), "#education");
      for (const [name, slug] of [["ContextIQ", "contextiq"], ["FlowEngine", "flowengine"], ["TradeOS", "tradeos"]]) {
        assert.equal(
          await page.getByRole("link", { name: `${name} demo`, exact: true }).getAttribute("href"),
          `https://adarshgoswamii.github.io/${slug}/`,
        );
        assert.equal(
          await page.getByRole("link", { name: `${name} source`, exact: true }).getAttribute("href"),
          `https://github.com/adarshgoswamii/${slug}`,
        );
      }
      assert.equal((await page.request.get(new URL("images/favicon.png", url).href)).status(), 200);
      for (const image of await page.locator(".project img").all()) {
        await image.scrollIntoViewIfNeeded();
        await image.evaluate(element => element.decode());
        assert.equal(await image.locator("..").getAttribute("href"), await image.getAttribute("src"));
        assert.ok(await image.evaluate(element => element.naturalWidth > 0 && element.alt.length > 0));
      }
      assert.ok(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth));
      assert.deepEqual(await page.locator('a[href^="#"]').evaluateAll(links =>
        links.filter(link => !document.getElementById(link.hash.slice(1))).map(link => link.hash),
      ), []);
      await page.evaluate(() => window.scrollTo(0, 0));
      await page.keyboard.press("Tab");
      assert.equal(await page.locator(":focus").textContent(), "Skip to content");
      await page.keyboard.press("Enter");
      assert.equal(await page.locator(":focus").getAttribute("id"), "main");
    }
    assert.deepEqual(errors, []);
  } finally {
    await browser.close();
  }
});

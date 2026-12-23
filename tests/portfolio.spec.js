import { test, expect } from "@playwright/test";
for (const width of [1920, 1440, 1280, 1024, 768, 390, 360]) {
  test("layout " + width, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    await page.setViewportSize({ width, height: width < 500 ? 844 : 960 });
    await page.goto("/");
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all(
        [...document.images].map((i) => {
          i.loading = "eager";
          return i.decode();
        }),
      );
    });
    const capture = async (mode) => {
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
      await page.screenshot({
        path: "review/" + width + "-" + mode + ".png",
        fullPage: true,
      });
    };
    await capture("dark");
    await page.locator(".theme").click();
    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-pal", "daylight");
    await capture("light");
    for (const name of ["RAG Pipeline", "Agentic Workflow"]) {
      await page.getByText(name, { exact: true }).click();
      expect(
        await page.evaluate(() => document.documentElement.scrollWidth),
      ).toBe(width);
    }
    await page.locator("#lab").getByText("Missing citation").click();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
    expect(errors).toEqual([]);
  });
}
test("navigation, filters and modal", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/#work");
  await page.locator(".menu").click();
  await expect(page.locator("nav a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator(".menu")).toBeFocused();
  await page.locator(".menu").click();
  await page.locator('nav a[href="#projects"]').click();
  await expect(page.locator("nav")).toBeHidden();
  for (const [filter, count] of Object.entries({
    "Office work": 7,
    Personal: 4,
    AI: 6,
    Testing: 4,
    Data: 4,
    All: 11,
  })) {
    await page.getByRole("button", { name: filter, exact: true }).click();
    await expect(page.locator(".showcase article")).toHaveCount(count);
  }
  const first = page.getByRole("button", { name: "PostWave AI" });
  await first.click();
  await expect(page.locator("dialog a")).toHaveAttribute(
    "href",
    "https://github.com/Devil-Rick/AI-Linkedin-Generator",
  );
  await page.keyboard.press("ArrowRight");
  await expect(page.locator("dialog h2")).toHaveText("Enterprise AI Gateway");
  await page.keyboard.press("Escape");
  await expect(first).toBeFocused();
});
test("simulations", async ({ page }) => {
  await page.goto("/#lab");
  for (const [action, result] of [
    ["Complex reasoning", "Power model"],
    ["Document question", "Retrieval"],
    ["RAG Pipeline", "Documents"],
    ["Documents", "page numbers"],
    ["Chunking", "Split the policy"],
    ["Embeddings", "Encode each passage"],
    ["Vector store", "Index the vectors"],
    ["Retrieval", "rerank them"],
    ["LLM", "cite its evidence"],
    ["Answer", "Return the refund window"],
    ["Agentic Workflow", "Planning"],
    ["Missing citation", "Recheck"],
    ["Numeric question", "Calculator"],
  ]) {
    await page.locator("#lab").getByText(action, { exact: true }).click();
    await expect(page.locator(".console")).toContainText(result);
  }
});
test("resume, profiles, contact and errors", async ({ page, request }) => {
  await page.goto("/");
  const d = page.waitForEvent("download");
  await page.locator("header .resume").click();
  expect((await d).suggestedFilename()).toBe("Saptarshi_Dhibar_Resume.pdf");
  expect(
    (await (await request.get("/Saptarshi_Dhibar_Resume.pdf")).body())
      .subarray(0, 4)
      .toString(),
  ).toBe("%PDF");
  await expect(page.locator("#home .social a").first()).toHaveAttribute(
    "href",
    "https://github.com/Devil-Rick",
  );
  await expect(page.locator("#home .social a").last()).toHaveAttribute(
    "href",
    "https://www.linkedin.com/in/saptarshi-dhibar-28a182328/",
  );
  await page.getByLabel("Your name").fill("Visitor");
  await page.getByLabel("Email address").fill("visitor@example.com");
  await page.getByLabel("Message", { exact: true }).fill("Hello");
  await page.getByText("Open email draft").click();
  await expect(page.getByRole("status")).toContainText("Send the draft");
  expect((await request.get("/missing-page")).status()).toBe(404);
});
test("initial document", async ({ browser }) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("http://127.0.0.1:4173/");
  await expect(page.locator("h1")).toContainText("Saptarshi Dhibar");
  await expect(page.locator(".showcase article")).toHaveCount(11);
  await page.close();
});

import { test, expect } from "@playwright/test";
import { routes } from "../src/routes";
test("direct routes, legacy views, back and forward", async ({
  page,
  request,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  const errors = [];
  page.on("pageerror", (e) => errors.push(e.message));
  for (const [id, [path, name, title]] of Object.entries(routes)) {
    await page.goto(path);
    await expect(page.locator(".view")).toHaveCount(1);
    await expect(page.locator(".view")).toHaveAttribute("id", id);
    await expect(page.locator("nav [aria-current]")).toHaveText(name);
    await expect(page).toHaveTitle(title);
    await page.goto("/#" + id);
    await expect(page.locator(".view")).toHaveAttribute("id", id);
  }
  await page.locator('nav a[href="/projects/"]').click();
  await page.goBack();
  await expect(page.locator("#contact")).toBeVisible();
  await page.goForward();
  await expect(page.locator("#work")).toBeVisible();
  expect((await request.get("/bad-url")).status()).toBe(404);
  expect(errors).toEqual([]);
});
test("desktop pointer effects, marquee and transitions survive navigation", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1440, height: 960 });
  await page.addInitScript(() => {
    const start = document.startViewTransition.bind(document);
    window.transitions = 0;
    document.startViewTransition = (...args) => {
      window.transitions++;
      return start(...args);
    };
  });
  await page.goto("/");
  await page.waitForFunction(() => document.documentElement.dataset.pal);
  const button = page.locator(".identity .btn.p");
  await button.hover({ position: { x: 20, y: 18 } });
  await expect(page.locator(".cur")).toHaveClass(/on/);
  expect(await button.evaluate((el) => el.style.transform)).toContain(
    "translate",
  );
  const dot = page.locator(".cdot");
  const initial = await dot.evaluate((el) => el.style.transform);
  await page.mouse.move(800, 440, { steps: 10 });
  expect(await dot.evaluate((el) => el.style.transform)).not.toBe(initial);
  await expect(page.locator(".sp").first()).toBeAttached();
  expect(
    await page
      .locator(".mq")
      .evaluate((el) => el.getAnimations({ subtree: true }).length),
  ).toBeGreaterThan(0);
  await page.locator('nav a[href="/ai-lab/"]').click();
  await expect(page.locator("#lab")).toBeVisible();
  expect(await page.evaluate(() => window.transitions)).toBe(1);
  await expect(page.locator(".sp")).toHaveCount(0);
  await page.mouse.move(500, 400);
  await expect(page.locator(".cur")).toHaveClass(/on/);
});
test("play pause reset, routing, retrieval and refinement", async ({
  page,
}) => {
  await page.goto("/ai-lab/");
  const click = (name) =>
    page.getByRole("button", { name, exact: true }).click();
  await click("Document question");
  await click("Play");
  await expect(page.locator(".inspector h2")).toHaveText("Gateway");
  await click("Pause");
  await click("Next");
  await expect(page.locator(".inspector h2")).toHaveText("Routing");
  await click("Reset");
  await expect(page.locator(".inspector h2")).toHaveText("Request");
  await click("RAG Pipeline");
  for (const btn of await page.locator(".node").all()) {
    await btn.click();
    await expect(btn).toHaveAttribute("aria-pressed", "true");
  }
  await click("Agentic Workflow");
  await click("Missing citation");
  await page.locator(".node").filter({ hasText: "Refine" }).click();
  await click("Next");
  await expect(page.locator(".inspector h2")).toHaveText("Evaluation");
  await click("Next");
  await expect(page.locator(".inspector h2")).toHaveText("Final output");
});
test("mobile navigation, ecosystem and timeline", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/about/");
  await page.locator("#mb").click();
  await expect(page.locator("#nl a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mb")).toBeFocused();
  await page.locator(".modules button").last().click();
  await expect(page.locator(".module-detail")).toContainText("Pytest");
  await page.goto("/experience/");
  await page.locator("summary").nth(1).click();
  await expect(
    page.locator("details").nth(1).locator("li").first(),
  ).toBeVisible();
});
test("contact draft and project links", async ({ page }) => {
  await page.goto("/projects/");
  await page.getByRole("button", { name: "View details: PostWave AI" }).click();
  await expect(page.locator(".repo")).toHaveAttribute(
    "href",
    "https://github.com/Devil-Rick/AI-Linkedin-Generator",
  );
  await page.getByText("Discuss this project").click();
  await page.locator("#n").fill("Visitor");
  await page.locator("#e").fill("visitor@example.com");
  await page.locator("#m").fill("Can we discuss model routing?");
  await page.getByRole("button", { name: "Send message" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Opening your email app to send this message.",
  );
});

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
  await page.locator('nav a[href="/about/"]').click();
  await expect(page.locator("#about")).toBeVisible();
  expect(await page.evaluate(() => window.transitions)).toBe(1);
  await expect(page.locator(".sp")).toHaveCount(0);
  await page.mouse.move(500, 400);
  await expect(page.locator(".cur")).toHaveClass(/on/);
});
test("only the five public pages are navigable", async ({ page, request }) => {
  await page.goto("/");
  await expect(page.locator("#nl a")).toHaveText([
    "Home",
    "Projects",
    "About",
    "Experience",
    "Contact",
  ]);
  expect((await request.get("/ai-lab/")).status()).toBe(404);
  expect(await (await request.get("/sitemap.xml")).text()).not.toContain(
    "/ai-lab/",
  );
});
test("mobile navigation, ecosystem and timeline", async ({ page }) => {
  await page.setViewportSize({ width: 360, height: 800 });
  await page.goto("/about/");
  await page.locator("#mb").click();
  await expect(page.locator("#nl a").first()).toBeFocused();
  await page.keyboard.press("Escape");
  await expect(page.locator("#mb")).toBeFocused();
  for (const module of await page.locator(".modules button").all()) {
    await module.click();
    await expect(module).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator(".module-detail h3")).toHaveText(
      (await module.innerText()).trim(),
    );
  }
  await page.locator(".module-detail button").click();
  await expect(page.getByRole("dialog")).toContainText(
    "Pytest automation framework",
  );
  await page.keyboard.press("Escape");
  await expect(page.locator(".module-detail button")).toBeFocused();
  await expect(page.locator(".module-detail")).toContainText("Pytest");
  await page.goto("/experience/");
  const roles = page
    .getByRole("group", { name: "Select a role" })
    .getByRole("button");
  await expect(roles).toHaveCount(3);
  for (const [index, phrase] of [
    [1, "110+"],
    [2, "50,000+"],
    [0, "LiteLLM"],
  ]) {
    await roles.nth(index).focus();
    await page.keyboard.press("Enter");
    await expect(roles.nth(index)).toHaveAttribute("aria-pressed", "true");
    await expect(page.locator("#contributions article:visible")).toHaveCount(1);
    await expect(
      page.locator("#contributions article:visible .bl"),
    ).toContainText(phrase);
  }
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
  await page.getByRole("button", { name: "Open email draft" }).click();
  await expect(page.getByRole("status")).toHaveText(
    "Opening your email app to send this message.",
  );
});

test("tablet menu opens within the viewport on the profile pages", async ({
  page,
}) => {
  await page.setViewportSize({ width: 768, height: 1024 });
  await page.goto("/about/");
  for (const path of ["/experience/", "/contact/", "/projects/"]) {
    await page.getByRole("button", { name: "Open menu" }).click();
    const link = page.locator('nav a[href="' + path + '"]');
    await expect(link).toBeInViewport();
    await link.click();
    await expect(page).toHaveURL(path);
  }
});

test("expanding the timeline preserves artwork and switching roles restores the summary layout", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [360, 768, 1440]) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/experience/");
    await page.evaluate(() => document.fonts.ready);
    const layout = () =>
      page.evaluate(() => ({
        art: getComputedStyle(document.querySelector(".folio"), "::before")
          .height,
        achievements: document.querySelector(".prior").offsetTop,
      }));
    const initial = await layout();
    for (const role of await page.locator(".roles button").all()) {
      await role.click();
      expect(await layout()).toEqual(initial);
      await page.locator("article:visible summary").click();
      const expanded = await layout();
      expect(expanded.art).toBe(initial.art);
      expect(expanded.achievements).toBeGreaterThan(initial.achievements);
    }
  }
});
test("all pages keep the same header and footer at breakpoint edges", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  for (const width of [320, 701, 901, 1041]) {
    await page.setViewportSize({ width, height: 800 });
    let expected;
    for (const [path] of Object.values(routes)) {
      await page.goto(path);
      const positions = await page.evaluate(async () => {
        await document.fonts.ready;
        return [
          ...document.querySelectorAll("header,.lg,#nl,.tgl,.cv,.mb,footer"),
        ]
          .filter((el) => el.getClientRects().length)
          .map((el) => {
            const { left, right } = el.getBoundingClientRect();
            return [Math.round(left), Math.round(right)];
          });
      });
      expected ??= positions;
      expect(positions).toEqual(expected);
      for (let i = 2; i < positions.length - 1; i++)
        expect(positions[i][0]).toBeGreaterThanOrEqual(positions[i - 1][1]);
    }
  }
});

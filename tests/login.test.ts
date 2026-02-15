import { test, expect } from "@playwright/test";

test("C012340 Verify login", async ({ page }) => {
  await test.step("Open page", async () => {
    await page.goto("");
  });

  await test.step("Close popups", async () => {
    await expect(
      page.locator("#cart_tt").getByRole("link").filter({ hasText: /^$/ }),
    ).toBeVisible();
    await page.locator(".close > svg").click();
  
    await page.getByRole("button", { name: "Accept all cookies" }).click();
      await expect(
      page
        .locator("div")
        .filter({ hasText: "Hello! We're not online right" })
        .nth(3),
    ).toBeVisible({timeout:7000});
    await page.getByRole("button", { name: "close button" }).click();
  });

  await test.step("Login", async () => {
    await page.getByRole("link", { name: "Log In" }).click();
    await page.getByRole("textbox", { name: "E-mail" }).fill("sdfgsdfsd");
    await page.getByRole("textbox", { name: "Password" }).fill("sdfsdfsdf");
    await page.getByRole("button", { name: "Log In" }).click();
  });
});

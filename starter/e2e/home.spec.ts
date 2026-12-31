import { expect, test } from "@playwright/test";

test("sample page renders and hydrates", async ({ page }) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto("/");
  await expect(
    page.getByRole("heading", { name: "A quiet start" }),
  ).toBeVisible();
  expect((await page.request.get("/missing")).status()).toBe(404);
  expect(errors).toEqual([]);
});

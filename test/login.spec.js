const { test, expect } = require('@playwright/test');
const { email, password } = require("../user.js"); 

test.describe.configure({ mode: 'serial' }); 

test.beforeEach(async ({ page, context }) => {
    await context.clearCookies();
    await page.goto("https://netology.ru/");
    await page.click("text=Войти");
    await page.click("text=Другие способы входа");
    await page.click("text=Войти по почте");
});

test("Successful authorization", async ({ page }) => {
    await page.fill('[type="email"]', email);
    await page.fill('[type="password"]', password);
    await page.click('[data-testid="login-submit-btn"]');
    const errorHint = page.locator('[data-testid="login-error-hint"]');
    await expect(errorHint).not.toBeAttached({ timeout: 3000 });
});


test('Unsuccessful authorization', async ({ page }) => {
    await page.fill('[type="email"]', email);
    await page.fill('[type="password"]', "123");
    await page.click('[data-testid="login-submit-btn"]');
    const errorHint = page.locator('[data-testid="login-error-hint"]');
    await expect(errorHint).toBeVisible(); 
});

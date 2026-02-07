import { Given, When, Then, Before, After, Status } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';
import { LoginPage } from '../page/login.page';
import { loginData } from '../data/login.data';
import * as path from 'path';
import * as fs from 'fs';


let browser: Browser;
let page: Page;
let loginPage: LoginPage;

const isHeadless = process.env.HEADLESS !== 'false';

Before(async () => {
  browser = await chromium.launch({
    headless: isHeadless,
    slowMo: isHeadless ? 0 : 500
  });

  const context = await browser.newContext({
    viewport: null   // 👈 maximize
  });

  page = await context.newPage();
  loginPage = new LoginPage(page);
});

After(async function (scenario) {
  if (scenario.result?.status === Status.FAILED) {

    const dir = 'reports/screenshots';
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }

    const filePath = path.join(dir, `${scenario.pickle.name}.png`);

    await page.screenshot({ path: filePath, fullPage: true });

    const screenshot = await page.screenshot();
    await this.attach(screenshot, 'image/png');
  }

  await browser.close();
});

Given('I open login page', async () => {
  await loginPage.goto();
});

When('I login with valid email and password', async () => {
  const user = loginData.validUser;
  await loginPage.login(user.email, user.password);
});

Then('I should see dashboard', async () => {
  await expect(page.getByText('SHOPPING CART')).toBeVisible();
});

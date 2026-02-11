import { Given, When, Then, Before, After, Status, setDefaultTimeout } from '@cucumber/cucumber';
import { chromium, Browser, Page, expect } from '@playwright/test';
import { LoginPage } from '../page/login.page';
import { loginData } from '../data/login.data';
import { CustomWorld } from '../support/world';

setDefaultTimeout(120000)

Given('I open login page', async function (this: CustomWorld) {
  this.loginPage = new LoginPage(this.page);
  await this.loginPage.goto();
});

When('I login with valid email and password', async function (this: CustomWorld) {
  const user = loginData.validUser;
  await this.loginPage!.login(user.email, user.password);
});

Then('I should see dashboard', async function (this: CustomWorld) {
  await expect(this.page.getByText('SHOPPING CART')).toBeVisible();
});
import { Before, After, BeforeAll, AfterAll, Status } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page, chromium, firefox, webkit } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

let browser: Browser;

const isHeadless = process.env.HEADLESS !== 'false';
const browserType = process.env.BROWSER || 'chromium';

BeforeAll(async function () {
    console.log(`🚀 Launching ${browserType} browser (headless: ${isHeadless})...`);

    const launchOptions = {
        headless: isHeadless,
        slowMo: isHeadless ? 0 : 500
    };

    switch (browserType.toLowerCase()) {
        case 'firefox':
            browser = await firefox.launch(launchOptions);
            break;
        case 'webkit':
        case 'safari':
            browser = await webkit.launch(launchOptions);
            break;
        default:
            browser = await chromium.launch(launchOptions);
    }
});

Before(async function () {
    this.context = await browser.newContext({
        viewport: null
    });

    this.page = await this.context.newPage();

    //timeout settings
    const timeout = browserType.toLowerCase() === 'webkit' ? 120000 : 60000;
    this.page.setDefaultTimeout(timeout);
    this.page.setDefaultNavigationTimeout(timeout);
});

After(async function ({ result, pickle }) {
    if (result?.status === Status.FAILED) {
        const dir = 'reports/screenshots';
        if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true });
        }

        const filePath = path.join(dir, `${pickle.name.replace(/\s+/g, '_')}.png`);
        await this.page.screenshot({ path: filePath, fullPage: true });

        const screenshot = await this.page.screenshot();
        this.attach(screenshot, 'image/png');
    }

    await this.page?.close();
    await this.context?.close();
});

AfterAll(async function () {
    console.log('🏁 Closing browser...');
    await browser?.close();
});
import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { Logger } from '../utils/logger';

type TestFixtures = {
    homePage: HomePage;
};

export const test = base.extend<TestFixtures>({

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    },

    page: async ({ page }, use, testInfo) => {

        await use(page);

        if (testInfo.status !== testInfo.expectedStatus) {

            Logger.error(
                `Test failed: ${testInfo.title}`
            );

            const screenshot = await page.screenshot({
                fullPage: true
            });

            await testInfo.attach('failure-screenshot', {
                body: screenshot,
                contentType: 'image/png'
            });

            Logger.error(
                `Failure screenshot attached for: ${testInfo.title}`
            );
        }
    }
});

export { expect };
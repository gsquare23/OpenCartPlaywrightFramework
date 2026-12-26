import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { Logger } from '../utils/logger';
import { ProductPage } from '../pages/ProductPage';
import { BasePage } from '../pages/BasePage';

type TestFixtures = {
    homePage: HomePage;
    productPage :ProductPage;
    basePage:BasePage;
};

export const test = base.extend<TestFixtures>({

    homePage: async ({ page }, use) => {

        const homePage = new HomePage(page);

        await use(homePage);
    },

     productPage: async ({ page }, use) => {

        const productPage = new ProductPage(page);

        await use(productPage);
    },


      basePage: async ({ page }, use) => {

        const basePage = new BasePage(page);

        await use(basePage);
    },

    page: async ({ page }, use, testInfo) => {

        await use(page);

        if (testInfo.status !== testInfo.expectedStatus) {

            Logger.error(
                `Test failed: ${testInfo.title}`
            );

            try {

                const screenshot = await page.screenshot({
                    fullPage: true
                });

                await testInfo.attach('failure-screenshot', {
                    body: screenshot,
                    contentType: 'image/png'
                });

                Logger.info(
                    `Failure screenshot attached: ${testInfo.title}`
                );

            } catch (error: unknown) {

                Logger.error(
                    `Unable to capture failure screenshot: ${
                        error instanceof Error
                            ? error.message
                            : String(error)
                    }`
                );
            }
        }
    }
});

export { expect };

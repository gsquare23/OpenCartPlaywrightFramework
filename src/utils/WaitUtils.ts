import {
    type Locator,
    type Page
} from '@playwright/test';

export class WaitUtils {

    static async waitForElementVisible(
        locator: Locator,
        timeout: number = 10000
    ): Promise<void> {

        await locator.waitFor({
            state: 'visible',
            timeout
        });
    }

    static async waitForElementHidden(
        locator: Locator,
        timeout: number = 10000
    ): Promise<void> {

        await locator.waitFor({
            state: 'hidden',
            timeout
        });
    }

    static async waitForPageLoad(
        page: Page
    ): Promise<void> {

        await page.waitForLoadState('domcontentloaded');
    }

    static async waitForUrl(
        page: Page,
        url: string | RegExp,
        timeout: number = 10000
    ): Promise<void> {

        await page.waitForURL(url, { timeout });
    }
}
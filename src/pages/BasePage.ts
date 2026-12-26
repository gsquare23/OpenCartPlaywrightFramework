import { Page, Locator, expect } from '@playwright/test';

export class BasePage {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    async navigate(url: string = './') {
        await this.page.goto(url);
    }

    async clickElement(locator: Locator) {
        await locator.click();
    }

    async enterText(locator: Locator, value: string) {
        await locator.fill(value);
    }

    async getText(locator: Locator): Promise<string> {
        return (await locator.innerText()).trim();
    }

    async verifyVisible(locator: Locator) {
        await expect(locator).toBeVisible();
    }

    async verifyEnabled(locator: Locator) {
        await expect(locator).toBeEnabled();
    }

    async verifyText(locator: Locator, expected: string) {
        await expect(locator).toContainText(expected);
    }

    async selectOption(locator: Locator, value: string) {
        await locator.selectOption(value);
    }

    async getCurrentUrl(): Promise<string> {
        return this.page.url();
    }
}
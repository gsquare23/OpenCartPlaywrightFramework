import { type Locator, type Page } from '@playwright/test';

export class HeaderComponent {

    private readonly page: Page;

    readonly logo: Locator;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly cartButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.logo = page.locator('#logo');

        this.searchBox = page.locator('input[name="search"]');

        this.searchButton = page.locator('.input-group-btn');

        this.cartButton = page.locator('#cart');
    }

    async searchProduct(productName: string): Promise<void> {

        await this.searchBox.fill(productName);

        await this.searchButton.click();
    }

    async navigateToHomePage(): Promise<void> {

        await this.logo.click();
    }

    async openShoppingCart(): Promise<void> {

        await this.cartButton.click();
    }
}
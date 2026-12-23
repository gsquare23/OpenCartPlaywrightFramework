import { type Locator, type Page } from '@playwright/test';
import { BaseComponent } from './BaseComponent';

export class HeaderComponent extends BaseComponent {

    readonly logo: Locator;
    readonly searchBox: Locator;
    readonly searchButton: Locator;
    readonly cartButton: Locator;

    constructor(page: Page) {

        super(page);

        this.logo = this.page.locator('#logo');

        this.searchBox = this.page.locator('input[name="search"]');

        this.searchButton = this.page.locator('.input-group-btn');

        this.cartButton = this.page.locator('#cart');
    }

    // Search for a product
    async searchProduct(productName: string): Promise<void> {

        await this.executeAction(
            `Search for product: ${productName}`,
            async () => {
                await this.searchBox.fill(productName);
                await this.searchButton.click();
            }
        );
    }

    // Navigate to homepage using logo
    async navigateToHomePage(): Promise<void> {

        await this.executeAction(
            'Navigate to homepage using logo',
            async () => {
                await this.logo.click();
            }
        );
    }

    // Open shopping cart
    async openShoppingCart(): Promise<void> {

        await this.executeAction(
            'Open shopping cart',
            async () => {
                await this.cartButton.click();
            }
        );
    }
}
import { type Locator, type Page } from '@playwright/test';
import { Logger } from '../utils/logger';
import { HeaderComponent } from '../components/HeaderComponent';

export class HomePage {

    private readonly page: Page;

    readonly header: HeaderComponent;
    readonly searchResults: Locator;
    readonly firstProduct : Locator;

    constructor(page: Page) {

        this.page = page;

        this.header = new HeaderComponent(page);

        this.searchResults = page.locator('.product-thumb');

        this.firstProduct = this.searchResults.first().locator('a').first();
    }

    // Navigate to homepage
    async navigate(): Promise<void> {

        Logger.info('Navigating to OpenCart homepage');

        await this.page.goto('./');
    }

    // // Verify homepage logo visibility
    // async isLogoVisible(): Promise<boolean> {

    //     return await this.header.logo.isVisible();
    // }

    // Search for a product
    async searchProduct(productName: string): Promise<void> {

        Logger.info(`Searching for product: ${productName}`);

        await this.header.searchProduct(productName);

        Logger.info(`Search submitted for product: ${productName}`);
    }

    // Get search results count
    async getSearchResultsCount(): Promise<number> {

        return await this.searchResults.count();
    }
    // Get prodcut Detials page
    async getProductDetailsPage(productName: string): Promise<void>{
        Logger.info(`Searching for product: ${productName}`);

        await this.firstProduct.click();

        Logger.info(`Search submitted for product: ${productName}`);
    }

  

}



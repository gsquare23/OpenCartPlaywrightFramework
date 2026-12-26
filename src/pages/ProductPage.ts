
import { Page, Locator, expect } from '@playwright/test';
import { Logger } from '../utils/logger';
import { HomePage } from '../pages/HomePage';
export class ProductPage {

    private readonly page: Page;
    readonly homePage : HomePage;
    // Product details locators
    public readonly productTitle: Locator;
    private readonly productPrice: Locator;
    private readonly productImage: Locator;
    private readonly productDescription: Locator;
  

    // Product actions
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;

    // Cart confirmation
    private readonly successMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.homePage = new HomePage(page);

        this.productTitle = page.locator('#content h1');
        this.productPrice = page.locator('.col-sm-4 h2');
        this.productImage = page.locator('.thumbnails img').first();
        this.productDescription = page.locator('#tab-description');
        //this.productSpecification = page.locator("")

        this.quantityInput = page.locator('#input-quantity');
        this.addToCartButton = page.locator('#button-cart');

        this.successMessage = page.locator('.alert-success');
    }

    async verifyProductPageIsDisplayed(): Promise<void> {

        await expect(this.productTitle).toBeVisible();

        await expect(this.productImage).toBeVisible();
    }

    async getProductTitle(): Promise<string> {

        return (await this.productTitle.textContent())?.trim() ?? '';
    }

    async verifyProductPriceIsDisplayed(): Promise<void> {

        await expect(this.productPrice).toBeVisible();
    }

    async verifyProductDescriptionIsDisplayed(): Promise<void> {

        await expect(this.productDescription).toBeVisible();
    }

    async enterQuantity(quantity: number): Promise<void> {

        await this.quantityInput.fill(quantity.toString());
    }

    async addProductToCart(): Promise<void> {

        await this.addToCartButton.click();
    }

    async verifyProductAddedToCart(): Promise<void> {

        await expect(this.successMessage).toBeVisible();
        await expect(this.successMessage).toContainText('Success');
    }

    
}

import {Locator, Page} from '@playwright/test';
import { Logger } from '../utils/logger';
import { HeaderComponent } from '../components/HeaderComponent';


export class HomePage{

    //Page instance 
    private readonly page :Page;

    readonly header:HeaderComponent;
    readonly searchResults:Locator;

    //Locators 
    private readonly logo:Locator;
        // private readonly searchBox:Locator;
        // private readonly searchButton:Locator;
        // 

    //Constructor 
    constructor(page:Page){
        this.page = page;
        this.logo = page.locator("#logo");
            // this.searchBox = page.locator('input[name="search"]');
            // this.searchButton = page.locator('.input-group-btn');

        this.header = new HeaderComponent(page);    
        this.searchResults = page.locator('.product-thumb');
    }

    //Navigate to Homepage
    async navigate():Promise<void>{
         Logger.info('Navigating to OpenCart homepage');
        await this.page.goto('./');
    }

    //Verify homepage Logo visibility 
    async isLogoVisible(): Promise<boolean>{
        return await this.logo.isVisible();
    }

   async searchProduct(productName: string): Promise<void> {
    Logger.info(`Searching for product: ${productName}`);

    await this.header.searchProduct(productName);

    Logger.info(`Search submitted for product: ${productName}`);
    }

      // Get search results count
    async getSearchResultsCount(): Promise<number> {
        return await this.searchResults.count();
    }

}
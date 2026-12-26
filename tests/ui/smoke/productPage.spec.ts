
import { test, expect } from '../../../src/fixtures/test-fixtures';
import { homePageTestData } from '../../../src/test-data/homepage.data';

const { productName } =  homePageTestData.validProduct;

test.describe('OpenCart Product Page Tests', () => {

    test.beforeEach(async ({ homePage }) => {

        await homePage.navigate();
        await homePage.searchProduct(productName);
        await homePage.getProductDetailsPage(productName);

    });
 test('should show product details', { tag: '@smoke' }, async ({ productPage }) => {
        await productPage.verifyProductPageIsDisplayed();
        await expect.soft(productPage.productTitle).toContainText("productName");
        await productPage.verifyProductPriceIsDisplayed();
        await productPage.verifyProductDescriptionIsDisplayed();
    });
});

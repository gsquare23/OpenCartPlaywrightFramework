
import { test, expect } from '../../src/fixtures/test-fixtures';
import { homePageTestData } from '../../src/test-data/homepage.data';

test.describe('OpenCart Product Page Tests', () => {

    test.beforeEach(async ({ homePage }) => {

        await homePage.navigate();
        await homePage.searchProduct(homePageTestData.validProduct.productName);
        await homePage.getProductDetailsPage(homePageTestData.validProduct.productName);

    });

    test('Verify product page is displayed', async ({ page,productPage }) => {
        await productPage.verifyProductPageIsDisplayed();

    });

    test('Verify product title is displayed', async ({ productPage }) => {

        const productTitle = await productPage.getProductTitle();

        expect(productTitle).toContain(homePageTestData.validProduct.productName);

    });

    test('Verify product price is displayed', async ({ productPage }) => {

        await productPage.verifyProductPriceIsDisplayed();

    });

    test('Verify product description is displayed', async ({ productPage }) => {

        await productPage.verifyProductDescriptionIsDisplayed();

    });

});

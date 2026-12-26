import { HeaderComponent } from '../../../src/components/HeaderComponent';
import { test, expect } from '../../../src/fixtures/test-fixtures';
import { homePageTestData } from '../../../src/test-data/homepage.data';


test.describe('OpenCart Homepage smoke tests', () => {

    test.beforeEach(async ({ homePage, basePage }) => {
        await basePage.navigate();
    });

    test('Verify OpenCart homepage loads successfully @smoke', async ({ page, homePage }) => {

        await expect(page).toHaveTitle('Your Store');

        await expect(homePage.header.logo).toBeVisible();
    });

    test('Verify product search functionality @smoke @critical', async ({ page, homePage }) => {

        await homePage.searchProduct(
            homePageTestData.validProduct.productName
        );

        await expect(page).toHaveURL(
            new RegExp(`search=${homePageTestData.validProduct.productName}`)
        );

        await expect(homePage.searchResults.first()).toBeVisible();
    });


    test('Verify user can open a product details page', async ({ page, homePage }) => {

        await homePage.searchProduct(homePageTestData.validProduct.productName);

        await page.locator('.product-thumb').first().locator('a').first().click();

        await expect(page.locator('#content h1')).toBeVisible();

        await expect(page.locator('button#button-cart')).toBeVisible();

    });

});
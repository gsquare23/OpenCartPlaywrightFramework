
import { test, expect } from '@playwright/test';

test.describe('Negative API Tests', () => {

  test('Verify API response for non-existing post', async ({ request }) => {

    const response = await request.get(
      'https://jsonplaceholder.typicode.com/posts/999999'
    );

    expect(response.status()).toBe(404);

  });

});

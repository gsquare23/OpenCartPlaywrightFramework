
import { test, expect } from '@playwright/test';
import { APIClient } from '../../src/api/api-client';

test.describe('DELETE API Tests', () => {

  test('Verify user can delete a post', async ({ request }) => {

    const apiClient = new APIClient(request);

    const response = await apiClient.delete(
      'https://jsonplaceholder.typicode.com/posts/1'
    );

    // Validate status code
    expect(response.status()).toBe(200);

    // JSONPlaceholder returns an empty object
    const responseBody = await response.json();

    expect(responseBody).toEqual({});

  });

});

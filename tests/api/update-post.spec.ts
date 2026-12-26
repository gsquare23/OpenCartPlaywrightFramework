
import { test, expect } from '@playwright/test';
import { APIClient } from '../../src/api/api-client';
import { DataGenerator } from '../../src/utils/data-generator';

test.describe('PUT and PATCH API Tests', () => {

  test('Verify PUT updates a complete post', async ({ request }) => {

    const apiClient = new APIClient(request);

    const requestBody = {
      userId: 1,
      title: `Updated_${DataGenerator.randomString()}`,
      body: 'Updated complete post body'
    };

    const response = await apiClient.put(
      'https://jsonplaceholder.typicode.com/posts/1',
      requestBody
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBe(requestBody.title);
    expect(responseBody.body).toBe(requestBody.body);

  });

  test('Verify PATCH updates only the title', async ({ request }) => {

    const apiClient = new APIClient(request);

    const requestBody = {
      title: `Patched_${DataGenerator.randomString()}`
    };

    const response = await apiClient.patch(
      'https://jsonplaceholder.typicode.com/posts/1',
      requestBody
    );

    expect(response.status()).toBe(200);

    const responseBody = await response.json();

    expect(responseBody.id).toBe(1);
    expect(responseBody.title).toBe(requestBody.title);

  });

});

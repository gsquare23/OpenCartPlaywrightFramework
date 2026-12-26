
import { test, expect } from '@playwright/test';

import { APIClient } from '../../src/api/api-client';
import { postSchema } from '../../src/api/schemas/post.schema';
import { SchemaValidator } from '../../src/api/schema-validator';
test.describe('GET Posts API Tests', () => {

  test('Verify user can retrieve a post @smoke', async ({ request }) => {

    const apiClient = new APIClient(request);

    const response = await apiClient.get(
      'https://jsonplaceholder.typicode.com/posts/1'
    );

    // Validate HTTP status
    expect(response.status()).toBe(200);

    // Validate response headers
    expect(response.headers()['content-type']).toContain('application/json');

    // Read response body
    const responseBody = await response.json();

    SchemaValidator.validate(postSchema, responseBody);

    // Validate response data
    expect(responseBody.id).toBe(1);
    expect(responseBody.userId).toBe(1);
    expect(responseBody.title).toBeTruthy();
    expect(responseBody.body).toBeTruthy();

    console.log('API Response:', responseBody);
  });

});

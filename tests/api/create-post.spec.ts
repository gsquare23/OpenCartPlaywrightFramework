
import { test, expect } from '@playwright/test';

import { APIClient } from '../../src/api/api-client';
import { DataGenerator } from '../../src/utils/data-generator';

test.describe('POST API Tests', () => {

  test('Verify user can create a post', async ({ request }) => {

    const apiClient = new APIClient(request);

    // Generate dynamic test data
    const requestBody = {
      userId: 1,
      title: `Automation_${DataGenerator.randomString()}`,
      body: `Test data_${DataGenerator.randomString()}`
    };

    // Send POST request
    const response = await apiClient.post(
      'https://jsonplaceholder.typicode.com/posts',
      requestBody
    );

    // Validate status code
    expect(response.status()).toBe(201);

    // Read response body
    const responseBody = await response.json();

    // Validate response data
    expect(responseBody.id).toBeTruthy();
    expect(responseBody.userId).toBe(requestBody.userId);
    expect(responseBody.title).toBe(requestBody.title);
    expect(responseBody.body).toBe(requestBody.body);

    console.log('Created Post:', responseBody);

  });

});

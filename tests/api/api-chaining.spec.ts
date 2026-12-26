
import { test, expect } from '@playwright/test';
import { APIClient } from '../../src/api/api-client';
import { DataGenerator } from '../../src/utils/data-generator';

test('Verify API chaining: POST followed by GET', async ({ request }) => {

  const apiClient = new APIClient(request);

  // STEP 1: Create a post
  const requestBody = {
    userId: 1,
    title: `Automation_${DataGenerator.randomString()}`,
    body: 'API chaining test'
  };

  const createResponse = await apiClient.post(
    'https://jsonplaceholder.typicode.com/posts',
    requestBody
  );

  expect(createResponse.status()).toBe(201);

  const createdPost = await createResponse.json();

  // STEP 2: Validate created response
  expect(createdPost.title).toBe(requestBody.title);
  expect(createdPost.body).toBe(requestBody.body);

  console.log('Created Post ID:', createdPost.id);

  // STEP 3: Fetch an existing post
  const getResponse = await apiClient.get(
    'https://jsonplaceholder.typicode.com/posts/1'
  );

  expect(getResponse.status()).toBe(200);

  const fetchedPost = await getResponse.json();

  // STEP 4: Validate fetched response
  expect(fetchedPost.id).toBe(1);
  expect(fetchedPost.userId).toBe(1);

});


import { APIRequestContext } from '@playwright/test';

export class TokenManager {

  private accessToken: string | null = null;
  private expiryTime = 0;

  constructor(
    private readonly request: APIRequestContext
  ) {}

  async getToken(): Promise<string> {

    // Refresh 60 seconds before expiry
    if (
      !this.accessToken ||
      Date.now() >= this.expiryTime - 60_000
    ) {
      await this.generateToken();
    }

    return this.accessToken!;
  }

  private async generateToken(): Promise<void> {

    const response = await this.request.post(
      'https://example.com/api/auth/login',
      {
        data: {
          username: process.env.API_USERNAME,
          password: process.env.API_PASSWORD
        }
      }
    );

    if (!response.ok()) {
      throw new Error(
        `Token generation failed: ${response.status()}`
      );
    }

    const body = await response.json();

    this.accessToken = body.access_token;

    // Example: API returns expires_in in seconds
    this.expiryTime =
      Date.now() + body.expires_in * 1000;
  }
}

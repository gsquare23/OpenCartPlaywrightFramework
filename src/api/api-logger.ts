import { APIResponse } from '@playwright/test';
import { Logger } from '../utils/logger';

export class APILogger {

  static logRequest(
    method: string,
    endpoint: string,
    body?: object
  ): void {

    Logger.info(`API REQUEST: ${method} ${endpoint}`);

    if (body) {
      Logger.debug(
        `Request Body: ${JSON.stringify(body, null, 2)}`
      );
    }
  }

  static async logResponse(
    response: APIResponse
  ): Promise<void> {

    Logger.info(
      `API RESPONSE STATUS: ${response.status()}`
    );

    Logger.info(
      `API RESPONSE URL: ${response.url()}`
    );

    const body = await response.text();

    Logger.debug(`Response Body: ${body}`);
  }
}

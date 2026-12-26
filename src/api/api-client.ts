
import {
  APIRequestContext,
  APIResponse
} from '@playwright/test';
import { APILogger } from './api-logger';
import { Logger } from '../utils/logger';

export class APIClient {

  private defaultHeaders: Record<string, string> = {
    'Content-Type': 'application/json',
    Accept: 'application/json'
  };

  constructor(
    private readonly request: APIRequestContext
  ) {}

  setBearerToken(token: string): void {
    this.defaultHeaders['Authorization'] = `Bearer ${token}`;
  }

  setApiKey(apiKey: string): void {
    this.defaultHeaders['x-api-key'] = apiKey;
  }

  private getHeaders(
    headers: Record<string, string> = {}
  ): Record<string, string> {
    return {
      ...this.defaultHeaders,
      ...headers
    };
  }

  async get(
    endpoint: string,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {

    Logger.info(`GET Request: ${endpoint}`);

    const response = await this.request.get(endpoint, {
      headers: this.getHeaders(headers)
    });

    Logger.info(`GET Status: ${response.status()}`);

    return response;
  }

  async post(
    endpoint: string,
    body: object,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {

    Logger.info(`POST Request: ${endpoint}`);

    const response = await this.request.post(endpoint, {
      data: body,
      headers: this.getHeaders(headers)
    });

    Logger.info(`POST Status: ${response.status()}`);

    return response;
  }

  async put(
    endpoint: string,
    body: object,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {

    Logger.info(`PUT Request: ${endpoint}`);

    const response = await this.request.put(endpoint, {
      data: body,
      headers: this.getHeaders(headers)
    });

    Logger.info(`PUT Status: ${response.status()}`);

    return response;
  }

  async patch(
    endpoint: string,
    body: object,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {

    Logger.info(`PATCH Request: ${endpoint}`);

    const response = await this.request.patch(endpoint, {
      data: body,
      headers: this.getHeaders(headers)
    });

    Logger.info(`PATCH Status: ${response.status()}`);

    return response;
  }

  async delete(
    endpoint: string,
    headers: Record<string, string> = {}
  ): Promise<APIResponse> {

    Logger.info(`DELETE Request: ${endpoint}`);

    const response = await this.request.delete(endpoint, {
      headers: this.getHeaders(headers)
    });

    Logger.info(`DELETE Status: ${response.status()}`);

    return response;
  }
}

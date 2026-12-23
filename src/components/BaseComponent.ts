import { type Page } from '@playwright/test';
import { ErrorHandler } from '../utils/ErrorHandler';

export class BaseComponent {

    protected readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    protected async executeAction<T>(
        operation: string,
        action: () => Promise<T>
    ): Promise<T> {

        try {
            return await action();
        } catch (error: unknown) {
            ErrorHandler.handleError(operation, error);
        }
    }
}
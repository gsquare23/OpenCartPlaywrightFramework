import { request } from '@playwright/test';
import { config } from '../config/environment.config';
import { Logger } from '../utils/logger';

async function globalSetup(): Promise<void> {

    Logger.info(`Starting test execution for: ${config.environment}`);

    const apiContext = await request.newContext();

    try {
        const response = await apiContext.get(config.baseUrl);

        if (!response.ok()) {
            throw new Error(
                `Application health check failed. Status: ${response.status()}`
            );
        }

        Logger.info(
            `Application is reachable. Status: ${response.status()}`
        );

    } finally {
        await apiContext.dispose();
    }
}

export default globalSetup;
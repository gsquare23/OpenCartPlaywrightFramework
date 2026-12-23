import { request } from '@playwright/test';
import { config } from '../config/environment.config';
import { Logger } from '../utils/logger';

async function globalSetup(): Promise<void> {

    Logger.info(`Starting test execution for: ${config.environment}`);

    const apiContext = await request.newContext({
        timeout: 60000
    });

    try {

        let isApplicationAvailable = false;

        for (let attempt = 1; attempt <= 3; attempt++) {

            try {

                Logger.info(`Health check attempt: ${attempt}/3`);

                const response = await apiContext.get(config.baseUrl);

                if (response.ok()) {

                    Logger.info(
                        `Application is reachable. Status: ${response.status()}`
                    );

                    isApplicationAvailable = true;
                    break;
                }

                Logger.warn(
                    `Health check returned status: ${response.status()}`
                );

            } catch (error: unknown) {

                Logger.warn(
                    `Health check attempt ${attempt} failed: ${
                        error instanceof Error ? error.message : String(error)
                    }`
                );
            }
        }

        if (!isApplicationAvailable) {
            throw new Error(
                `Application health check failed after 3 attempts: ${config.baseUrl}`
            );
        }

    } finally {

        await apiContext.dispose();
    }
}

export default globalSetup;

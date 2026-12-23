
import dotenv from 'dotenv';
import path from 'path';

const environment = process.env.ENV || 'qa';

const supportedEnvironments = ['qa', 'staging'];

if (!supportedEnvironments.includes(environment)) {
    throw new Error(
        `Unsupported environment: ${environment}. Supported environments: ${supportedEnvironments.join(', ')}`
    );
}

const envFilePath = path.resolve(
    process.cwd(),
    `.env.${environment}`
);

// Load environment file
const result = dotenv.config({
    path: envFilePath
});

// Validate environment file
if (result.error) {
    throw new Error(
        `Unable to load environment configuration: ${envFilePath}`
    );
}

// Validate BASE_URL
const baseUrl = process.env.BASE_URL;

if (!baseUrl) {
    throw new Error(
        `BASE_URL is missing in ${envFilePath}`
    );
}

// Validate URL format
try {
    const parsedUrl = new URL(baseUrl);

    if (!['http:', 'https:'].includes(parsedUrl.protocol)) {
        throw new Error('Invalid URL protocol');
    }

} catch {
    throw new Error(
        `Invalid BASE_URL configured: ${baseUrl}`
    );
}

// Environment configuration interface
export interface EnvironmentConfig {
    environment: string;
    baseUrl: string;
}

// Export configuration
export const config: EnvironmentConfig = {
    environment,
    baseUrl
};

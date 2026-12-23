import { type Page } from '@playwright/test';
import path from 'path';
import fs from 'fs';

export class ScreenshotUtils {

    private static readonly screenshotDirectory =
        path.resolve(process.cwd(), 'screenshots');

    static async captureScreenshot(
        page: Page,
        screenshotName: string
    ): Promise<string> {

        // Create screenshot directory if it doesn't exist
        await fs.promises.mkdir(this.screenshotDirectory, {
            recursive: true
        });

        // Sanitize screenshot filename
        const sanitizedName = screenshotName
            .replace(/[^a-zA-Z0-9_-]/g, '_');

        // Generate unique filename
        const filePath = path.join(
            this.screenshotDirectory,
            `${sanitizedName}-${Date.now()}.png`
        );

        // Capture full-page screenshot
        await page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }
}

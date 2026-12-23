import {type Page} from '@playwright/test';

import path from 'path';
import fs from 'fs';

export class ScreenshotUtils {

    private static readonly screenshotDirectory =
        path.resolve(process.cwd(), 'screenshots');

    static async captureScreenshot(
        page: Page,
        screenshotName: string
    ): Promise<string> {

        if (!fs.existsSync(this.screenshotDirectory)) {
            fs.mkdirSync(this.screenshotDirectory, {
                recursive: true
            });
        }

        const filePath = path.join(
            this.screenshotDirectory,
            `${screenshotName}-${Date.now()}.png`
        );

        await page.screenshot({
            path: filePath,
            fullPage: true
        });

        return filePath;
    }
}
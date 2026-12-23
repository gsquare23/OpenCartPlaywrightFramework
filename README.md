
# OpenCart Playwright Automation Framework

## 1. Project Overview

Enterprise-oriented UI automation framework built using Playwright and TypeScript.

Application: https://awesomeqa.com/ui/

### Architecture

- Page Object Model (POM)
- Reusable Component Object Model
- Custom Playwright Fixtures
- Environment-based Configuration
- Centralized Logging and Error Handling
- Screenshot and Trace Management
- Cross-browser Execution
- GitHub Actions CI/CD Integration

## 2. Technology Stack

- Playwright
- TypeScript
- Node.js
- dotenv
- cross-env
- Git and GitHub
- GitHub Actions

## 3. Prerequisites

- Node.js 22
- npm
- Git
- Visual Studio Code

## 4. Installation

Clone the repository:

```bash
git clone https://github.com/gsquare23/OpenCartPlaywrightFramework.git
cd OpenCartPlaywrightFramework
```

Install dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

## 5. Environment Configuration

The framework supports QA and staging environments.

Create `.env.qa`:

```env
BASE_URL=https://awesomeqa.com/ui/
ENV=qa
```

Create `.env.staging`:

```env
BASE_URL=https://your-staging-url.com/
ENV=staging
```

Replace the staging URL with your actual application URL.

Environment files are excluded from Git using `.gitignore`.

The `.env.example` file provides the environment variable template.

## 6. Test Execution

Run all tests:

```bash
npm test
```

Run QA tests:

```bash
npm run test:qa
```

Run staging tests:

```bash
npm run test:staging
```

Run smoke tests:

```bash
npm run test:smoke
```

Run critical tests:

```bash
npm run test:critical
```

### Cross-browser Execution

Run Chromium:

```bash
npm run test:chromium
```

Run Firefox:

```bash
npm run test:firefox
```

Run WebKit:

```bash
npm run test:webkit
```

### Debugging

Run tests in headed mode:

```bash
npm run test:headed
```

Run Playwright Inspector:

```bash
npm run test:debug
```

### TypeScript Validation

```bash
npm run typecheck
```

## 7. Reports and Diagnostics

Generate and open the HTML report:

```bash
npm run report
```

The framework is configured with:

- HTML and list reporters
- Screenshots on test failure
- Video recording retained on failure
- Trace recording on first retry
- Failure screenshot attachments through custom fixtures
- Centralized execution logging

## 8. GitHub Actions CI/CD

GitHub Actions is configured to execute UI smoke tests.

Workflow location:

`.github/workflows/playwright.yml`

The workflow:

- Triggers on push and pull requests to main/master.
- Supports manual execution.
- Uses a Chromium, Firefox, and WebKit browser matrix.
- Installs dependencies and required browsers.
- Runs smoke tests independently for each browser.
- Uploads Playwright reports and test results as artifacts.

## 9. Project Structure

```text
src/
├── api/
├── components/
│   ├── BaseComponent.ts
│   └── HeaderComponent.ts
├── config/
│   └── environment.config.ts
├── fixtures/
│   ├── global-setup.ts
│   └── test-fixtures.ts
├── pages/
│   └── HomePage.ts
├── test-data/
│   └── homepage.data.ts
├── types/
└── utils/
    ├── ErrorHandler.ts
    ├── logger.ts
    ├── ScreenshotUtils.ts
    └── WaitUtils.ts

tests/
├── api/
├── database/
├── e2e/
├── regression/
└── smoke/
    └── homepage.spec.ts

.github/
└── workflows/
    └── playwright.yml
```

## 10. Current UI Test Coverage

### Homepage

1. Verify OpenCart homepage loads successfully.
2. Verify product search functionality.

## 11. Future Enhancements

- API automation using Playwright APIRequestContext or REST Assured
- Database validation
- Expanded regression and end-to-end coverage
- Enhanced reporting and diagnostics
- Additional test data management
--
# OpenCart Playwright Automation Framework

## 1. Project Overview

Enterprise-oriented UI automation framework built using Playwright and TypeScript.

Application: https://awesomeqa.com/ui/

Architecture:
- Page Object Model (POM)
- Reusable Component Object Model
- Custom Playwright Fixtures
- Environment-based Configuration
- Centralized Logging and Error Handling
- Screenshot and Trace Management
- Cross-browser Execution
- CI/CD Integration (planned)

## 2. Technology Stack

- Playwright
- TypeScript
- Node.js
- dotenv
- cross-env
- Git and GitHub

## 3. Prerequisites

- Node.js
- npm
- Git
- Visual Studio Code

## 4. Installation

Clone the repository:

```bash
git clone <your-repository-url>
cd OpenCartPlaywrightFramework
```

Install dependencies:

```bash
npm install
```

Install Playwright browsers:

```bash
npx playwright install
```

## 5. Environment Configuration

Create `.env.qa`:

```env
BASE_URL=https://awesomeqa.com/ui/
ENV=qa
```

Create `.env.staging` with your actual staging URL.

Never commit environment secrets.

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

Run TypeScript validation:

```bash
npm run typecheck
```

## 7. Reports

Open the HTML report:

```bash
npm run report
```

Screenshots, videos, and traces are configured for failure diagnostics.

## 8. Project Structure

- `src/config` – Environment configuration
- `src/pages` – Page Object classes
- `src/components` – Reusable UI components
- `src/fixtures` – Custom fixtures and global setup
- `src/utils` – Logging, waits, screenshots, error handling
- `src/test-data` – External test data
- `tests` – UI automation test suites

## 9. Current UI Test Coverage

HomePage:
1. Verify homepage loads successfully.
2. Verify product search functionality.

## 10. Framework Development

Future enhancements:
- GitHub Actions CI/CD
- API automation
- Database integration
- Enhanced reporting and diagnostics
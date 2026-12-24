
pipeline {

    agent any

    tools {
        nodejs 'NodeJS-22'
    }

    options {
        timestamps()
        disableConcurrentBuilds()
        timeout(time: 30, unit: 'MINUTES')
    }

    environment {
        CI = 'true'
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Verify Tools') {
            steps {
                bat 'node --version'
                bat 'npm --version'
                bat 'git --version'
            }
        }

        stage('Install Dependencies') {
            steps {
                bat 'npm ci'
            }
        }

        stage('Configure QA Environment') {
            steps {
                writeFile file: '.env.qa',
                    text: 'BASE_URL=https://awesomeqa.com/ui/\r\nENV=qa\r\n'
            }
        }

        stage('Install Playwright Browsers') {
            steps {
                bat 'npx playwright install'
            }
        }

        stage('TypeScript Validation') {
            steps {
                bat 'npm run typecheck'
            }
        }

        stage('Run UI Smoke Tests') {
            steps {
                bat 'npx playwright test --grep="@critical"'
            }
        }
    }

    post {

        always {
            archiveArtifacts(
                artifacts: 'playwright-report/**, test-results/**',
                allowEmptyArchive: true
            )
        }

        success {
            echo 'Playwright UI automation completed successfully!'
        }

        failure {
            echo 'Playwright UI automation failed. Check the build logs and artifacts.'
        }
    }
}

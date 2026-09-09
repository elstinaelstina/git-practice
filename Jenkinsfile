pipeline {
    agent any
    
    tools {
        nodejs 'node' 
    }
    
    environment {
        // Enforces CI parameters and suppresses external UI windows
        CI = 'true'
    }

    stages {
        stage('Checkout Source Code') {
            steps {
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing framework packages...'
                bat 'npm install'
                echo 'Installing headless browser binaries...'
                // Forces global engine architecture cache setup
                bat 'npx playwright install'
            }
        }
        
        stage('Execute Playwright Tests') {
            steps {
                echo 'Running E2E Automation Suites...'
                // FIX: Added explicit project flag targeting and forced headless baseline execution
                bat 'npx playwright test --project=chromium'
            }
        }
    }

    post {
        always {
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', fingerprint: true, allowEmptyArchive: true
        }
    }
}

pipeline {
    agent any
    
    tools {
        // Keeps your NodeJS configuration active
        nodejs 'node' 
    }
    
    environment {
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
                // FIX: Changed 'sh' to 'bat' for Windows compatibility
                bat 'npm ci'
                echo 'Installing missing headless browser binaries...'
                bat 'npx playwright install'
            }
        }
        
        stage('Execute Playwright Tests') {
            steps {
                echo 'Running E2E Automation Suites...'
                // FIX: Changed 'sh' to 'bat' for Windows compatibility
                bat 'npx playwright test'
            }
        }
    }

    post {
        always {
            // Saves any failure screenshots and reports directly to the Jenkins build card
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', fingerprint: true, allowEmptyArchive: true
        }
    }
}

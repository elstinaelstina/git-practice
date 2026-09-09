pipeline {
    agent any
    
    tools {
        // Tells Jenkins to use Node.js (Make sure 'node' is configured in Jenkins Global Tool Configuration)
        nodejs 'node' 
    }
    
    environment {
        CI = 'true'
    }

    stages {
        stage('Checkout Source Code') {
            steps {
                // Downloads your code from the Git repository
                checkout scm
            }
        }
        
        stage('Install Dependencies') {
            steps {
                echo 'Installing framework packages...'
                sh 'npm ci'
                echo 'Installing headless browsers...'
                sh 'npx playwright install --with-deps'
            }
        }
        
        stage('Execute Playwright Tests') {
            steps {
                echo 'Running E2E Automation Suites...'
                // Runs tests in background headless mode on the server
                sh 'npx playwright test'
            }
        }
    }

    post {
        always {
            // Archives failure screenshots/videos so you can download them from Jenkins
            archiveArtifacts artifacts: 'playwright-report/**, test-results/**', fingerprint: true, allowEmptyArchive: true
        }
    }
}

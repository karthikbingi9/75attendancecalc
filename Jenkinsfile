pipeline {
    agent any

    options {
        skipDefaultCheckout()
        disableConcurrentBuilds()
        timeout(time: 20, unit: 'MINUTES')
        buildDiscarder(logRotator(numToKeepStr: '10'))
    }

    parameters {
        booleanParam(
            name: 'DEPLOY',
            defaultValue: false,
            description: 'Deploy application to Nginx'
        )
    }

    environment {
        CI = 'true'
        DEPLOY_DIR = '/var/www/75attendancecalc'
    }

    stages {

        stage('Checkout') {
            steps {
                git branch: 'main',
                    url: 'https://github.com/karthikbingi9/75attendancecalc.git'
            }
        }

        stage('Check Environment') {
            steps {
                sh '''
                    node --version
                    npm --version
                '''
            }
        }

        stage('Install Dependencies') {
            steps {
                sh '''
                    if [ -f package-lock.json ]; then
                        npm ci
                    else
                        npm install
                    fi
                '''
            }
        }

        stage('Lint') {
            steps {
                sh 'npm run lint'
            }
        }

        stage('Test') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build') {
            steps {
                sh 'npm run build'
            }
        }

        stage('Verify Build') {
            steps {
                sh '''
                    test -s dist/index.html
                    ls -lah dist/
                '''
            }
        }

        stage('Archive Artifacts') {
            steps {
                archiveArtifacts artifacts: 'dist/**/*',
                                 fingerprint: true
            }
        }

        stage('Deploy') {
            when {
                expression { params.DEPLOY }
            }

            steps {
                sh '''
                    test -d "$DEPLOY_DIR"
                    rsync -av --delete dist/ "$DEPLOY_DIR/"
                '''
            }
        }

        stage('Verify Deployment') {
            when {
                expression { params.DEPLOY }
            }

            steps {
                sh '''
                    test -s "$DEPLOY_DIR/index.html"
                    echo "Deployment successful"
                '''
            }
        }
    }

    post {
        success {
            echo '75AttendanceCalc pipeline completed successfully!'
        }

        failure {
            echo 'Pipeline failed. Check the console output.'
        }

        always {
            echo 'Pipeline execution completed.'
        }
    }
}

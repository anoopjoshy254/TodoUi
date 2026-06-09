pipeline {
    agent any

    environment {
        DOCKER_IMAGE = 'todoui:latest'
    }

    stages {
        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install & Test (Angular)') {
            steps {
                // Determine if we are on Windows or Linux
                script {
                    if (isUnix()) {
                        sh 'npm ci'
                        // sh 'npm run test -- --watch=false --browsers=ChromeHeadless'
                    } else {
                        bat 'npm ci'
                        // bat 'npm run test -- --watch=false --browsers=ChromeHeadless'
                    }
                }
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    if (isUnix()) {
                        sh "docker build -t ${DOCKER_IMAGE} ."
                    } else {
                        bat "docker build -t ${DOCKER_IMAGE} ."
                    }
                }
            }
        }
    }
    
    post {
        always {
            cleanWs()
        }
    }
}

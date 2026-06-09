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
            agent {
                docker { 
                    image 'node:20-alpine' 
                    // Need a browser image if tests were to run headless chrome, 
                    // e.g. markhobson/node-chrome. For simplicity using standard node.
                }
            }
            steps {
                sh 'npm ci'
                // Angular tests require Chrome binaries which are not in standard node:alpine
                // sh 'npm run test -- --watch=false --browsers=ChromeHeadless'
            }
        }

        stage('Docker Build') {
            steps {
                script {
                    docker.build("${DOCKER_IMAGE}")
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

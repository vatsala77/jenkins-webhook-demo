
pipeline {
    agent any

    triggers {
        githubPush()
    }

    stages {

        stage('Checkout') {
            steps {
                checkout scm
            }
        }

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                sh 'npm test'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t jenkins-webhook-demo:${BUILD_NUMBER} .'
            }
        }

        stage('Deploy Container') {
            steps {
                sh '''
                    docker rm -f jenkins-webhook-demo || true

                    docker run -d \
                    --name jenkins-webhook-demo \
                    -p 3000:3000 \
                    jenkins-webhook-demo:${BUILD_NUMBER}
                '''
            }
        }
    }
}

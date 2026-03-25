pipeline {
    agent any

    environment {
        IMAGE_NAME = "calcapp"
    }

    stages {

        stage('Install Dependencies') {
            steps {
                sh 'npm install'
            }
        }

        stage('Build Docker Image') {
            steps {
                sh 'docker build -t $IMAGE_NAME .'
            }
        }

        stage('Push to Docker Hub') {
            steps {
                sh '''
                docker tag $IMAGE_NAME surajanagandula/calcapp
                docker push surajanagandula/calcapp
                '''
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                kubectl delete deployment calcapp || true
                kubectl create deployment calcapp --image=surajanagandula/calcapp
                '''
            }
        }

        stage('Expose Service') {
            steps {
                sh '''
                kubectl expose deployment calcapp --type=NodePort --port=3000 || true
                '''
            }
        }
    }
}

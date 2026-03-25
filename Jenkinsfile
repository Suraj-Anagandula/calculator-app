pipeline {
    agent any

    environment {
        IMAGE_NAME = "calcapp"
    }

    stages {

        stage('Clone Code') {
            steps {
                git 'https://github.com/Suraj-Anagandula/your-repo.git'
            }
        }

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
                docker tag $IMAGE_NAME your-dockerhub-username/calcapp
                docker push your-dockerhub-username/calcapp
                '''
            }
        }

        stage('Deploy to Kubernetes') {
            steps {
                sh '''
                kubectl delete deployment calcapp || true
                kubectl create deployment calcapp --image=your-dockerhub-username/calcapp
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

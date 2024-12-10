pipeline {
    agent any

    stages {
        stage('Clone Repository') {
            steps {
                // Clones the Angular repository from GitHub to the Jenkins workspace
                git branch: 'main', url: 'https://github.com/devloperHicham/moraja3ati_frontend.git'
            }
        }

        stage('Install Dependencies') {
            steps {
                // Installs Angular dependencies using npm
                sh 'npm install'
            }
        }

        stage('Run Tests') {
            steps {
                // Runs Angular tests in headless mode
                sh 'ng test --watch=false --browsers=ChromeHeadless'
            }
        }

        stage('Build for Production') {
            steps {
                // Builds the Angular project for production, creating the dist/ folder
                sh 'ng build --prod'
            }
        }

        stage('Archive Build Artifacts') {
            steps {
                // Archives the dist/ folder so that the build artifacts are available
                archiveArtifacts artifacts: 'dist/**/*', allowEmptyArchive: false
            }
        }
    }

    post {
        success {
            // Displays a success message in Jenkins if all stages are completed successfully
            echo 'Angular frontend build and test pipeline succeeded!'
        }
        failure {
            // Displays an error message if any stage fails
            echo 'Angular frontend pipeline failed. Check the logs for details.'
        }
    }
}

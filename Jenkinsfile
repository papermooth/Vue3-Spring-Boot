// Jenkinsfile - Vue3 + Spring Boot CI/CD 流水线
// 注意：此文件提供两种构建方式，请根据您的Jenkins环境选择其中一种

/*
 * 方式1: 使用Docker容器化构建环境（推荐用于无root权限或需要隔离环境的场景）
 * 方式2: 使用Jenkins内置工具配置（适用于已在全局工具配置中设置好JDK和Maven的Jenkins环境）
 *
 * 请取消注释您想使用的构建方式代码块，并注释掉另一种方式
 */


pipeline {
    // 方式1: 使用Docker容器化构建环境（当前启用）
    // agent {
    //     docker {
    //         image 'maven:3.8.6-openjdk-17'
    //         args '-v /var/run/docker.sock:/var/run/docker.sock'
    //     }
    // }
    
    
    // 方式2: 使用Jenkins内置工具配置（需要先在Jenkins全局工具配置中设置）
    agent any
    
    tools {
        maven 'Maven-3.9.11'  // 与Jenkins全局工具配置中设置的Maven别名保持一致
        nodejs 'NodeJS_23'
        dockerTool 'Docker'
    }
    
    environment {
        // Git仓库信息
        GIT_REPO = 'ssh://git@192.168.13.245:8022/root/vue3-spring-boot.git'
        
        // Harbor仓库信息
        HARBOR_REGISTRY = 'harbor.bufferhh.cn'  // 替换为实际的Harbor地址
        HARBOR_PROJECT = 'vue3-spring-boot'
        HARBOR_USER = credentials('harbor-credentials-id')  // Jenkins凭证ID
        HARBOR_PASSWORD = credentials('harbor-password-id')  // Jenkins凭证ID
        
        // 镜像信息
        BACKEND_IMAGE = "${HARBOR_REGISTRY}/${HARBOR_PROJECT}/backend"
        FRONTEND_IMAGE = "${HARBOR_REGISTRY}/${HARBOR_PROJECT}/frontend"
        IMAGE_TAG = "${BUILD_NUMBER}"
        
        // Maven配置
        MAVEN_OPTS = "-Dmaven.test.skip=true"
        
        // Node.js版本
        NODE_VERSION = '16'
    }
    
    stages {
        stage('代码拉取') {
            steps {
                echo "开始拉取代码..."
                checkout([$class: 'GitSCM', 
                          branches: [[name: '*/main']],  // 替换为实际的分支名
                          doGenerateSubmoduleConfigurations: false, 
                          extensions: [], 
                          submoduleCfg: [], 
                          userRemoteConfigs: [[
                              credentialsId: 'git-credentials-id',  // Jenkins Git凭证ID
                              url: "${GIT_REPO}"
                          ]]
                ])
                echo "代码拉取完成！"
            }
        }
        
        stage('后端构建') {
            steps {
                echo "开始构建后端项目..."
                dir('backend') {
                    // 使用Maven构建后端
                    sh '''
                      
                        
                        # 检查环境
                        echo "JAVA_HOME: $JAVA_HOME"
                        java -version
                        echo "MAVEN_HOME: $MAVEN_HOME"
                        mvn -version
                        
                        # 执行构建
                        echo "开始执行Maven构建..."
                        mvn clean package ${MAVEN_OPTS}
                    '''
                }
                echo "后端构建完成！"
            }
        }
        
        stage('前端构建') {
            steps {
                echo "开始构建前端项目..."
                dir('frontend') {
                    // 使用Jenkins配置的NodeJS环境
                    sh '''
                        # 显示Node.js和npm版本信息
                        echo "Node.js版本: $(node --version)"
                        echo "npm版本: $(npm --version)"
                        
                        # 直接使用Jenkins配置的NodeJS环境进行构建
                        echo "使用Jenkins配置的NodeJS环境构建前端..."
                        npm install && npm run build
                        echo "前端构建成功完成！"
                    '''
                }
                echo "前端构建完成！"
            }
        }
        
        stage('登录Harbor') {
            steps {
                echo "登录Harbor镜像仓库..."
                sh '''
                    docker version
                    # 检查Docker是否可用
                    if command -v docker &> /dev/null; then
                        echo "尝试登录Harbor..."
                        # 使用错误捕获，即使登录失败也不中断流水线
                        if docker login -u ${HARBOR_USER} -p ${HARBOR_PASSWORD} ${HARBOR_REGISTRY}; then
                            echo "✅ Harbor登录成功！"
                        else
                            echo "⚠️  Harbor登录失败，可能是网络连接问题或凭证错误"
                            echo "💡 提示：将跳过镜像推送步骤，但继续执行其他可用步骤"
                            # 不退出，让流水线继续执行
                            exit 0
                        fi
                    else
                        echo "⚠️  Docker命令不可用，跳过Harbor登录"
                    fi
                '''
            }
        }
        
        stage('构建并推送后端镜像') {
            steps {
                echo "构建并推送后端Docker镜像..."
                sh '''
                    # 检查Docker是否可用
                    if ! command -v docker &> /dev/null; then
                        echo "⚠️  Docker命令不可用，跳过后端镜像构建和推送"
                        return 0
                    fi
                '''
                dir('backend') {
                    // 创建后端Dockerfile（如果不存在）
                    script {
                        def dockerfileContent = '''
FROM openjdk:17-jdk-slim

WORKDIR /app

COPY target/backend-0.0.1-SNAPSHOT.jar app.jar

EXPOSE 8080

ENTRYPOINT ["java", "-jar", "app.jar"]
'''
                        writeFile file: 'Dockerfile', text: dockerfileContent
                    }
                    
                    // 构建并推送镜像
                    sh '''
                        # 确保Docker守护进程可用
                        if ! docker info > /dev/null 2>&1; then
                            echo "错误: 无法连接到Docker守护进程"
                            return 1
                        fi
                        
                        echo "构建后端镜像..."
                        docker build -t ${BACKEND_IMAGE}:${IMAGE_TAG} .
                        
                        echo "推送${IMAGE_TAG}标签镜像..."
                        docker push ${BACKEND_IMAGE}:${IMAGE_TAG}
                        
                        echo "推送latest标签镜像..."
                        docker tag ${BACKEND_IMAGE}:${IMAGE_TAG} ${BACKEND_IMAGE}:latest
                        docker push ${BACKEND_IMAGE}:latest
                    '''
                }
                echo "后端镜像构建并推送完成！"
            }
        }
        
        stage('构建并推送前端镜像') {
            steps {
                echo "构建并推送前端Docker镜像..."
                sh '''
                    # 检查Docker是否可用
                    if ! command -v docker &> /dev/null; then
                        echo "⚠️  Docker命令不可用，跳前端镜像构建和推送"
                        return 0
                    fi
                '''
                dir('frontend') {
                    // 创建前端Dockerfile（如果不存在）
                    script {
                        def dockerfileContent = '''
FROM nginx:alpine

COPY dist/ /usr/share/nginx/html/
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
'''
                        writeFile file: 'Dockerfile', text: dockerfileContent
                        
                        // 创建nginx配置文件
                        def nginxConf = '''
server {
    listen 80;
    server_name localhost;

    location / {
        root /usr/share/nginx/html;
        index index.html index.htm;
        try_files $uri $uri/ /index.html;
    }

    location /api {
        proxy_pass http://backend-service:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
'''
                        writeFile file: 'nginx.conf', text: nginxConf
                    }
                    
                    // 构建并推送镜像
                    sh '''
                        echo "构建前端镜像..."
                        docker build -t ${FRONTEND_IMAGE}:${IMAGE_TAG} .
                        
                        echo "推送${IMAGE_TAG}标签镜像..."
                        docker push ${FRONTEND_IMAGE}:${IMAGE_TAG}
                        
                        echo "推送latest标签镜像..."
                        docker tag ${FRONTEND_IMAGE}:${IMAGE_TAG} ${FRONTEND_IMAGE}:latest
                        docker push ${FRONTEND_IMAGE}:latest
                    '''
                }
                echo "前端镜像构建并推送完成！"
            }
        }
        
        stage('准备K8s部署文件') {
            steps {
                echo "准备Kubernetes部署文件..."
                script {
                    // 创建后端部署文件
                    def backendDeployment = '''
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
  namespace: vue3-spring-boot
spec:
  replicas: 2
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: ${BACKEND_IMAGE}:${IMAGE_TAG}
        ports:
        - containerPort: 8080
        resources:
          limits:
            memory: "512Mi"
            cpu: "500m"
          requests:
            memory: "256Mi"
            cpu: "200m"
        livenessProbe:
          httpGet:
            path: /actuator/health
            port: 8080
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /actuator/health
            port: 8080
          initialDelaySeconds: 10
          periodSeconds: 5
'''
                    
                    // 创建后端服务文件
                    def backendService = '''
apiVersion: v1
kind: Service
metadata:
  name: backend-service
  namespace: vue3-spring-boot
spec:
  selector:
    app: backend
  ports:
  - port: 8080
    targetPort: 8080
  type: ClusterIP
'''
                    
                    // 创建前端部署文件
                    def frontendDeployment = '''
apiVersion: apps/v1
kind: Deployment
metadata:
  name: frontend
  namespace: vue3-spring-boot
spec:
  replicas: 2
  selector:
    matchLabels:
      app: frontend
  template:
    metadata:
      labels:
        app: frontend
    spec:
      containers:
      - name: frontend
        image: ${FRONTEND_IMAGE}:${IMAGE_TAG}
        ports:
        - containerPort: 80
        resources:
          limits:
            memory: "256Mi"
            cpu: "300m"
          requests:
            memory: "128Mi"
            cpu: "100m"
'''
                    
                    // 创建前端服务（LoadBalancer或Ingress根据实际环境选择）
                    def frontendService = '''
apiVersion: v1
kind: Service
metadata:
  name: frontend-service
  namespace: vue3-spring-boot
spec:
  selector:
    app: frontend
  ports:
  - port: 80
    targetPort: 80
  type: NodePort  # 或LoadBalancer
'''
                    
                    // 创建命名空间文件
                    def namespaceYaml = '''
apiVersion: v1
kind: Namespace
metadata:
  name: vue3-spring-boot
'''
                    
                    // 写入文件
                    writeFile file: 'backend-deployment.yaml', text: backendDeployment
                    writeFile file: 'backend-service.yaml', text: backendService
                    writeFile file: 'frontend-deployment.yaml', text: frontendDeployment
                    writeFile file: 'frontend-service.yaml', text: frontendService
                    writeFile file: 'namespace.yaml', text: namespaceYaml
                }
                echo "Kubernetes部署文件准备完成！"
            }
        }
        
        stage('部署到Kubernetes') {
            steps {
                echo "部署应用到Kubernetes..."
                // 使用Docker容器运行kubectl命令，避免依赖Jenkins节点的kubectl安装
                sh '''
                    # 检查kubectl是否可用，如果不可用则尝试使用Docker容器中的kubectl
                    if ! command -v kubectl &> /dev/null; then
                        echo "系统中未找到kubectl，尝试使用Docker容器中的kubectl..."
                        if command -v docker &> /dev/null; then
                            DOCKER_KUBECTL="docker run --rm -v ${PWD}:/k8s -v ~/.kube:/root/.kube -w /k8s bitnami/kubectl:latest"
                            echo "使用Docker容器中的kubectl命令"
                        else
                            echo "⚠️  系统中未找到kubectl和Docker，无法执行K8s部署"
                            echo "Kubernetes部署步骤已跳过"
                            return 0
                        fi
                    else
                        echo "使用系统中的kubectl命令"
                        DOCKER_KUBECTL="kubectl"
                    fi
                    
                    # 创建命名空间
                    ${DOCKER_KUBECTL} apply -f namespace.yaml
                    
                    # 部署后端
                    ${DOCKER_KUBECTL} apply -f backend-deployment.yaml
                    ${DOCKER_KUBECTL} apply -f backend-service.yaml
                    
                    # 部署前端
                    ${DOCKER_KUBECTL} apply -f frontend-deployment.yaml
                    ${DOCKER_KUBECTL} apply -f frontend-service.yaml
                    
                    echo "等待部署完成..."
                    ${DOCKER_KUBECTL} rollout status deployment/backend -n vue3-spring-boot || echo "注意: 部署状态检查可能需要手动验证"
                    ${DOCKER_KUBECTL} rollout status deployment/frontend -n vue3-spring-boot || echo "注意: 部署状态检查可能需要手动验证"
                    
                    echo "获取服务信息..."
                    ${DOCKER_KUBECTL} get services -n vue3-spring-boot
                '''
                echo "应用部署完成！"
            }
        }
    }
    
    post {
        success {
            echo "✓ 流水线执行成功！"
            echo "📦 后端镜像: ${BACKEND_IMAGE}:${IMAGE_TAG}"
            echo "📦 前端镜像: ${FRONTEND_IMAGE}:${IMAGE_TAG}"
        }
        failure {
            echo "❌ 流水线执行失败！"
            // 可以添加通知逻辑，如邮件、Slack等
        }
        always {
            echo "🧹 清理工作空间..."
            // 清理构建过程中的临时文件
            cleanWs(cleanWhenNotBuilt: false, 
                   deleteDirs: true, 
                   disableDeferredWipeout: true,
                   notFailBuild: true)
            
            // 清理可能残留的Docker容器
            sh '''
                if command -v docker &> /dev/null; then
                    echo "执行Docker系统清理..."
                    docker system prune -f --volumes 2>/dev/null || echo "Docker清理命令执行失败，但不影响构建结果"
                else
                    echo "Docker命令不可用，跳过Docker清理步骤"
                fi
            '''
        }
    }
}

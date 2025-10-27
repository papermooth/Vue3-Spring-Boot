# Vue 3 + Spring Boot 示例应用

这是一个完整的前后端分离应用示例，使用 Vue 3 作为前端框架，Spring Boot 作为后端框架，实现了用户管理系统的核心功能。本项目采用现代 Web 开发最佳实践，支持快速开发和部署。

## 项目结构

```
java/
├── backend/            # Spring Boot 后端项目
│   ├── src/            # 后端源代码
│   │   ├── main/java/com/example/demo/  # Java 代码
│   │   │   ├── BackendApplication.java  # 应用程序入口
│   │   │   ├── controller/              # 控制器
│   │   │   ├── model/                   # 实体类
│   │   │   ├── repository/              # 数据访问层
│   │   │   └── service/                 # 业务逻辑层
│   │   └── main/resources/              # 配置文件
│   └── pom.xml          # Maven 配置文件
├── frontend/           # Vue 3 前端项目
│   ├── src/            # 前端源代码
│   │   ├── assets/     # 静态资源
│   │   ├── components/ # Vue 组件
│   │   ├── views/      # 页面视图
│   │   ├── router/     # 路由配置
│   │   ├── App.vue     # 根组件
│   │   └── main.js     # 入口文件
│   ├── package.json    # NPM 配置文件
│   ├── vite.config.js  # Vite 配置文件
│   └── index.html      # HTML 入口
├── Jenkinsfile         # CI/CD 流水线配置
└── README.md           # 项目说明
```

## 功能特性

- 完整的用户管理 CRUD 操作（创建、读取、更新、删除）
- 符合 RESTful 规范的 API 设计
- 前后端分离架构，实现关注点分离
- 集成 H2 内存数据库，便于开发和测试
- 错误处理和数据验证
- 热重载支持，提升开发效率

## 技术栈

### 前端
- **Vue 3** - 渐进式 JavaScript 框架
- **Vue Router** - 官方路由管理器
- **Axios** - HTTP 客户端，用于前后端通信
- **Vite** - 下一代前端构建工具
- **Pinia** - 状态管理库（可选）

### 后端
- **Spring Boot 3.1.0** - 简化的 Spring 应用开发框架
- **Spring Data JPA** - 数据访问层抽象框架
- **H2 数据库** - 轻量级内存数据库，适用于开发环境
- **Spring Web** - 提供 RESTful API 支持
- **Spring Validation** - 请求参数验证

## 运行项目

### 运行后端服务

1. **环境要求**：确保已安装 JDK 17 或更高版本
2. **构建项目**：进入 backend 目录并构建

```bash
cd backend
mvn clean install -DskipTests
```

3. **运行服务**：使用以下命令启动后端服务（使用指定端口）

```bash
java -jar target/backend-0.0.1-SNAPSHOT.jar --server.port=10088
```

**注意**：当前配置使用 10088 端口。如有端口冲突，可修改端口号，但需同步更新前端代理配置。

后端服务成功启动后将运行在 http://localhost:10088

### 运行前端服务

1. **环境要求**：确保已安装 Node.js 16+ 和 npm 8+
2. **安装依赖**：进入 frontend 目录并安装依赖

```bash
cd frontend
npm install
```

3. **运行开发服务器**：

```bash
npm run dev -- --port=3000
```

前端服务将在 http://localhost:3000 启动。

### 代理配置说明

前端通过 Vite 的代理功能连接后端 API：

```javascript
// vite.config.js
server: {
  proxy: {
    '/api': {
      target: 'http://localhost:10088',
      changeOrigin: true
    }
  }
}
```

如需修改后端端口，请同步更新 `vite.config.js` 中的代理配置。

## API 端点

### 用户管理 API 详细说明

#### 1. 获取用户列表

**请求**
- 方法：`GET`
- 端点：`/api/users`
- 查询参数：
  - `name` (可选)：按用户名模糊搜索
  - `page` (可选)：页码，从1开始，默认为1
  - `size` (可选)：每页条数，默认为20
  - `sort` (可选)：排序字段，默认为`id`
  - `order` (可选)：排序方向，`asc`或`desc`，默认为`asc`

**成功响应 (200 OK)**
```json
{
  "content": [
    {
      "id": 1,
      "name": "张三",
      "email": "zhangsan@example.com"
    },
    {
      "id": 2,
      "name": "李四",
      "email": "lisi@example.com"
    }
  ],
  "pageable": {
    "pageNumber": 0,
    "pageSize": 20,
    "sort": {
      "empty": false,
      "sorted": true,
      "unsorted": false
    },
    "offset": 0,
    "unpaged": false,
    "paged": true
  },
  "totalPages": 1,
  "totalElements": 2,
  "last": true,
  "size": 20,
  "number": 0,
  "sort": {
    "empty": false,
    "sorted": true,
    "unsorted": false
  },
  "numberOfElements": 2,
  "first": true,
  "empty": false
}
```

**示例**
```bash
# 获取所有用户
curl http://localhost:10088/api/users

# 分页查询
curl http://localhost:10088/api/users?page=1&size=10

# 按名称搜索
curl http://localhost:10088/api/users?name=张
```

#### 2. 根据ID获取用户

**请求**
- 方法：`GET`
- 端点：`/api/users/{id}`
- 路径参数：
  - `id` (必需)：用户ID

**成功响应 (200 OK)**
```json
{
  "id": 1,
  "name": "张三",
  "email": "zhangsan@example.com"
}
```

**错误响应**
- **404 Not Found**：用户不存在
  ```json
  {
    "status": "error",
    "message": "User not found",
    "error": "Not Found"
  }
  ```

**示例**
```bash
# 获取ID为1的用户
curl http://localhost:10088/api/users/1
```

#### 3. 创建新用户

**请求**
- 方法：`POST`
- 端点：`/api/users`
- 请求体 (JSON)：
  ```json
  {
    "name": "张三",
    "email": "zhangsan@example.com"
  }
  ```
- 验证规则：
  - `name`：必填，长度1-255字符
  - `email`：必填，有效的电子邮件格式，且唯一

**成功响应 (201 Created)**
```json
{
  "id": 1,
  "name": "张三",
  "email": "zhangsan@example.com"
}
```

**错误响应**
- **400 Bad Request**：请求参数错误
  ```json
  {
    "status": "error",
    "message": "Validation failed",
    "errors": [
      {
        "field": "email",
        "message": "Email should be valid"
      }
    ]
  }
  ```
- **409 Conflict**：邮箱已存在
  ```json
  {
    "status": "error",
    "message": "Email already exists",
    "error": "Conflict"
  }
  ```

**示例**
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"name":"张三","email":"zhangsan@example.com"}' \
  http://localhost:10088/api/users
```

#### 4. 更新用户信息

**请求**
- 方法：`PUT`
- 端点：`/api/users/{id}`
- 路径参数：
  - `id` (必需)：用户ID
- 请求体 (JSON)：
  ```json
  {
    "name": "张三",
    "email": "newemail@example.com"
  }
  ```
- 验证规则：
  - `name`：必填，长度1-255字符
  - `email`：必填，有效的电子邮件格式，且唯一

**成功响应 (200 OK)**
```json
{
  "id": 1,
  "name": "张三",
  "email": "newemail@example.com"
}
```

**错误响应**
- **400 Bad Request**：请求参数错误
- **404 Not Found**：用户不存在
- **409 Conflict**：邮箱已被其他用户使用

**示例**
```bash
curl -X PUT \
  -H "Content-Type: application/json" \
  -d '{"name":"张三","email":"newemail@example.com"}' \
  http://localhost:10088/api/users/1
```

#### 5. 删除用户

**请求**
- 方法：`DELETE`
- 端点：`/api/users/{id}`
- 路径参数：
  - `id` (必需)：用户ID

**成功响应 (200 OK)**
```json
{
  "status": "success",
  "message": "User deleted successfully",
  "deletedId": 1
}
```

**错误响应**
- **404 Not Found**：用户不存在
  ```json
  {
    "status": "error",
    "message": "User not found",
    "error": "Not Found"
  }
  ```
- **400 Bad Request**：删除失败（如用户有相关依赖资源）
  ```json
  {
    "status": "error",
    "message": "Cannot delete user with related resources",
    "error": "Bad Request"
  }
  ```

**示例**
```bash
curl -X DELETE http://localhost:10088/api/users/1
```

### 通用错误响应格式

所有API端点在出错时遵循以下错误响应格式：

```json
{
  "status": "error",
  "message": "错误描述信息",
  "error": "错误类型",
  "timestamp": "2024-01-01T12:00:00Z",
  "path": "/api/users",
  "errors": [
    {
      "field": "字段名（可选）",
      "message": "字段错误信息（可选）"
    }
  ]
}
```

### 状态码说明

| 状态码 | 描述 | 适用场景 |
|--------|------|----------|
| 200 OK | 请求成功 | GET、PUT、DELETE 成功 |
| 201 Created | 资源创建成功 | POST 成功 |
| 204 No Content | 请求成功但无内容返回 | 部分 DELETE 操作 |
| 400 Bad Request | 请求参数错误 | 验证失败、参数格式错误 |
| 401 Unauthorized | 未授权 | 需要认证但未提供 |
| 403 Forbidden | 禁止访问 | 没有足够权限 |
| 404 Not Found | 资源不存在 | 请求的资源不存在 |
| 409 Conflict | 资源冲突 | 例如邮箱重复 |
| 500 Internal Server Error | 服务器内部错误 | 服务器处理异常 |

## 数据库配置

### H2 数据库配置

开发环境使用 H2 内存数据库，配置如下：

- **访问地址**：http://localhost:10088/h2-console
- **用户名**: sa
- **密码**: (空)
- **JDBC URL**: jdbc:h2:mem:testdb

### 数据模型

用户表 (`users`) 结构：

| 字段名 | 数据类型 | 约束 | 描述 |
|--------|----------|------|------|
| id | BIGINT | PRIMARY KEY | 用户ID |
| name | VARCHAR(255) | NOT NULL | 用户名 |
| email | VARCHAR(255) | NOT NULL, UNIQUE | 电子邮箱 |

## 开发指南

### 后端开发注意事项

1. **实体类配置**
   - User 实体类使用 `@Table(name = "users")` 注解明确指定表名，避免与数据库关键字冲突
   - 使用 JPA 注解定义实体关系和约束

2. **常见问题排查**
   - 端口冲突：修改启动参数中的 `--server.port` 值
   - 数据库表名冲突：确保实体类使用 `@Table` 注解指定非关键字表名
   - 前后端通信：检查代理配置和 API 路径

### 前端开发注意事项

1. **组件开发**
   - 遵循 Vue 3 组合式 API 最佳实践
   - 使用 TypeScript 提高代码质量（可选）

2. **API 调用**
   - 使用 Axios 拦截器统一处理请求和响应
   - 实现错误处理和加载状态管理

## 项目维护

### 构建生产版本

#### 前端构建

```bash
cd frontend
npm run build
```

构建结果将输出到 `dist` 目录。

#### 后端构建

```bash
cd backend
mvn clean package
```

构建的 jar 文件将位于 `target` 目录。

### 部署说明

1. **独立部署**
   - 后端：直接运行 jar 文件
   - 前端：部署到 Nginx 等静态服务器

2. **Docker 部署（建议）**
   - 后端：使用 Spring Boot 官方 Docker 镜像
   - 前端：使用 Nginx 镜像
   - 使用 Docker Compose 编排服务

### 常见问题

1. **端口冲突**：如果遇到端口被占用的情况，可以修改端口号重新启动服务。
2. **数据库连接失败**：检查 H2 数据库配置是否正确。
3. **前后端跨域问题**：确保前端代理配置正确指向后端服务地址。

## CI/CD 自动化部署

本项目包含完整的 CI/CD 流水线配置（Jenkinsfile），支持自动化构建、测试、打包和部署。

### Jenkinsfile 功能

- **代码拉取**：从 Git 仓库拉取最新代码
- **后端构建**：使用 Maven 构建 Spring Boot 应用
- **前端构建**：使用 npm 构建 Vue 3 应用
- **Docker 镜像构建**：为前后端分别创建 Docker 镜像
- **Harbor 镜像推送**：将构建好的镜像推送到 Harbor 仓库
- **Kubernetes 部署**：自动部署应用到 Kubernetes 集群

### Jenkins 配置要求

1. **必需插件**：
   - Git Plugin
   - Pipeline Plugin
   - Docker Pipeline
   - Kubernetes CLI

2. **凭证配置**：
   在 Jenkins 2.516.2 中，按照以下步骤设置所需凭证：
   
   **A. Git 凭证设置（ID: `git-credentials-id`）**
   1. 登录 Jenkins 管理界面
   2. 点击左侧导航栏中的「凭证」
   3. 选择「系统」→「全局凭证」→「添加凭证」
   4. 选择凭证类型为「SSH Username with private key」
   5. 在「Username」字段中输入 Git 用户名（通常为 `git`）
   6. 选择「Enter directly」并点击「Add」按钮，粘贴您的 SSH 私钥内容
   7. 在「ID」字段中输入 `git-credentials-id`（必须与 Jenkinsfile 中使用的 ID 一致）
   8. 点击「OK」保存凭证
   
   **B. Harbor 凭证设置**
   
   **B.1 Harbor 用户名凭证（ID: `harbor-credentials-id`）**
   1. 点击左侧导航栏中的「凭证」→「系统」→「全局凭证」→「添加凭证」
   2. 选择凭证类型为「Secret text」
   3. 在「Secret」字段中输入 Harbor 用户名
   4. 在「ID」字段中输入 `harbor-credentials-id`
   5. 添加适当的描述（如「Harbor 用户名」）
   6. 点击「OK」保存凭证
   
   **B.2 Harbor 密码凭证（ID: `harbor-password-id`）**
   1. 重复上述步骤，再次点击「添加凭证」
   2. 选择凭证类型为「Secret text」
   3. 在「Secret」字段中输入 Harbor 密码
   4. 在「ID」字段中输入 `harbor-password-id`
   5. 添加适当的描述（如「Harbor 密码」）
   6. 点击「OK」保存凭证
   
   **注意事项**：
   - 确保凭证 ID 与 Jenkinsfile 中指定的完全一致
   - 对于 Harbor 凭证，也可以使用「Username with password」类型，只需在 Jenkinsfile 中相应调整凭证引用方式
   - 确保凭证权限设置正确，Jenkins 节点需要能够访问这些凭证

3. **工具配置**：
   在 Jenkins 2.516.2 中，按照以下步骤配置所需工具。根据提供的 Jenkins 全局工具配置界面截图，我们特别关注 JDK、Maven、Docker 和 Git 的正确配置：
   
   **A. JDK 配置**
   1. 登录 Jenkins 管理界面
   2. 点击左侧导航栏中的「系统管理」→「全局工具配置」
   3. 找到「JDK 安装」部分，点击「新增 JDK」
   4. 注意：根据您的 Jenkins 环境，有两种配置方式：
      - **本地安装方式**：取消勾选「自动安装」选项，在「JAVA_HOME」字段中输入已安装的 JDK 17 路径
      - **自动安装方式**：勾选「自动安装」选项，点击「新增安装」选择合适的 JDK 17 版本
   5. 在「别名」字段中输入 `JDK-17`（或其他有意义的名称）
   6. 注意：如果收到路径不存在的错误提示（如 `/usr/lib/jvm/java-17-openjdk`），请检查实际的 JDK 安装路径
   7. 点击「保存」或「应用」
   
   **B. Maven 配置**
   1. 在「全局工具配置」页面中找到「Maven 安装」部分
   2. 点击「新增 Maven」
   3. 在「Name」字段中输入 `Maven-3.9.11`（或其他有意义的名称）
   4. 勾选「自动安装」选项
   5. 选择「从 Apache 安装」
   6. 在「版本」下拉菜单中选择 `3.9.11`（根据您的需求选择合适的版本）
   7. 在「默认 settings 提供」和「默认全局 settings 提供」部分，您可以选择：
      - 勾选「使用默认 Maven 设置」以使用 Maven 的默认配置
      - 或指定自定义的 settings.xml 文件路径
   8. 点击「保存」或「应用」
   
   **C. Docker 配置**
   1. 在「全局工具配置」页面中找到「Docker 安装」部分
   2. 点击「新增 Docker」
   3. 在「Name」字段中输入 `Docker`（或其他有意义的名称）
   4. 取消勾选「自动安装」选项（因为 Docker 通常已安装在主机上）
   5. 在「Installation root」字段中输入 Docker 的安装路径（通常为空，Jenkins 会自动查找 PATH 中的 docker 命令）
   6. 点击「保存」或「应用」
   
   **D. Git 配置**
   1. 在「全局工具配置」页面中找到「Git installations」部分
   2. 系统通常会预配置一个名为「Default」的 Git 安装
   3. 确保「Path to Git executable」设置为 `git`（Jenkins 会在 PATH 中查找）
   4. 如需添加新的 Git 配置，点击「Add Git」按钮
   5. 点击「保存」或「应用」
   
   **配置完成后，在 Jenkinsfile 中引用这些工具**：
   ```groovy
   pipeline {
       agent any
       
       tools {
           maven 'Maven-3.9.11'  // 使用您配置的 Maven 别名
           jdk 'JDK-17'          // 使用您配置的 JDK 别名
       }
       
       // 其余 pipeline 配置...
   }
   ```
   
   **Jenkinsfile 构建方式选择说明**：
   Jenkinsfile 提供了两种构建方式，您需要根据您的环境取消注释相应的代码块：
   
   1. **方式1: Docker容器化构建环境**（适用于无root权限或需要隔离环境的场景）
      ```groovy
      // 取消注释以下代码块以使用Docker容器化构建环境
      agent {
          docker {
              image 'maven:3.8.6-openjdk-17'
              args '-v /var/run/docker.sock:/var/run/docker.sock'
          }
      }
      ```
   
   2. **方式2: Jenkins内置工具配置**（适用于已在全局工具配置中设置好JDK、Maven、NodeJS和Docker的环境）
      ```groovy
      // 取消注释以下代码块以使用Jenkins内置工具
      agent any
      
      tools {
          maven 'Maven-3.9.11'  // 与全局工具配置中的Maven别名一致
          jdk 'JDK-17'          // 与全局工具配置中的JDK别名一致
          nodejs 'NodeJS_23'    // 与全局工具配置中的NodeJS别名一致
          dockerTool 'Docker'   // 与全局工具配置中的Docker别名一致
      }
      ```
   
   **工具配置验证方法**：
   要验证工具配置是否成功，您可以创建一个简单的测试任务，在构建步骤中添加以下命令：
   
   1. 验证JDK配置：
      ```bash
      echo "JAVA_HOME: $JAVA_HOME"
      java -version
      ```
   
   2. 验证Maven配置：
      ```bash
      echo "MAVEN_HOME: $MAVEN_HOME"
      mvn -version
      ```
   
   3. 验证Git配置：
      ```bash
      git --version
      ```
   
   4. 验证Docker配置：
      ```bash
      docker --version
      ```
      
   **环境检查和错误处理增强**：
   Jenkinsfile现已添加全面的环境检查和错误处理机制，主要改进包括：
   
   1. **JAVA_HOME环境变量修复**：
      - 自动设置并导出JAVA_HOME路径
      - 确保Maven能够正确识别Java环境
   
   2. **多工具检测机制**：
      - 每个阶段前自动检查所需工具是否可用
      - Docker不可用时优雅降级，跳过相关阶段而非直接失败
      - kubectl命令的备选方案支持
   
   3. **前端构建优化**：
      - 直接使用Jenkins全局工具配置中定义的NodeJS环境
      - 简化构建流程，提高构建稳定性
      - 自动输出Node.js和npm版本信息，便于调试
      - 需要在Jenkins全局工具配置中预先设置NodeJS工具，别名设置为'NodeJS_23'
   
   4. **Harbor登录容错处理**：
      - 增强Harbor登录阶段的错误捕获和处理
      - 当Harbor连接失败时，提供详细的错误提示
      - 即使登录失败，流水线也能继续执行后续可用步骤
      - 添加友好的提示信息，帮助用户了解问题并提供解决方案方向
   
   5. **镜像推送策略**：
      - 实现双标签推送机制：构建号标签和latest标签
      - 构建号标签用于版本追踪和回滚
      - latest标签始终指向最新构建的镜像
   
   6. **增强的日志输出**：
      - 每个主要操作前添加说明性日志
      - 详细的错误提示和状态报告
      - 使用表情符号增强日志可读性
   
   7. **全面的容错处理**：
      - 非关键阶段失败不会导致整个流水线终止
      - 清理步骤更加健壮，不影响构建结果
      - 各阶段之间相互独立，单点故障不影响整体流程
   
   **注意事项**：
   - 确保 Jenkins 用户有权限访问这些工具
   - 对于 JDK，如果您选择本地安装方式，请确保路径正确且 Jenkins 用户有权限访问
   - 对于 Docker，除了在全局工具配置中设置外，还需要确保 Jenkins 用户属于 docker 组
   - 如果使用自动安装选项，请确保 Jenkins 服务器可以访问互联网下载所需工具
   - 对于 Maven 设置，请根据项目需求配置适当的 settings.xml 文件，以确保依赖能正确下载

### 使用说明

1. **准备工作**：
   - 确保 Harbor 仓库已创建
   - 确保 Kubernetes 集群可访问
   - 在 Jenkins 中配置好所需凭证

2. **修改配置**：
   - 编辑 Jenkinsfile 中的 Harbor 地址、项目名称等信息
   - 根据实际需求调整 Kubernetes 部署配置

3. **触发构建**：
   - 在 Jenkins 中创建 Pipeline 任务
   - 配置源码管理指向项目 Git 仓库
   - 选择 "Pipeline script from SCM"
   - 开始构建流水线

### 流水线步骤详解

1. **代码拉取**：从 Git 仓库拉取最新代码
2. **后端构建**：使用 Maven 构建后端并生成 JAR 文件
3. **前端构建**：安装依赖并构建前端应用
4. **登录 Harbor**：使用凭证登录 Harbor 镜像仓库，包含容错处理机制
5. **构建并推送后端镜像**：创建后端 Docker 镜像并推送到 Harbor
6. **构建并推送前端镜像**：
   - 构建前端Docker镜像并打标签
   - 推送IMAGE_TAG标签镜像（基于构建号）
   - 推送latest标签镜像（保持最新版本）
7. **准备K8s部署文件**：生成Kubernetes部署配置
8. **应用K8s部署**：将应用部署到Kubernetes集群
9. **清理工作区**：清理构建过程中生成的临时文件

### 环境变量说明

**Harbor 配置**：
- `HARBOR_REGISTRY`：Harbor 仓库地址，如 'harbor.bufferhh.cn'
- `HARBOR_PROJECT`：Harbor 项目名称，如 'vue3-spring-boot'
- `HARBOR_USER`：Harbor 登录用户名（使用Jenkins凭证）
- `HARBOR_PASSWORD`：Harbor 登录密码（使用Jenkins凭证）

**镜像配置**：
- `BACKEND_IMAGE`：后端镜像完整路径，格式为 `${HARBOR_REGISTRY}/${HARBOR_PROJECT}/backend`
- `FRONTEND_IMAGE`：前端镜像完整路径，格式为 `${HARBOR_REGISTRY}/${HARBOR_PROJECT}/frontend`
- `IMAGE_TAG`：镜像标签，默认使用Jenkins构建号，用于唯一标识每次构建

**镜像推送策略**：
- 每次构建会生成两个标签的镜像：
  - `${IMAGE_TAG}`标签：基于Jenkins构建号，用于版本追踪和回滚
  - `latest`标签：始终指向最新构建的镜像，便于拉取最新版本
- 推送前会确保Harbor登录成功，失败时会提供容错处理

### 注意事项

1. 确保 Jenkins 服务器有权限访问 Kubernetes 集群
2. 确保 Docker 镜像仓库地址正确且可访问
3. 根据实际环境调整 Kubernetes 资源配置（CPU、内存等）
4. 生产环境建议使用 Ingress 替代 NodePort 暴露服务
5. 建议添加镜像扫描步骤确保容器安全

### 常见问题与解决方案

#### 1. Maven 命令未找到错误 (`mvn: not found`)

**问题描述**：Jenkins 构建时出现 `/var/jenkins_home/workspace/test/backend@tmp/durable-5fa2ecba/script.sh.copy: 2: mvn: not found`

**解决方案**：
- 本 Jenkinsfile 已使用 Docker 容器化构建环境，确保 Maven 可用
- 确保 Jenkins 节点上已正确挂载 Docker 套接字：`-v /var/run/docker.sock:/var/run/docker.sock`
- 确保 Jenkins 用户有权限访问 Docker 套接字：
  ```bash
  sudo usermod -aG docker jenkins
  sudo systemctl restart jenkins
  ```

#### 2. Docker 权限错误

**问题描述**：`Got permission denied while trying to connect to the Docker daemon socket`

**解决方案**：
- 确保 Jenkins 用户属于 docker 组
- 检查 Docker 套接字权限：`ls -la /var/run/docker.sock`
- 确保 Docker 服务正在运行：`systemctl status docker`

#### 3. kubectl 命令未找到

**问题描述**：`kubectl: command not found`

**解决方案**：
- 本 Jenkinsfile 已添加自动检测并使用 Docker 容器化 kubectl 的逻辑
- 确保 Jenkins 节点可以访问 Kubernetes 配置文件（通常位于 `~/.kube/config`）

#### 4. 内存不足错误

**问题描述**：Maven 或 Node.js 构建时出现内存溢出

**解决方案**：
- 为 Jenkins 容器或节点分配更多内存
- 调整 Maven 内存配置：在 `MAVEN_OPTS` 中添加 `-Xmx2g -XX:MaxPermSize=512m`
- 调整 Node.js 内存配置：在构建命令中添加 `--max-old-space-size=4096`

#### 5. Harbor 登录失败

**问题描述**：无法登录 Harbor 镜像仓库

**解决方案**：
- 检查 Harbor 地址是否正确（当前配置为 `harbor.bufferhh.cn`）
- 验证凭证 ID 是否与 Jenkinsfile 中指定的一致
- 确保 Harbor 用户有推送镜像的权限
- 检查网络连接是否正常：`ping harbor.bufferhh.cn`

### 扩展建议

1. 添加自动化测试步骤
2. 实现蓝绿部署或金丝雀发布
3. 集成监控和告警系统
4. 添加自动回滚机制

## 许可证

本项目采用 MIT 许可证 - 详情请查看 LICENSE 文件

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 鸣谢

- Vue.js 团队
- Spring 团队
- 所有开源贡献者# Vue3-Spring-Boot

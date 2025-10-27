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

## 许可证

本项目采用 MIT 许可证 - 详情请查看 LICENSE 文件

## 贡献指南

欢迎提交 Issue 和 Pull Request！

## 鸣谢

- Vue.js 团队
- Spring 团队
- 所有开源贡献者# Vue3-Spring-Boot

<template>
  <div class="home">
    <div class="card">
      <h2>欢迎使用 Vue 3 + Spring Boot 示例应用</h2>
      <p>这是一个简单的前后端分离应用示例，展示了如何使用 Vue 3 作为前端框架和 Spring Boot 作为后端框架。</p>
      <div class="features">
        <div class="feature">
          <h3>用户管理</h3>
          <p>添加、查看、编辑和删除用户</p>
          <router-link to="/users">
            <button>查看用户列表</button>
          </router-link>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'HomeView'
}
</script>

<style scoped>
.home {
  text-align: center;
}

.features {
  display: flex;
  justify-content: center;
  gap: 2rem;
  margin-top: 2rem;
}

.feature {
  flex: 1;
  max-width: 300px;
  padding: 1.5rem;
  background-color: #ecf0f1;
  border-radius: 8px;
}

.feature h3 {
  color: #3498db;
  margin-bottom: 0.5rem;
}
</style>
<template>
  <div class="user-list">
    <div class="card">
      <h2>用户列表</h2>
      <router-link to="/users/add">
        <button class="add-btn">添加用户</button>
      </router-link>
      
      <div v-if="loading" class="loading">加载中...</div>
      
      <div v-else-if="error" class="error">
        {{ error }}
      </div>
      
      <table v-else class="user-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>姓名</th>
            <th>邮箱</th>
            <th>操作</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="user in users" :key="user.id">
            <td>{{ user.id }}</td>
            <td>{{ user.name }}</td>
            <td>{{ user.email }}</td>
            <td>
              <router-link :to="'/users/edit/' + user.id">
                <button class="edit-btn">编辑</button>
              </router-link>
              <button class="delete-btn" @click="deleteUser(user.id)">删除</button>
            </td>
          </tr>
        </tbody>
      </table>
      
      <div v-if="users.length === 0 && !loading" class="empty">
        暂无用户数据
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'UserListView',
  data() {
    return {
      users: [],
      loading: false,
      error: null
    }
  },
  created() {
    this.fetchUsers()
  },
  methods: {
    async fetchUsers() {
      this.loading = true
      this.error = null
      try {
        const response = await axios.get('/api/users')
        this.users = response.data
      } catch (err) {
        this.error = '获取用户列表失败: ' + err.message
      } finally {
        this.loading = false
      }
    },
    async deleteUser(id) {
      if (confirm('确定要删除这个用户吗？')) {
        try {
          await axios.delete(`/api/users/${id}`)
          this.fetchUsers() // 重新加载用户列表
        } catch (err) {
          alert('删除用户失败: ' + err.message)
        }
      }
    }
  }
}
</script>

<style scoped>
.user-list {
  max-width: 800px;
  margin: 0 auto;
}

.add-btn {
  margin-bottom: 1rem;
  background-color: #2ecc71;
}

.add-btn:hover {
  background-color: #27ae60;
}

.user-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 1rem;
}

.user-table th,
.user-table td {
  padding: 0.75rem;
  text-align: left;
  border-bottom: 1px solid #ddd;
}

.user-table th {
  background-color: #f8f9fa;
  font-weight: 600;
}

.edit-btn {
  background-color: #3498db;
  margin-right: 0.5rem;
}

.delete-btn {
  background-color: #e74c3c;
}

.delete-btn:hover {
  background-color: #c0392b;
}

.loading, .error, .empty {
  padding: 2rem;
  text-align: center;
  font-size: 1.1rem;
}

.error {
  color: #e74c3c;
}
</style>
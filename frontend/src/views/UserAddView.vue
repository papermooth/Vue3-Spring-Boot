<template>
  <div class="user-add">
    <div class="card">
      <h2>添加用户</h2>
      
      <form @submit.prevent="addUser">
        <div class="form-group">
          <label for="name">姓名</label>
          <input 
            type="text" 
            id="name" 
            v-model="user.name" 
            required 
            placeholder="请输入姓名"
          >
        </div>
        
        <div class="form-group">
          <label for="email">邮箱</label>
          <input 
            type="email" 
            id="email" 
            v-model="user.email" 
            required 
            placeholder="请输入邮箱"
          >
        </div>
        
        <div class="form-actions">
          <button type="submit" :disabled="loading">
            {{ loading ? '添加中...' : '添加用户' }}
          </button>
          <router-link to="/users">
            <button type="button" class="cancel-btn">取消</button>
          </router-link>
        </div>
      </form>
      
      <div v-if="error" class="error">
        {{ error }}
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios'

export default {
  name: 'UserAddView',
  data() {
    return {
      user: {
        name: '',
        email: ''
      },
      loading: false,
      error: null
    }
  },
  methods: {
    async addUser() {
      this.loading = true
      this.error = null
      
      try {
        await axios.post('/api/users', this.user)
        this.$router.push('/users')
      } catch (err) {
        this.error = '添加用户失败: ' + err.message
      } finally {
        this.loading = false
      }
    }
  }
}
</script>

<style scoped>
.user-add {
  max-width: 600px;
  margin: 0 auto;
}

.form-group {
  margin-bottom: 1.5rem;
}

.form-group label {
  display: block;
  margin-bottom: 0.5rem;
  font-weight: 500;
}

.form-actions {
  display: flex;
  gap: 1rem;
  margin-top: 2rem;
}

.cancel-btn {
  background-color: #95a5a6;
}

.cancel-btn:hover {
  background-color: #7f8c8d;
}

.error {
  color: #e74c3c;
  margin-top: 1rem;
  padding: 1rem;
  background-color: #fadbd8;
  border-radius: 4px;
}
</style>
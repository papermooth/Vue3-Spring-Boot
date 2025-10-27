<template>
  <div class="user-edit">
    <div class="card">
      <h2>编辑用户</h2>
      
      <div v-if="loading" class="loading">加载中...</div>
      
      <form v-else @submit.prevent="updateUser">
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
          <button type="submit" :disabled="saving">
            {{ saving ? '保存中...' : '保存修改' }}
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
  name: 'UserEditView',
  data() {
    return {
      user: {
        name: '',
        email: ''
      },
      loading: true,
      saving: false,
      error: null
    }
  },
  created() {
    this.fetchUser()
  },
  methods: {
    async fetchUser() {
      const { id } = this.$route.params
      
      try {
        const response = await axios.get(`/api/users/${id}`)
        this.user = response.data
      } catch (err) {
        this.error = '获取用户信息失败: ' + err.message
      } finally {
        this.loading = false
      }
    },
    async updateUser() {
      this.saving = true
      this.error = null
      const { id } = this.$route.params
      
      try {
        await axios.put(`/api/users/${id}`, this.user)
        this.$router.push('/users')
      } catch (err) {
        this.error = '更新用户失败: ' + err.message
      } finally {
        this.saving = false
      }
    }
  }
}
</script>

<style scoped>
.user-edit {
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

.loading, .error {
  padding: 2rem;
  text-align: center;
}

.error {
  color: #e74c3c;
  background-color: #fadbd8;
  border-radius: 4px;
}
</style>
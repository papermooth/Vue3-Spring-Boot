import { createRouter, createWebHistory } from 'vue-router'
import HomeView from '../views/HomeView.vue'
import UserListView from '../views/UserListView.vue'
import UserAddView from '../views/UserAddView.vue'
import UserEditView from '../views/UserEditView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView
  },
  {
    path: '/users',
    name: 'users',
    component: UserListView
  },
  {
    path: '/users/add',
    name: 'addUser',
    component: UserAddView
  },
  {
    path: '/users/edit/:id',
    name: 'editUser',
    component: UserEditView
  }
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router
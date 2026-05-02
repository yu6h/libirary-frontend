import { createRouter, createWebHistory } from 'vue-router'
import { getToken } from '../auth'
import LoginView from '../views/LoginView.vue'
import RegisterView from '../views/RegisterView.vue'
import BooksView from '../views/BooksView.vue'
import BorrowingsView from '../views/BorrowingsView.vue'

const router = createRouter({
  history: createWebHistory(),
  routes: [
    { path: '/', redirect: '/books' },
    { path: '/login', component: LoginView, meta: { guestOnly: true } },
    { path: '/register', component: RegisterView, meta: { guestOnly: true } },
    { path: '/books', component: BooksView, meta: { requiresAuth: true } },
    { path: '/borrowings', component: BorrowingsView, meta: { requiresAuth: true } },
  ],
})

router.beforeEach((to) => {
  const token = getToken()
  if (to.meta.requiresAuth && !token) {
    return '/login'
  }
  if (to.meta.guestOnly && token) {
    return '/books'
  }
  return true
})

export default router

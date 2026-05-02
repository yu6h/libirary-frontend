<script setup>
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import api from '../api'
import { setAuth } from '../auth'

const router = useRouter()
const form = reactive({ userName: '', password: '' })
const errorMessage = ref('')
const loading = ref(false)

const submit = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    const { data } = await api.post('/api/auth/login', form)
    setAuth(data.token, data.userName)
    router.push('/books')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '登入失敗'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto mt-16 max-w-md rounded-xl bg-white p-8 shadow">
      <h1 class="text-2xl font-bold">會員登入</h1>
      <p class="mt-2 text-sm text-slate-600">請使用「使用者名稱 + 密碼」登入。</p>

      <form class="mt-6 space-y-4" @submit.prevent="submit">
        <input
          v-model="form.userName"
          class="w-full rounded border border-slate-300 px-3 py-2"
          placeholder="使用者名稱"
          required
        />
        <input
          v-model="form.password"
          type="password"
          class="w-full rounded border border-slate-300 px-3 py-2"
          placeholder="密碼"
          required
        />
        <p v-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>
        <button
          class="w-full rounded bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-50"
          :disabled="loading"
        >
          {{ loading ? '登入中...' : '登入' }}
        </button>
      </form>

      <p class="mt-4 text-sm text-slate-600">
        還沒有帳號？
        <RouterLink class="text-blue-600 underline" to="/register">前往註冊</RouterLink>
      </p>
    </div>
  </div>
</template>

<script setup>
import { reactive, ref } from 'vue'
import { useRouter, RouterLink } from 'vue-router'
import api from '../api'

const router = useRouter()
const form = reactive({ phoneNumber: '', userName: '', password: '' })
const errorMessage = ref('')
const loading = ref(false)

const submit = async () => {
  loading.value = true
  errorMessage.value = ''
  try {
    await api.post('/api/auth/register', form)
    router.push('/login')
  } catch (error) {
    errorMessage.value = error.response?.data?.message || '註冊失敗'
  } finally {
    loading.value = false
  }
}
</script>

<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto mt-16 max-w-md rounded-xl bg-white p-8 shadow">
      <h1 class="text-2xl font-bold">會員註冊</h1>
      <p class="mt-2 text-sm text-slate-600">手機號碼與使用者名稱都必須唯一。</p>

      <form class="mt-6 space-y-4" @submit.prevent="submit">
        <input
          v-model="form.phoneNumber"
          class="w-full rounded border border-slate-300 px-3 py-2"
          placeholder="手機號碼"
          required
        />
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
          placeholder="密碼（至少 6 碼）"
          required
        />
        <p v-if="errorMessage" class="text-sm text-red-600">{{ errorMessage }}</p>
        <button
          class="w-full rounded bg-slate-900 px-4 py-2 font-medium text-white disabled:opacity-50"
          :disabled="loading"
        >
          {{ loading ? '註冊中...' : '註冊' }}
        </button>
      </form>

      <p class="mt-4 text-sm text-slate-600">
        已有帳號？
        <RouterLink class="text-blue-600 underline" to="/login">返回登入</RouterLink>
      </p>
    </div>
  </div>
</template>

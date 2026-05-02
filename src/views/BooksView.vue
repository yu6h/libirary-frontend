<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { clearAuth, getUserName } from '../auth'

const router = useRouter()
const userName = ref(getUserName())
const books = ref([])
const pageNumber = ref(0)
const totalPages = ref(0)
const loading = ref(false)
const message = ref('')

const fetchBooks = async (page = 0) => {
  loading.value = true
  message.value = ''
  try {
    const { data } = await api.get('/api/books', { params: { page, size: 10 } })
    books.value = data.content
    pageNumber.value = data.pageNumber
    totalPages.value = data.totalPages
  } catch (error) {
    if (error.response?.status === 401) {
      clearAuth()
      router.push('/login')
      return
    }
    message.value = error.response?.data?.message || '讀取書籍失敗'
  } finally {
    loading.value = false
  }
}

const borrow = async (isbn) => {
  message.value = ''
  try {
    await api.post(`/api/books/${isbn}/borrow`)
    await fetchBooks(pageNumber.value)
  } catch (error) {
    message.value = error.response?.data?.message || '借閱失敗'
  }
}

const goBorrowings = () => router.push('/borrowings')
const logout = () => {
  clearAuth()
  router.push('/login')
}

onMounted(() => {
  fetchBooks(0)
})
</script>

<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
      <div class="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 class="text-2xl font-bold">圖書列表</h1>
          <p class="text-sm text-slate-600">歡迎，{{ userName }}。</p>
        </div>
        <div class="flex gap-2">
          <button class="rounded bg-blue-600 px-3 py-2 text-sm text-white" @click="goBorrowings">
            已借閱清單
          </button>
          <button class="rounded bg-slate-700 px-3 py-2 text-sm text-white" @click="logout">登出</button>
        </div>
      </div>

      <p v-if="message" class="mb-3 text-sm text-red-600">{{ message }}</p>

      <div class="overflow-x-auto">
        <table class="min-w-full border border-slate-200">
          <thead class="bg-slate-100">
            <tr>
              <th class="border px-3 py-2 text-left">書名</th>
              <th class="border px-3 py-2 text-left">作者</th>
              <th class="border px-3 py-2 text-center">可借閱數量</th>
              <th class="border px-3 py-2 text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="book in books" :key="book.isbn">
              <td class="border px-3 py-2">{{ book.name }}</td>
              <td class="border px-3 py-2">{{ book.author }}</td>
              <td class="border px-3 py-2 text-center">{{ book.availableCount }}</td>
              <td class="border px-3 py-2 text-center">
                <button
                  class="rounded bg-emerald-600 px-3 py-1 text-sm text-white disabled:opacity-50"
                  :disabled="book.availableCount <= 0 || loading"
                  @click="borrow(book.isbn)"
                >
                  借閱
                </button>
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <div class="mt-4 flex items-center justify-between">
        <button
          class="rounded border px-3 py-1 disabled:opacity-50"
          :disabled="pageNumber <= 0 || loading"
          @click="fetchBooks(pageNumber - 1)"
        >
          上一頁
        </button>
        <p class="text-sm text-slate-600">第 {{ pageNumber + 1 }} 頁 / 共 {{ totalPages }} 頁</p>
        <button
          class="rounded border px-3 py-1 disabled:opacity-50"
          :disabled="pageNumber + 1 >= totalPages || loading"
          @click="fetchBooks(pageNumber + 1)"
        >
          下一頁
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue'
import { useRouter } from 'vue-router'
import api from '../api'
import { clearAuth } from '../auth'

const router = useRouter()
const borrowings = ref([])
const pageNumber = ref(0)
const totalPages = ref(0)
const loading = ref(false)
const message = ref('')

const fetchBorrowings = async (page = 0) => {
  loading.value = true
  message.value = ''
  try {
    const { data } = await api.get('/api/borrowings/active', { params: { page, size: 10 } })
    borrowings.value = data.content
    pageNumber.value = data.pageNumber
    totalPages.value = data.totalPages
  } catch (error) {
    if (error.response?.status === 401) {
      clearAuth()
      router.push('/login')
      return
    }
    message.value = error.response?.data?.message || '讀取借閱清單失敗'
  } finally {
    loading.value = false
  }
}

const returnBook = async (borrowingId) => {
  message.value = ''
  try {
    await api.post(`/api/borrowings/${borrowingId}/return`)
    await fetchBorrowings(pageNumber.value)
  } catch (error) {
    message.value = error.response?.data?.message || '還書失敗'
  }
}

const formatTaipeiTime = (isoTime) => {
  const date = new Date(isoTime)
  const formatter = new Intl.DateTimeFormat('zh-TW', {
    timeZone: 'Asia/Taipei',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hour12: false,
  })

  const parts = formatter.formatToParts(date)
  const get = (type) => parts.find((part) => part.type === type)?.value || ''
  return `${get('year')}/${get('month')}/${get('day')} ${get('hour')}:${get('minute')}:${get('second')} (台北時間)`
}

onMounted(() => {
  fetchBorrowings(0)
})
</script>

<template>
  <div class="min-h-screen bg-slate-100 p-6">
    <div class="mx-auto max-w-5xl rounded-xl bg-white p-6 shadow">
      <div class="mb-4 flex items-center justify-between">
        <h1 class="text-2xl font-bold">已借閱清單</h1>
        <button class="rounded bg-slate-700 px-3 py-2 text-sm text-white" @click="router.push('/books')">
          回圖書列表
        </button>
      </div>

      <p v-if="message" class="mb-3 text-sm text-red-600">{{ message }}</p>

      <div class="overflow-x-auto">
        <table class="min-w-full border border-slate-200">
          <thead class="bg-slate-100">
            <tr>
              <th class="border px-3 py-2 text-left">書名</th>
              <th class="border px-3 py-2 text-left">作者</th>
              <th class="border px-3 py-2 text-left">借閱時間</th>
              <th class="border px-3 py-2 text-center">操作</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="item in borrowings" :key="item.borrowingId">
              <td class="border px-3 py-2">{{ item.bookName }}</td>
              <td class="border px-3 py-2">{{ item.author }}</td>
              <td class="border px-3 py-2">{{ formatTaipeiTime(item.borrowingTime) }}</td>
              <td class="border px-3 py-2 text-center">
                <button
                  class="rounded bg-amber-500 px-3 py-1 text-sm text-white disabled:opacity-50"
                  :disabled="loading"
                  @click="returnBook(item.borrowingId)"
                >
                  還書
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
          @click="fetchBorrowings(pageNumber - 1)"
        >
          上一頁
        </button>
        <p class="text-sm text-slate-600">第 {{ pageNumber + 1 }} 頁 / 共 {{ totalPages }} 頁</p>
        <button
          class="rounded border px-3 py-1 disabled:opacity-50"
          :disabled="pageNumber + 1 >= totalPages || loading"
          @click="fetchBorrowings(pageNumber + 1)"
        >
          下一頁
        </button>
      </div>
    </div>
  </div>
</template>

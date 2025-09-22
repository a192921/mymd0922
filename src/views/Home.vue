<template>
  <a-layout class="app-layout">
    <!-- Sidebar -->
    <a-layout-sider :width="260" class="sider" breakpoint="lg" collapsible>
      <div class="brand">VESA</div>
      <div class="sider-search">
        <a-input-search v-model:value="sidebarSearch" placeholder="Search" allow-clear />
      </div>
      <a-menu mode="inline" :selectedKeys="selectedMenu">
        <a-menu-item v-for="(item, idx) in menuItems" :key="item.key" @click="onMenuClick(item.key)">
          {{ item.label }}
        </a-menu-item>
      </a-menu>
    </a-layout-sider>

    <!-- Main Content -->
    <a-layout>
      <a-layout-content class="content">
        <section class="section">
          <h1 class="section-title">Image upload</h1>

          <div class="uploader-row">
            <a-upload
              :before-upload="() => false"  
              :show-upload-list="false"
              accept="image/*"
              @change="handleFileSelect"
            >
              <a-button type="primary" :loading="uploading">
                <template #icon><upload-outlined /></template>
                Upload
              </a-button>
            </a-upload>

            <!-- Selected file capsule + progress -->
            <div v-if="currentFile" class="file-capsule">
              <span class="file-icon">)</span>
              <span class="file-name" :title="currentFile.name">{{ currentFile.name }}</span>
              <a-button type="text" @click="clearSelected" :disabled="uploading">
                <template #icon><delete-outlined /></template>
              </a-button>
              <a-progress :percent="progress" :show-info="false" class="capsule-progress" />
            </div>

            <a-button class="status-btn" ghost @click="simulateUpload" :disabled="!currentFile || uploading">
              回傳上傳狀態
            </a-button>
          </div>
        </section>

        <section class="section">
          <h2 class="section-title">Archived search data</h2>

          <a-table
            :columns="columns"
            :data-source="filteredHistory"
            :pagination="{ pageSize: 6 }"
            row-key="id"
            bordered
          >
            <template #bodyCell="{ column, record }">
              <template v-if="column.key === 'state'">
                <div class="state-cell">
                  <a-progress :percent="Number(record.state.replace('%',''))" :show-info="true" />
                </div>
              </template>

              <template v-else-if="column.key === 'action'">
                <a-space>
                  <a-button type="primary" @click="download(record)" :disabled="record.state !== '100%'">Download</a-button>
                </a-space>
              </template>
            </template>
          </a-table>
        </section>

        <div class="dots">·<br />·<br />·</div>
      </a-layout-content>
    </a-layout>
  </a-layout>
</template>

<script setup lang="ts">
import { ref, computed } from 'vue'
import { UploadOutlined, DeleteOutlined } from '@ant-design/icons-vue'

// icons
const uploadOutlined = UploadOutlined
const deleteOutlined = DeleteOutlined

// Sidebar state
const sidebarSearch = ref('')
const selectedMenu = ref<string[]>(['A'])
const menuItems = [
  { key: 'A', label: 'Function A' },
  { key: 'B', label: 'Function B' },
  { key: 'C', label: 'Function C' },
  { key: 'D', label: 'Function D' },
  { key: 'E', label: 'Function E' },
  { key: 'F', label: 'Function F' },
  { key: 'G', label: 'Function G' },
]
const onMenuClick = (key: string) => (selectedMenu.value = [key])

// Upload state
const currentFile = ref<File | null>(null)
const progress = ref(0)
const uploading = ref(false)

const handleFileSelect = (info: any) => {
  const file = info.file as File
  if (!file) return
  currentFile.value = file
  progress.value = 0
}

const clearSelected = () => {
  currentFile.value = null
  progress.value = 0
}

// Simulated upload flow (replace with real API call)
const simulateUpload = async () => {
  if (!currentFile.value) return
  uploading.value = true
  progress.value = 0
  // Fake progress animation
  for (let p = 0; p <= 100; p += 5) {
    await new Promise((r) => setTimeout(r, 60))
    progress.value = p
  }
  // When finished, push to history
  historyData.value.unshift({
    id: Date.now().toString(),
    name: currentFile.value.name.replace(/\s+/g, ''),
    state: '100%',
  })
  uploading.value = false
}

// History table
interface Row { id: string; name: string; state: string }
const historyData = ref<Row[]>([
  { id: '1', name: 'aaaaaaadcmni22334', state: '100%' },
  { id: '2', name: 'dca456', state: '100%' },
  { id: '3', name: 'fgg', state: '20%' },
  { id: '4', name: 'ddd', state: '50%' },
  { id: '5', name: 'Qerrdddlkoqjfqpfffaaaaa220ikmmd;k;ek;;', state: '100%' },
  { id: '6', name: 'ke222', state: '100%' },
])

const filteredHistory = computed(() => {
  const kw = sidebarSearch.value.trim().toLowerCase()
  if (!kw) return historyData.value
  return historyData.value.filter((r) => r.name.toLowerCase().includes(kw))
})

const columns = [
  { title: 'File Name', dataIndex: 'name', key: 'name' },
  { title: 'state', dataIndex: 'state', key: 'state', width: 220 },
  { title: 'File Download', key: 'action', width: 220 },
]

const download = (record: Row) => {
  // In real app, request backend for file URL by record.id
  // Here we generate a dummy text file for demonstration
  const blob = new Blob([`Dummy content for ${record.name}`], { type: 'text/plain;charset=utf-8' })
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
//   a.download = ${record.name}.txt
  document.body.appendChild(a)
  a.click()
  a.remove()
  URL.revokeObjectURL(url)
}
</script>

<style scoped>
.app-layout { min-height: 100vh; }
.sider { background: #fff; border-right: 1px solid #f0f0f0; }
.brand { font-size: 34px; font-weight: 800; padding: 20px 24px; }
.sider-search { padding: 0 16px 12px; }
.content { padding: 32px 40px; background: #fff; }
.section { max-width: 980px; margin: 0 auto 40px; }
.section-title { font-size: 28px; font-weight: 700; margin: 8px 0 20px; }
.uploader-row { display: flex; align-items: center; gap: 16px; flex-wrap: wrap; }
.file-capsule {
  position: relative;
  display: flex;
  align-items: center;
  gap: 8px;
  min-width: 340px;
  padding: 10px 12px;
  border: 1px dashed #d9d9d9;
  border-radius: 8px;
}
.file-icon { font-weight: 700; color: #1677ff; }
.file-name { max-width: 360px; overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.capsule-progress { position: absolute; left: 0; right: 0; bottom: 0; height: 2px; margin: 0; }
.status-btn { margin-left: auto; }
.state-cell { min-width: 160px; }
.dots { text-align: center; color: #bfbfbf; line-height: 20px; }
</style>

<!--
快速使用說明（Vue 3 + Ant Design Vue）
1) 安裝：
   npm i vue ant-design-vue @ant-design/icons-vue
2) 在 main.ts：
   import { createApp } from 'vue'
   import App from './App.vue'
   import Antd from 'ant-design-vue'
   import 'ant-design-vue/dist/reset.css'
   createApp(App).use(Antd).mount('#app')
3) 將本檔作為頁面或元件使用即可。
4) 將 simulateUpload / download 換成實際 API 後端串接即可投入使用。
-->
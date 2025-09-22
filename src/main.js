import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import Antd from 'ant-design-vue'
import 'ant-design-vue/dist/reset.css' // v4

const app = createApp(App)
app.use(router)   // 確保路由器已正確導入
app.use(Antd)
app.mount('#app')
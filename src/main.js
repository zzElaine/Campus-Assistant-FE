// main.js
import { createApp } from 'vue'
import App from './App.vue'
import router from './router'
import store from './store'
import axios from 'axios'
import ElementPlus from 'element-plus'
import 'element-plus/dist/index.css'
import * as ElementPlusIconsVue from '@element-plus/icons-vue'

// 创建Vue应用
const app = createApp(App)

// 配置axios
axios.defaults.baseURL = 'http://localhost:8081'
axios.defaults.timeout = 10000

// 注册所有Element Plus图标
for (const [key, component] of Object.entries(ElementPlusIconsVue)) {
  app.component(key, component)
}

// 定义API请求函数
const api = {
  // 获取失物招领列表
  getList: async () => {
    try {
      const response = await axios.get('/api/lost-found/items')
      return response.data
    } catch (error) {
      console.error('获取失物招领列表失败', error)
      throw error
    }
  },

  // 搜索物品
  search: async (keyword) => {
    try {
      const response = await axios.get(`/api/lost-found/search?keyword=${keyword}`)
      return response.data
    } catch (error) {
      console.error('搜索物品信息失败', error)
      throw error
    }
  },

  // 更新物品信息
  update: async (id, updatedData) => {
    try {
      const response = await axios.put(`/api/lost-found/items/${id}`, updatedData)
      return response.data
    } catch (error) {
      console.error('修改失物招领信息失败', error)
      throw error
    }
  },

  // 删除物品
  delete: async (id) => {
    try {
      const response = await axios.delete(`/api/lost-found/items/${id}`)
      return response.data
    } catch (error) {
      console.error('删除失物招领信息失败', error)
      throw error
    }
  },

  // 添加新物品
  add: async (itemData) => {
    try {
      const response = await axios.post('/api/lost-found/items', itemData)
      return response.data
    } catch (error) {
      console.error('添加失物招领信息失败', error)
      throw error
    }
  }
}

// 挂载到全局属性
app.config.globalProperties.$api = api
app.config.globalProperties.$http = axios

// 使用插件
app.use(ElementPlus)
app.use(router)
app.use(store)

// 挂载应用
app.mount('#app')
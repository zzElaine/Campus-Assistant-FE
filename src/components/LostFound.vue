<template>
  <div class="lost-found-container">
    <div class="app-card">
      <!-- 简化后的用户信息显示区域 -->
      <div class="user-header">
        <div class="user-actions">
          <div class="user-info" v-if="!currentUser">
            <router-link to="/login">
              <el-button type="primary" class="action-btn" size="small">
                去登录
              </el-button>
            </router-link>
          </div>
        </div>
      </div>

      <!-- 搜索和操作区域 -->
      <div class="search-area">
        <div class="search-form">
          <el-input 
            placeholder="请输入物品名称" 
            v-model="searchName" 
            class="search-input"
            clearable
          >
            <template #prefix>
              <el-icon><Search /></el-icon>
            </template>
          </el-input>
          
          <el-select 
            v-model="searchCategoryCode" 
            placeholder="请选择物品分类" 
            class="search-select"
            clearable
          >
            <el-option label="电子产品" value="1" />
            <el-option label="书籍文具" value="2" />
            <el-option label="衣物配饰" value="3" />
            <el-option label="证件卡片" value="4" />
            <el-option label="其他物品" value="5" />
          </el-select>
          
          <el-button type="primary" @click="onSearch" class="search-btn">
            <el-icon><Search /></el-icon>
            查询
          </el-button>
          
          <el-button @click="getList" class="reset-btn">
            <el-icon><Refresh /></el-icon>
            刷新
          </el-button>
        </div>
        
        <el-button 
          type="primary"
          @click="onAdd" 
          :disabled="!currentUser"
          class="add-btn"
        >
          <el-icon><Plus /></el-icon>
          发布物品
        </el-button>
      </div>

      <!-- 数据表格 -->
      <div class="table-container">
        <el-table 
          :data="list" 
          style="width: 100%"
          stripe
          v-loading="loading"
          element-loading-text="数据加载中..."
        >
          <el-table-column label="类型" width="80" align="center">
            <template #default="{ row }">
              <el-tag :type="row.type === 1 ? 'danger' : 'success'">
                {{ row.type === 1 ? '丢失' : '捡到' }}
              </el-tag>
            </template>
          </el-table-column>
          
          <el-table-column label="物品分类" width="100" align="center">
            <template #default="{ row }">
              <el-tag type="info" size="small">
                {{ getCategoryName(row.categoryCode) }}
              </el-tag>
            </template>
          </el-table-column>
          <el-table-column label="物品名称" align="center" min-width="150"> 
            <template #default="{ row }">
              <span class="item-name">{{ row.name }}</span>
            </template>
          </el-table-column>
          <el-table-column label="描述" min-width="220">
            <template #default="{ row }">
              <span class="item-description">{{ row.description }}</span>
            </template>
          </el-table-column>
        <el-table-column label="捡到/丢失地点" min-width="100">
            <template #default="{ row }">
              <span class="item-location">{{ row.location }}</span>
            </template>
          </el-table-column>
          <el-table-column label="联系信息" width="150">
            <template #default="{ row }">
              <div class="contact-info">
                <div class="contact-item">{{ row.contact }}</div>
               
              </div>
            </template>
          </el-table-column>
          
          <el-table-column label="捡到/丢失时间" width="160" prop="lostTime" />
          
          <el-table-column label="发布者ID" width="100" prop="userId"  />
          
          <el-table-column label="操作" width="180" fixed="right">
            <template #default="{ row }">
              <div class="action-buttons">
                <el-button 
                  type="success" 
                  size="small" 
                  @click="onCheck(row)"
                  link
                >
                  联系
                </el-button>
                <el-button 
                  type="primary" 
                  size="small" 
                  @click="onEdit(row)"
                  :disabled="row.userId !== currentUser?.id"
                  link
                >
                  编辑
                </el-button>
                <el-button 
                  type="danger" 
                  size="small" 
                  @click="onDelete(row)"
                  :disabled="row.userId !== currentUser?.id"
                  link
                >
                  删除
                </el-button>
              </div>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>
    
    <Edit ref="editRef" @on-update="getList" />
  </div>
</template>
<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { ref, onMounted } from "vue"
import Edit from "./EditItem.vue"
import axios from "axios"
import { Search, Refresh, Plus } from '@element-plus/icons-vue'

const list = ref([])
const loading = ref(false)

// 查询条件
const searchName = ref("")
const searchCategoryCode = ref("")

// 当前登录用户信息
const currentUser = ref(null)

// 获取分类名称
const getCategoryName = (code) => {
  const categoryMap = {
    1: '电子产品',
    2: '书籍文具',
    3: '衣物配饰',
    4: '证件卡片',
    5: '其他物品'
  }
  return categoryMap[code] || '未知分类'
}

// 获取当前登录用户信息
const getCurrentUser = () => {
  try {
    const userInfo = localStorage.getItem('userInfo')
    if (userInfo) {
      currentUser.value = JSON.parse(userInfo)
    }
  } catch (error) {
    console.error('获取用户信息失败:', error)
    currentUser.value = null
  }
}

// 获取列表
const getList = async () => {
  try {
    loading.value = true
    const res = await axios.get('/lost-found')
    if (res.data && res.data.data) {
      list.value = res.data.data
    } else {
      ElMessage.error('获取数据失败，后端返回的数据格式不正确')
    }
  } catch (e) {
    console.error('获取列表失败', e)
    ElMessage.error('获取数据失败')
  } finally {
    loading.value = false
  }
}

onMounted(() => {
  getCurrentUser()
  getList()
})

// 编辑弹窗引用
const editRef = ref(null)

// 编辑功能
const onEdit = (row) => {
  if (row.userId !== currentUser.value?.id) {
    ElMessage.warning('您不是物品的发布者，不能编辑')
    return
  }
  editRef.value.open(row, false) // false 表示可编辑
}

// 查看功能
const onCheck = (row) => {
  editRef.value.open(row, true) // true 表示只读
}

// 查询功能
const onSearch = async () => {
  try {
    loading.value = true
    const params = {}
    if (searchName.value) params.name = searchName.value
    if (searchCategoryCode.value) params.categoryCode = searchCategoryCode.value
    const res = await axios.get("/lost-found/search", { params })
    list.value = res.data.data || []
    ElMessage.success(`找到 ${list.value.length} 条记录`)
  } catch (e) {
    console.error("搜索失败", e)
    ElMessage.error('搜索失败')
  } finally {
    loading.value = false
  }
}

// 添加物品功能
const onAdd = () => {
  // 检查是否已登录
  if (!currentUser.value) {
    ElMessage.warning('请先登录后再发布物品')
    return
  }
  
  editRef.value.open({
    name: "",
    type: 1, // 默认丢失
    categoryCode: "",
    description: "",
    location: "",
    lostTime: "",
    contact: "",
    userId: currentUser.value.id // 传递当前用户ID
  }, false, true) // 第三个参数表示是新增模式
}

// 删除功能
const onDelete = async (row) => {
  if (row.userId !== currentUser.value?.id) {
    ElMessage.warning('您不是物品的发布者，不能删除')
    return
  }
  
  try {
    await ElMessageBox.confirm(
      '确定要删除这个物品信息吗？',
      '删除确认',
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      }
    )
    
    await axios.delete(`/lost-found/${row.id}`)
    ElMessage.success("删除成功")
    getList() // 重新加载列表
  } catch (e) {
    if (e !== 'cancel') {
      console.error("删除失败", e)
      ElMessage.error("删除失败")
    }
  }
}

// 退出登录
const onLogout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  currentUser.value = null
  ElMessage.success('已退出登录')
  window.location.reload()
}
</script>

<style scoped>
.lost-found-container {
  width: 100%;
  padding: 20px;
  background-color: #f5f7fa;
  min-height: calc(100vh - 100px);
}

.app-card {
  background: white;
  border-radius: 8px;
  box-shadow: 0 2px 12px 0 rgba(0, 0, 0, 0.1);
  padding: 24px;
}

.user-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  padding-bottom: 16px;
  border-bottom: 1px solid #ebeef5;
}

.page-title {
  margin: 0;
  color: #303133;
  font-size: 24px;
  font-weight: 600;
}

.user-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}

.user-tag {
  font-size: 18px;
}



.search-area {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 24px;
  gap: 16px;
}

.search-form {
  display: flex;
  align-items: center;
  gap: 12px;
  flex: 1;
}

.search-input, .search-select {
  width: 200px;
}

.search-btn, .reset-btn, .add-btn {
  display: flex;
  align-items: center;
  gap: 4px;
}

.add-btn {
  flex-shrink: 0;
}

.table-container {
  border: 1px solid #ebeef5;
  border-radius: 4px;
  overflow: hidden;
}

.item-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.item-name {
  font-weight: 600;
  color: #303133;
}

.item-description {
  font-size: 12px;
  color: #16223a;
  line-height: 1.4;
}

.contact-info {
  display: flex;
  flex-direction: column;
  gap: 4px;
}

.contact-item {
  font-size: 12px;
  color: #282c35;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}



/* 响应式设计 */
@media (max-width: 768px) {
  .lost-found-container {
    padding: 12px;
  }
  
  .app-card {
    padding: 16px;
  }
  
  .user-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 12px;
  }
  
  .search-area {
    flex-direction: column;
    align-items: stretch;
  }
  
  .search-form {
    flex-wrap: wrap;
  }
  
  .search-input, .search-select {
    width: 100%;
    margin-bottom: 8px;
  }
  
  .search-btn, .reset-btn {
    flex: 1;
    margin-bottom: 8px;
  }
}
</style>
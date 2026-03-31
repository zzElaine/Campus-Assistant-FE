// src/api/lostFoundApi.js
import { ref } from 'vue';
import { ElMessage, ElMessageBox } from 'element-plus';
import axios from 'axios';

// 创建独立的API实例
const api = {
  // 获取列表
  getList: () => axios.get('/lost-found/items'),
  // 搜索
  search: (keyword) => axios.get(`/lost-found/search?keyword=${keyword}`),
  // 删除
  delete: (id) => axios.delete(`/lost-found/items/${id}`),
  // 添加
  add: (data) => axios.post('/lost-found/items', data),
  // 更新
  update: (id, data) => axios.put(`/lost-found/items/${id}`, data)
};

// 响应式数据
export const useLostFound = () => {
  const searchKeyword = ref('');
  const list = ref([]);
  const loading = ref(false);
  const showFormDialog = ref(false);
  const formData = ref({});
  const isEditing = ref(false);

  // 类型映射
  const typeMap = {
    1: { code: 1, name: '丢失', class: 'lost' },
    2: { code: 2, name: '捡到', class: 'found' }
  };

  const categoryMap = {
    1: { code: 1, name: '电子产品' },
    2: { code: 2, name: '书籍文具' },
    3: { code: 3, name: '衣物配饰' },
    4: { code: 4, name: '证件卡片' },
    5: { code: 5, name: '其他物品' }
  };

  // 获取列表数据
  const getList = async () => {
    loading.value = true;
    try {
      const response = await api.getList();
      const res = response.data;
      
      console.log('获取列表响应:', res);
      
      if (res && res.code === 200) {
        list.value = res.data.map(item => ({
          id: item.id,
          type: typeMap[item.type] || typeMap[1],
          name: item.name,
          category: categoryMap[item.category_code] || categoryMap[5],
          description: item.description,
          location: item.location,
          lostTime: item.lost_time,
          contact: item.contact,
          contactType: item.contact_type || 'phone',
          createTime: item.create_time,
          updateTime: item.update_time,
          userId: item.user_id
        }));
      } else {
        ElMessage.error(res?.message || '获取数据失败');
        list.value = [];
      }
    } catch (error) {
      console.error('获取列表失败:', error);
      ElMessage.error('获取数据失败，请检查网络连接');
      list.value = [];
    } finally {
      loading.value = false;
    }
  };

  // 搜索功能
  const onSearch = async () => {
    if (!searchKeyword.value.trim()) {
      ElMessage.warning('请输入搜索关键词');
      return;
    }

    loading.value = true;
    try {
      const response = await api.search(searchKeyword.value.trim());
      const res = response.data;
      
      if (res && res.code === 200) {
        list.value = res.data.map(item => ({
          id: item.id,
          type: typeMap[item.type] || typeMap[1],
          name: item.name,
          category: categoryMap[item.category_code] || categoryMap[5],
          description: item.description,
          location: item.location,
          lostTime: item.lost_time,
          contact: item.contact,
          contactType: item.contact_type || 'phone',
          createTime: item.create_time
        }));
        
        ElMessage.success(`找到 ${list.value.length} 条相关记录`);
      } else {
        ElMessage.error(res?.message || '搜索失败');
        list.value = [];
      }
    } catch (error) {
      console.error('搜索失败:', error);
      ElMessage.error('搜索失败，请重试');
      list.value = [];
    } finally {
      loading.value = false;
    }
  };

  // 删除功能
  const onDelete = async (id) => {
    try {
      await ElMessageBox.confirm(
        '确定要删除这条记录吗？此操作不可恢复。',
        '确认删除',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }
      );
      
      const response = await api.delete(id);
      const res = response.data;
      
      if (res && res.code === 200) {
        ElMessage.success('删除成功');
        await getList();
      } else {
        ElMessage.error(res?.message || '删除失败');
      }
    } catch (error) {
      if (error === 'cancel') return;
      console.error('删除失败:', error);
      ElMessage.error('删除失败，请重试');
    }
  };

  // 打开添加表单
  const openAddForm = () => {
    isEditing.value = false;
    formData.value = {
      type: 1,
      name: '',
      category_code: 1,
      description: '',
      location: '',
      lost_time: getCurrentDateTime(),
      contact: '',
      contact_type: 'phone'
    };
    showFormDialog.value = true;
  };

  // 打开编辑表单
  const openEditForm = (item) => {
    isEditing.value = true;
    formData.value = {
      id: item.id,
      type: item.type.code,
      name: item.name,
      category_code: item.category.code,
      description: item.description,
      location: item.location,
      lost_time: item.lostTime,
      contact: item.contact,
      contact_type: item.contactType
    };
    showFormDialog.value = true;
  };

  // 提交表单
  const submitForm = async () => {
    try {
      let response;
      
      if (isEditing.value) {
        response = await api.update(formData.value.id, formData.value);
      } else {
        response = await api.add(formData.value);
      }
      
      const res = response.data;
      
      if (res && res.code === 200) {
        ElMessage.success(isEditing.value ? '更新成功' : '添加成功');
        showFormDialog.value = false;
        await getList();
      } else {
        ElMessage.error(res?.message || '操作失败');
      }
    } catch (error) {
      console.error('提交失败:', error);
      ElMessage.error('操作失败，请重试');
    }
  };

  // 工具函数
  const getCurrentDateTime = () => {
    const now = new Date();
    return now.toISOString().slice(0, 16);
  };

  const formatTime = (timeString) => {
    if (!timeString) return '';
    try {
      return new Date(timeString).toLocaleString('zh-CN');
    } catch (e) {
      return timeString;
    }
  };

  return {
    // 响应式数据
    searchKeyword,
    list,
    loading,
    showFormDialog,
    formData,
    isEditing,
    
    // 常量映射
    typeMap,
    categoryMap,
    
    // 方法
    getList,
    onSearch,
    onDelete,
    openAddForm,
    openEditForm,
    submitForm,
    formatTime
  };
};
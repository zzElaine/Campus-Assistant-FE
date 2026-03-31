<!-- 首页展示未来天气预报和生活指数 -->

<template>
  <!-- 首页根容器 -->
  <div class="home">
    <!-- 地理位置组件，监听搜索错误事件 -->
    <GeoLocation @search-error="handleSearchError"/>
    
    <!-- 加载状态显示 -->
    <div v-if="loading" class="loading">加载中...</div>
    
    <!-- 非加载状态显示内容 -->
    <template v-else>
      <!-- 今日天气组件 -->
      <TodayWeateher />
      <!-- 未来天气组件 -->
      <FutureWeater />
      <!-- 生活指数组件 -->
      <LifeIndex />
    </template>
    
    <!-- 错误提示弹窗 -->
    <div v-if="error" class="error-toast">{{ error }}</div>
  </div>
</template>

<script>
// 导入子组件
import GeoLocation from '@/components/GeoLocation.vue'      // 地理位置定位组件
import FutureWeater from '@/components/FutureWeater.vue'   // 未来天气展示组件
import LifeIndex from '@/components/LifeIndex.vue'         // 生活指数组件
import TodayWeateher from '@/components/TodayWeateher.vue'  // 今日天气组件

export default {
  name: 'HomeView',  // 组件名称，用于调试和Vue DevTools显示
  
  // 注册子组件
  components: {
    GeoLocation,
    FutureWeater,
    LifeIndex,
    TodayWeateher
  },
  
  // 组件数据
  data() {
    return {
      loading: false,  // 加载状态标志
      error: ''        // 错误信息存储
    }
  },
  
  // 组件方法
  methods: {
    /**
     * 处理搜索错误事件
     * @param {string} message - 错误信息
     */
    handleSearchError(message) {
      // 设置错误信息
      this.error = message;
      
      // 3秒后自动清除错误信息
      setTimeout(() => {
        this.error = '';
      }, 3000);
    }
  }
}
</script>

<!-- scoped样式：只作用于当前组件 -->
<style scoped>
/* 首页主容器样式 */
.home {
  max-width: 1200px;      /* 最大宽度限制，在大屏幕上居中显示 */
  margin: 0 auto;         /* 水平居中 */
  padding: 20px;          /* 内边距 */
  position: relative;     /* 相对定位，为子元素的绝对定位提供参考 */
}

/* 选择.home的直接子元素，设置统一的下边距 */
.home > * {
  margin-bottom: 20px;    /* 为所有直接子元素添加底部间距 */
}

/* 加载状态样式 */
.loading {
  text-align: center;     /* 文字居中 */
  padding: 20px;          /* 内边距 */
  color: #666;            /* 文字颜色 - 灰色 */
}

/* 错误提示弹窗样式 */
.error-toast {
  position: fixed;        /* 固定定位，相对于视口 */
  top: 20px;              /* 距离顶部20px */
  left: 50%;              /* 水平居中起点 */
  transform: translateX(-50%); /* 水平居中修正 */
  background-color: #ff5252;  /* 背景色 - 红色 */
  color: white;           /* 文字颜色 - 白色 */
  padding: 10px 20px;     /* 内边距 */
  border-radius: 4px;     /* 圆角边框 */
  z-index: 1000;          /* 层级，确保在最上层显示 */
  animation: fadeIn 0.3s ease; /* 淡入动画效果 */
}

/* 淡入动画定义 */
@keyframes fadeIn {
  from { 
    opacity: 0;                     /* 起始透明度：完全透明 */
    transform: translate(-50%, -20px); /* 起始位置：向上偏移20px */
  }
  to { 
    opacity: 1;                     /* 结束透明度：完全不透明 */
    transform: translate(-50%, 0);  /* 结束位置：正常位置 */
  }
}

/* 媒体查询：响应式设计，适配移动设备 */
@media (max-width: 768px) {
  .home {
    padding: 10px;  /* 在移动设备上减少内边距 */
  }
}
</style>
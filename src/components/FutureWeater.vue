<template>
  <div class="future-weather">
    <div class="weather-header">
      <h3 class="location-title">{{ locationName }}未来24小时天气</h3>
      <div class="update-time">最后更新时间: {{ updateTime }}</div>
    </div>
    
    <!-- 天气卡片列表 -->
    <div class="weather-cards">
      <div 
        v-for="hour in currentPageData" 
        :key="hour.fxTime" 
        class="weather-card"
      >
        <div class="time">{{ formatTime(hour.fxTime) }}</div>
        <div class="weather-icon">
          <i :class="getWeatherIcon(hour.text)"></i>
        </div>
        <div class="weather-info">
          <div class="temperature">{{ hour.temp }}°</div>
          <div class="weather-text">{{ hour.text }}</div>
        </div>
      </div>
    </div>
    
    <!-- 分页控件 -->
    <div class="pagination">
      <button 
        :disabled="currentPage === 1" 
        @click="prevPage"
        class="page-btn"
      >
        上一页
      </button>
      <span class="page-info">第 {{ currentPage }} 页 / 共 {{ totalPages }} 页</span>
      <button 
        :disabled="currentPage === totalPages" 
        @click="nextPage"
        class="page-btn"
      >
        下一页
      </button>
    </div>
  </div>
</template>

<script>
import axios from "axios";
import dayjs from "dayjs";
import { KEY, API_24H } from "@/common/constrant";
import { mapState } from 'vuex';

export default {
  name: 'FutureWeather',
  
  data() {
    return {
      hourly: [],           // 原始小时数据
      updateTime: "",       // 数据更新时间
      currentPage: 1,       // 当前页码
      pageSize: 8,          // 每页显示的项目数
    };
  },
  
  computed: {
    ...mapState({
      location: state => state.location,
    }),
    
    locationName() {
      return this.location?.name || '未知地点';
    },
    
    // 计算总页数
    totalPages() {
      return Math.ceil(this.hourly.length / this.pageSize);
    },
    
    // 获取当前页的数据
    currentPageData() {
      const startIndex = (this.currentPage - 1) * this.pageSize;
      const endIndex = startIndex + this.pageSize;
      return this.hourly.slice(startIndex, endIndex);
    }
  },
  
  methods: {
    /**
     * 获取天气数据
     */
    getData() {
      if (!this.location?.id) {
        console.warn('Location ID not available');
        return;
      }

      axios
        .get(API_24H, {
          params: {
            key: KEY,
            location: this.location.id,
          },
        })
        .then((res) => {
          if (res.data.code === "200") {
            this.hourly = res.data.hourly;
            this.updateTime = dayjs(res.data.updateTime).format("YYYY-MM-DD HH:mm:ss");
            this.currentPage = 1; // 重置到第一页
          } else {
            console.error('API returned error:', res.data);
          }
        })
        .catch(error => {
          console.error('Error fetching weather data:', error);
        });
    },
    
    /**
     * 格式化时间，显示为 HH:mm 格式
     */
    formatTime(timeString) {
      return dayjs(timeString).format("HH:mm");
    },
    
    /**
     * 根据天气文本返回对应的图标类名
     */
    getWeatherIcon(weatherText) {
      const iconMap = {
        '晴': 'icon-sunny',
        '多云': 'icon-cloudy',
        '阴': 'icon-cloudy',
        '小雨': 'icon-rain',
        '中雨': 'icon-rain',
        '大雨': 'icon-heavy-rain',
        '暴雨': 'icon-heavy-rain',
        '雷阵雨': 'icon-thunder',
        '雪': 'icon-snow',
        '雾': 'icon-fog',
        '霾': 'icon-fog',
        '雨夹雪': 'icon-sleet'
      };
      
      // 根据天气文本返回对应的图标类名
      for (const [key, value] of Object.entries(iconMap)) {
        if (weatherText.includes(key)) {
          return value;
        }
      }
      
      // 默认返回多云图标
      return 'icon-cloudy';
    },
    
    /**
     * 上一页
     */
    prevPage() {
      if (this.currentPage > 1) {
        this.currentPage--;
      }
    },
    
    /**
     * 下一页
     */
    nextPage() {
      if (this.currentPage < this.totalPages) {
        this.currentPage++;
      }
    }
  },
  
  mounted() {
    if (this.location?.id) {
      this.getData();
    }
  },
  
  watch: {
    'location.id': {
      handler(newVal) {
        if (newVal) {
          this.getData();
        }
      },
      immediate: true
    }
  },
};
</script>

<style scoped>
.future-weather {
  padding: 20px;
  max-width: 1200px;
  margin: 0 auto;
}

.weather-header {
  text-align: center;
  margin-bottom: 30px;
}

.location-title {
  font-size: 1.5em;
  color: #333;
  margin: 0 0 10px 0;
}

.update-time {
  color: #666;
  font-size: 0.9em;
}

/* 天气卡片容器 - 桌面端8列布局 */
.weather-cards {
  display: grid;
  grid-template-columns: repeat(8, 1fr);
  gap: 12px;
  margin-bottom: 24px;
}

/* 单个天气卡片 */
.weather-card {
  background: #f8f9fa;
  border-radius: 8px;
  padding: 12px 8px;
  text-align: center;
  box-shadow: 0 1px 3px rgba(0, 0, 0, 0.1);
  transition: all 0.2s ease;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 100px;
}

.weather-card:hover {
  transform: translateY(-1px);
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.15);
}

.time {
  font-size: 12px;
  color: #666;
  margin-bottom: 6px;
  font-weight: 500;
}

.weather-icon {
  margin: 4px 0;
  height: 20px;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
}

/* 天气图标样式 */
.weather-icon i {
  font-size: 16px;
  color: #1890ff;
}

/* 自定义图标样式 */
.icon-sunny:before { content: "☀️"; }
.icon-cloudy:before { content: "☁️"; }
.icon-rain:before { content: "🌧️"; }
.icon-heavy-rain:before { content: "⛈️"; }
.icon-thunder:before { content: "⛈️"; }
.icon-snow:before { content: "❄️"; }
.icon-fog:before { content: "🌫️"; }
.icon-sleet:before { content: "🌨️"; }

/* 天气信息容器 */
.weather-info {
  margin-top: auto;
}

.temperature {
  font-size: 14px;
  font-weight: bold;
  color: #333;
  margin-bottom: 2px;
}

.weather-text {
  font-size: 11px;
  color: #666;
  line-height: 1.2;
}

/* 分页控件 */
.pagination {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 16px;
  margin-top: 20px;
}

.page-btn {
  padding: 8px 16px;
  border: 1px solid #dcdfe6;
  background: #fff;
  border-radius: 4px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 14px;
}

.page-btn:hover:not(:disabled) {
  background: #f5f7fa;
  border-color: #c6e2ff;
}

.page-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.page-info {
  color: #666;
  font-size: 14px;
  min-width: 120px;
  text-align: center;
}

/* 平板端适配 */
@media (max-width: 1024px) {
  .weather-cards {
    grid-template-columns: repeat(4, 1fr);
    gap: 10px;
  }
}

/* 移动端适配 */
@media (max-width: 768px) {
  .weather-cards {
    grid-template-columns: repeat(2, 1fr);
    gap: 8px;
  }
  
  .weather-card {
    padding: 10px 6px;
    min-height: 90px;
  }
  
  .location-title {
    font-size: 1.2em;
  }
  
  .update-time {
    font-size: 0.8em;
  }
  
  .future-weather {
    padding: 12px;
  }
  
  .weather-text {
    font-size: 10px;
  }
}

/* 小屏幕手机适配 */
@media (max-width: 480px) {
  .weather-cards {
    grid-template-columns: 1fr;
  }
  
  .pagination {
    flex-direction: column;
    gap: 8px;
  }
  
  .weather-card {
    min-height: 80px;
    flex-direction: row;
    align-items: center;
    text-align: left;
    padding: 10px 15px;
  }
  
  .time {
    width: 50px;
    margin-bottom: 0;
    margin-right: 10px;
  }
  
  .weather-icon {
    width: 30px;
    margin: 0 10px 0 0;
    justify-content: flex-start;
  }
  
  .weather-info {
    margin-top: 0;
    flex: 1;
  }
  
  .temperature {
    margin-bottom: 0;
  }
}
</style>``
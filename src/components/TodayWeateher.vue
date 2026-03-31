<template>
  <div class="today-weather">
    <div class="weather-header">
      <p class="location-title">
        <span>{{ location.name }}</span>
        今日天气
      </p>
      <p class="update-time">数据更新时间：{{ timeFormat }}</p>
    </div>
    <div class="weather-content">
      <div class="weather-icon">
        <i :class="iconNameDay"></i>
        <span class="weather-text">{{ todayWeather.textDay }}</span>
      </div>
      <div class="temperature-section">
        <p class="temp-max">最高温度：{{ todayWeather.tempMax }}°C</p>
        <p class="temp-min">最低温度：{{ todayWeather.tempMin }}°C</p>
      </div>
      <div class="weather-details">
        <p class="wind-info">白天：{{ todayWeather.windDirDay }} {{ todayWeather.windScaleDay }}级</p>
        <p class="wind-info">夜间：{{ todayWeather.windDirNight }} {{ todayWeather.windScaleNight }}级</p>
        <p class="humidity">湿度：{{ todayWeather.humidity }}%</p>
        <p class="pressure">气压：{{ todayWeather.pressure }} hPa</p>
      </div>
    </div>
  </div>
</template>

<script>
import axios from 'axios';
import { API_GRID, KEY } from '@/common/constrant';
import { mapState } from 'vuex';
import dayjs from 'dayjs';
import "qweather-icons/font/qweather-icons.css"

export default {
  name: 'TodayWeather',
  data() {
    return {
      todayWeather: {},
      updateTime: ""
    };
  },
  computed: {
    ...mapState([
      "location"
    ]),
    timeFormat: function (){
      return dayjs(this.updateTime).format('YYYY年MM月DD日 HH时mm分')
    },
    iconNameDay: function (){
      return 'qi-' + (this.todayWeather.iconDay || '999')
    },
    iconNameNight: function (){
      return 'qi-' + (this.todayWeather.iconNight || '999')
    }
  },
  mounted(){
    this.getData();
  },
  methods: {
    getData(){
      if (!this.location?.id) {
        console.warn('Location ID not available');
        return;
      }
      
      axios.get(API_GRID, {
        params: {
          key: KEY,
          location: this.location.id
        }
      }).then(res => {
        console.log('今日天气数据:', res.data);
        if (res.data.code === "200" && res.data.daily && res.data.daily.length > 0) {
          // 获取今天的数据（数组第一个元素）
          this.todayWeather = res.data.daily[0];
          this.updateTime = res.data.updateTime;
        } else {
          console.error('API returned error or no data:', res.data);
        }
      }).catch(error => {
        console.error('Error fetching today weather data:', error);
      })
    }
  },
  // 添加监听器
  watch: {
    location: {
      handler: function() {
        this.getData()
      },
      immediate: true,
      deep: true
    }
  }
}
</script>

<style scoped>
.today-weather {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 16px;
  padding: 20px;
  color: white;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
  margin-bottom: 20px;
}

.weather-header {
  text-align: center;
  margin-bottom: 20px;
}

.location-title {
  font-size: 1.4em;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.location-title span {
  margin-right: 8px;
}

.update-time {
  font-size: 0.9em;
  opacity: 0.8;
  margin: 0;
}

.weather-content {
  display: grid;
  grid-template-columns: 1fr 1fr 1fr;
  gap: 20px;
  align-items: center;
}

.weather-icon {
  text-align: center;
}

.weather-icon i {
  font-size: 3rem;
  display: block;
  margin-bottom: 8px;
}

.weather-text {
  font-size: 1.1em;
  font-weight: 500;
}

.temperature-section {
  text-align: center;
}

.temp-max {
  font-size: 1.3em;
  font-weight: bold;
  margin: 0 0 8px 0;
}

.temp-min {
  font-size: 1.1em;
  opacity: 0.9;
  margin: 0;
}

.weather-details {
  font-size: 0.9em;
}

.wind-info, .humidity, .pressure {
  margin: 0 0 6px 0;
  opacity: 0.9;
}

/* 响应式设计 */
@media (max-width: 768px) {
  .weather-content {
    grid-template-columns: 1fr;
    gap: 15px;
    text-align: center;
  }
  
  .weather-icon i {
    font-size: 2.5rem;
  }
  
  .today-weather {
    padding: 15px;
  }
  
  .location-title {
    font-size: 1.2em;
  }
}

@media (max-width: 480px) {
  .today-weather {
    padding: 12px;
  }
  
  .weather-icon i {
    font-size: 2rem;
  }
  
  .temp-max {
    font-size: 1.1em;
  }
  
  .temp-min {
    font-size: 1em;
  }
}
</style>
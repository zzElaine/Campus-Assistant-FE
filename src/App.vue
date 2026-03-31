<template>
  <div id="app">
    <!-- 网页标题 -->
    <div class="app-header">
      <div class="header-content">
        <div class="logo">
          <div class="logo-icon">
            <i class="qi-101"></i>
          </div>
          <div class="title-container">
            <h1 class="main-title">
              <span class="title-cn">校园生活小助手</span>
              <span class="title-en">Campus Life Assistant</span>
            </h1>
          </div>
        </div>
        <div class="header-info">
          <div class="campus-info">
            <i class="qi-154"></i>
            <span>智慧校园 · 便捷生活</span>
          </div>
          <!-- 用户信息区域 -->
          <div class="user-welcome" v-if="currentUser">
            <div class="user-details">
              <div class="welcome-text">欢迎，{{ currentUser.username }} (ID: {{ currentUser.id }})~</div>
            </div>
            <button class="logout-btn" @click="onLogout">退出</button>
          </div>
        </div>
      </div>
    </div>

    <!-- 导航栏 -->
    <nav>
      <router-link to="/">天气预报</router-link> 
      <router-link to="/about">失物招领</router-link>
    </nav>
    
    <!-- 路由视图容器 -->
    <router-view/>
  </div>
</template>

<script>
export default {
  name: 'App',
  data() {
    return {
      currentUser: null
    }
  },
  methods: {
    // 从localStorage获取用户信息
    getUserInfo() {
      try {
        const userInfo = localStorage.getItem('userInfo')
        if (userInfo) {
          this.currentUser = JSON.parse(userInfo)
        }
      } catch (error) {
        console.error('获取用户信息失败:', error)
        this.currentUser = null
      }
    },
    
    // 退出登录
    onLogout() {
      if (confirm('确定要退出登录吗？')) {
        localStorage.removeItem('token')
        localStorage.removeItem('userInfo')
        this.currentUser = null
        if (this.$route.path !== '/') {
          this.$router.push('/')
        }
      }
    }
  },
  mounted() {
    this.getUserInfo()
  }
}
</script>

<style>
/* 其他样式保持不变，只添加退出按钮样式 */
.user-welcome {
  margin-left: 100px;
  margin-right: 0px;
  color: white;
  text-align: right;
  display: flex;
  align-items: center;
  gap: 10px;
}

.user-details {
  line-height: 1.2;
  font-size: 12px;
  color: rgb(206, 200, 206);
}

.logout-btn {
  background: rgba(255, 255, 255, 0.2);
  border: 1px solid rgba(255, 255, 255, 0.3);
  color: white;
  padding: 4px 12px;
  border-radius: 15px;
  cursor: pointer;
  font-size: 12px;
  transition: all 0.3s ease;
}

.logout-btn:hover {
  background: rgba(255, 255, 255, 0.3);
  transform: translateY(-1px);
}

/* 其他原有样式保持不变 */
#app {
  font-family: 'Helvetica Neue', Arial, 'PingFang SC', 'Microsoft YaHei', sans-serif;
  -webkit-font-smoothing: antialiased;
  -moz-osx-font-smoothing: grayscale;
  color: #2c3e50;
  min-height: 100vh;
  background: linear-gradient(135deg, #f5f7fa 0%, #e4efe9 100%);
}

.app-header {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  padding: 25px 0;
  box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3);
  position: relative;
  overflow: hidden;
}

.app-header::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: url("data:image/svg+xml,%3Csvg width='60' height='60' viewBox='0 0 60 60' xmlns='http://www.w3.org/2000/svg'%3E%3Cg fill='none' fill-rule='evenodd'%3E%3Cg fill='%23ffffff' fill-opacity='0.1'%3E%3Ccircle cx='30' cy='30' r='4'/%3E%3C/g%3E%3C/g%3E%3C/svg%3E");
  animation: float 20s infinite linear;
}

@keyframes float {
  0% { transform: translate(0, 0) rotate(0deg); }
  100% { transform: translate(-50px, -50px) rotate(360deg); }
}

.header-content {
  max-width: 1200px;
  margin: 0 auto;
  padding: 0 20px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  position: relative;
  z-index: 2;
}

.logo {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logo-icon {
  width: 60px;
  height: 60px;
  background: rgba(255, 255, 255, 0.2);
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  backdrop-filter: blur(10px);
  border: 2px solid rgba(255, 255, 255, 0.3);
}

.logo-icon i {
  font-size: 28px;
  color: white;
}

.title-container {
  text-align: left;
}

.main-title {
  margin: 0;
  line-height: 1.2;
}

.title-cn {
  display: block;
  font-size: 28px;
  font-weight: 700;
  color: white;
  text-shadow: 2px 2px 4px rgba(0, 0, 0, 0.3);
  margin-bottom: 4px;
  letter-spacing: 1px;
}

.title-en {
  display: block;
  font-size: 16px;
  font-weight: 400;
  color: rgba(255, 255, 255, 0.9);
  text-shadow: 1px 1px 2px rgba(0, 0, 0, 0.2);
  letter-spacing: 2px;
  text-transform: uppercase;
}

.header-info {
  display: flex;
  align-items: center;
}

.campus-info {
  display: flex;
  align-items: center;
  gap: 8px;
  background: rgba(255, 255, 255, 0.2);
  padding: 8px 16px;
  border-radius: 20px;
  backdrop-filter: blur(10px);
  border: 1px solid rgba(255, 255, 255, 0.3);
}

.campus-info i {
  font-size: 16px;
  color: white;
}

.campus-info span {
  font-size: 14px;
  color: white;
  font-weight: 500;
}

nav {
  padding: 20px 30px;
  background: white;
  box-shadow: 0 2px 10px rgba(102, 126, 234, 0.1);
  border-bottom: 1px solid #e8eaf6;
}

nav a {
  font-weight: 600;
  color: #5d6d7e;
  text-decoration: none;
  padding: 10px 20px;
  margin: 0 10px;
  border-radius: 25px;
  transition: all 0.3s ease;
  position: relative;
  font-size: 16px;
}

nav a::before {
  content: '';
  position: absolute;
  bottom: -2px;
  left: 50%;
  width: 0;
  height: 2px;
  background: linear-gradient(135deg, #667eea, #764ba2);
  transition: all 0.3s ease;
  transform: translateX(-50%);
}

nav a:hover {
  color: #667eea;
  background: rgba(102, 126, 234, 0.05);
}

nav a:hover::before {
  width: 80%;
}

nav a.router-link-exact-active {
  color: #667eea;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
}

nav a.router-link-exact-active::before {
  width: 80%;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

/* 响应式设计 */
@media (max-width: 768px) {
  .header-content {
    flex-direction: column;
    gap: 15px;
    text-align: center;
  }
  
  .logo {
    justify-content: center;
  }
  
  .title-container {
    text-align: center;
  }
  
  .title-cn {
    font-size: 24px;
  }
  
  .title-en {
    font-size: 14px;
  }
  
  .logo-icon {
    width: 50px;
    height: 50px;
  }
  
  .logo-icon i {
    font-size: 24px;
  }
  
  nav {
    padding: 15px 20px;
  }
  
  nav a {
    padding: 8px 16px;
    margin: 0 5px;
    font-size: 14px;
  }
}

@media (max-width: 480px) {
  .app-header {
    padding: 20px 0;
  }
  
  .title-cn {
    font-size: 20px;
  }
  
  .title-en {
    font-size: 12px;
    letter-spacing: 1px;
  }
  
  .campus-info {
    padding: 6px 12px;
  }
  
  .campus-info span {
    font-size: 12px;
  }
  
  nav {
    padding: 10px 15px;
  }
  
  nav a {
    display: block;
    margin: 5px 0;
    padding: 10px;
  }
}
</style>
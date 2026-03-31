<!-- src/views/LoginView.vue -->
<template>
  <div class="login-container">
    <div class="login-box">
      <div class="login-header">
        <h2>校园生活小助手</h2>
        <p>Campus Life Assistant</p>
      </div>
      
      <!-- 登录/注册切换 -->
      <div class="tab-container">
        <div 
          :class="['tab-item', activeTab === 'login' ? 'active' : '']"
          @click="switchTab('login')"
        >
          登录
        </div>
        <div 
          :class="['tab-item', activeTab === 'register' ? 'active' : '']"
          @click="switchTab('register')"
        >
          注册
        </div>
      </div>
      
      <!-- 登录表单 -->
      <el-form
        v-if="activeTab === 'login'"
        ref="loginFormRef"
        :model="loginForm"
        :rules="loginRules"
        class="auth-form"
        @submit.prevent="handleLogin"
      >
        <el-form-item prop="username">
          <el-input
            v-model="loginForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          />
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="loginForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
            @keyup.enter="handleLogin"
          />
        </el-form-item>
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            class="auth-btn"
            :loading="loading"
            @click="handleLogin"
          >
            {{ loading ? '登录中...' : '登录' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <!-- 注册表单 -->
      <el-form
        v-else
        ref="registerFormRef"
        :model="registerForm"
        :rules="registerRules"
        class="auth-form"
        @submit.prevent="handleRegister"
      >
        <el-form-item prop="username">
          <el-input
            v-model="registerForm.username"
            placeholder="请输入用户名"
            size="large"
            prefix-icon="User"
          />
        </el-form-item>
        
        <el-form-item prop="password">
          <el-input
            v-model="registerForm.password"
            type="password"
            placeholder="请输入密码"
            size="large"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        
        <el-form-item prop="confirmPassword">
          <el-input
            v-model="registerForm.confirmPassword"
            type="password"
            placeholder="请确认密码"
            size="large"
            prefix-icon="Lock"
            show-password
          />
        </el-form-item>
        
        
        
        <el-form-item>
          <el-button
            type="primary"
            size="large"
            class="auth-btn"
            :loading="loading"
            @click="handleRegister"
          >
            {{ loading ? '注册中...' : '注册' }}
          </el-button>
        </el-form-item>
      </el-form>
      
      <div class="auth-footer">
        <p v-if="activeTab === 'login'">
          还没有账号？<span class="link" @click="switchTab('register')">立即注册</span>
        </p>
        <p v-else>
          已有账号？<span class="link" @click="switchTab('login')">立即登录</span>
        </p>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { ElMessage } from 'element-plus'
import { User, Lock, Avatar, Phone } from '@element-plus/icons-vue'

const router = useRouter()
const loading = ref(false)
const activeTab = ref('login') // 'login' 或 'register'

// 登录表单
const loginForm = reactive({
  username: '',
  password: ''
})

// 注册表单
const registerForm = reactive({
  username: '',
  password: '',
  confirmPassword: '',
  nickname: '',
  phone: ''
})

// 登录表单验证规则
const loginRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' }
  ]
}

// 注册表单验证规则
const registerRules = {
  username: [
    { required: true, message: '请输入用户名', trigger: 'blur' },
    { min: 3, max: 20, message: '用户名长度在 3 到 20 个字符', trigger: 'blur' },
    { pattern: /^[a-zA-Z0-9_]+$/, message: '用户名只能包含字母、数字和下划线', trigger: 'blur' }
  ],
  password: [
    { required: true, message: '请输入密码', trigger: 'blur' },
    { min: 6, max: 20, message: '密码长度在 6 到 20 个字符', trigger: 'blur' },
    { pattern: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/, message: '密码必须包含大小写字母和数字', trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, message: '请确认密码', trigger: 'blur' },
    { 
      validator: (rule, value, callback) => {
        if (value !== registerForm.password) {
          callback(new Error('两次输入的密码不一致'))
        } else {
          callback()
        }
      },
      trigger: 'blur'
    }
  ],
  nickname: [
    { max: 20, message: '昵称长度不能超过20个字符', trigger: 'blur' }
  ],
  phone: [
    { pattern: /^1[3-9]\d{9}$/, message: '请输入正确的手机号码', trigger: 'blur' }
  ]
}

const loginFormRef = ref()
const registerFormRef = ref()

// 切换登录/注册标签
const switchTab = (tab) => {
  activeTab.value = tab
  // 清空表单
  if (tab === 'login') {
    Object.assign(registerForm, {
      username: '',
      password: '',
      confirmPassword: '',
      nickname: '',
      phone: ''
    })
  } else {
    Object.assign(loginForm, {
      username: '',
      password: ''
    })
  }
}

// 处理登录
const handleLogin = async () => {
  if (!loginFormRef.value) return
  
  try {
    const valid = await loginFormRef.value.validate()
    if (!valid) return
    
    loading.value = true
    
    const response = await fetch('http://localhost:8081/login', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: loginForm.username,
        password: loginForm.password
      })
    })
    
    if (response.ok) {
      const data = await response.json()
      console.log('登录响应数据:', data) // 调试信息
      
      if (data.code === 1) {
        // 正确解析后端返回的数据结构
        // data.data 包含 { id: 1, username: "user1" }
        const userData = data.data
        
        // 保存登录状态，包含用户ID和用户名
        localStorage.setItem('token', 'mock-token')
        localStorage.setItem('userInfo', JSON.stringify({
          id: userData.id,           // 正确读取ID
          username: userData.username // 正确读取用户名
        }))
        
        ElMessage.success('登录成功')
        router.push('/')
      } else {
        ElMessage.error(data.msg || '登录失败')
      }
    } else {
      ElMessage.error('登录失败，请检查网络连接')
    }
  } catch (error) {
    console.error('登录错误:', error)
    
    // 开发阶段：模拟登录成功
    if (process.env.NODE_ENV === 'development') {
      // 模拟返回的数据结构
      localStorage.setItem('token', 'dev-mock-token')
      localStorage.setItem('userInfo', JSON.stringify({ 
        id: 999, 
        username: loginForm.username 
      }))
      ElMessage.success('开发模式：模拟登录成功')
      router.push('/')
    } else {
      ElMessage.error('登录失败，请重试')
    }
  } finally {
    loading.value = false
  }
}

// 处理注册
const handleRegister = async () => {
  if (!registerFormRef.value) return
  
  try {
    const valid = await registerFormRef.value.validate()
    if (!valid) return
    
    loading.value = true
    
    console.log('发送注册请求:', {
      username: registerForm.username,
      password: registerForm.password
    })
    
    const response = await fetch('http://localhost:8081/login/register', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        username: registerForm.username,
        password: registerForm.password
      })
    })
    
    console.log('响应状态:', response.status, response.statusText)
    
    if (response.ok) {
      const data = await response.json()
      console.log('完整响应数据:', data)
      
      if (data.code === 1) {
        ElMessage.success('注册成功，请登录')
        
        // 关键修改：同时设置用户名和密码
        loginForm.username = registerForm.username
        loginForm.password = registerForm.password  // 添加这一行
        
        switchTab('login')
      } else {
        console.log('错误信息:', data.msg)
        ElMessage.error(data.msg || '注册失败')
      }
    } else {
      console.log('HTTP错误:', response.status)
      ElMessage.error(`注册失败: ${response.status} ${response.statusText}`)
    }
  } catch (error) {
    console.error('注册错误详情:', error)
    ElMessage.error('注册失败，请重试')
  } finally {
    loading.value = false
  }
}
</script>

<style scoped>
.login-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
}

.login-box {
  width: 400px;
  padding: 40px;
  background: white;
  border-radius: 10px;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
}

.login-header {
  text-align: center;
  margin-bottom: 30px;
}

.login-header h2 {
  color: #333;
  margin-bottom: 8px;
  font-size: 24px;
}

.login-header p {
  color: #666;
  font-size: 14px;
}

/* 标签切换样式 */
.tab-container {
  display: flex;
  margin-bottom: 30px;
  border-bottom: 1px solid #e8e8e8;
}

.tab-item {
  flex: 1;
  text-align: center;
  padding: 12px 0;
  cursor: pointer;
  color: #666;
  font-weight: 500;
  transition: all 0.3s ease;
  position: relative;
}

.tab-item:hover {
  color: #667eea;
}

.tab-item.active {
  color: #667eea;
  font-weight: 600;
}

.tab-item.active::after {
  content: '';
  position: absolute;
  bottom: -1px;
  left: 50%;
  transform: translateX(-50%);
  width: 60%;
  height: 2px;
  background: linear-gradient(135deg, #667eea, #764ba2);
}

.auth-form {
  margin-bottom: 20px;
}

.auth-btn {
  width: 100%;
  margin-top: 10px;
}

.auth-footer {
  text-align: center;
  color: #999;
  font-size: 14px;
}

.link {
  color: #667eea;
  cursor: pointer;
  text-decoration: none;
  font-weight: 500;
}

.link:hover {
  text-decoration: underline;
}

/* 响应式设计 */
@media (max-width: 480px) {
  .login-box {
    width: 90%;
    padding: 30px 20px;
    margin: 20px;
  }
  
  .login-header h2 {
    font-size: 20px;
  }
  
  .tab-item {
    padding: 10px 0;
    font-size: 14px;
  }
}
</style>
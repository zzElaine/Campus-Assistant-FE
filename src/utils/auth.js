// src/utils/auth.js

// 检查是否已登录
export const checkAuth = () => {
  const token = localStorage.getItem('token')
  return !!token
}

// 获取用户信息
export const getUserInfo = () => {
  try {
    const userInfo = localStorage.getItem('userInfo')
    return userInfo ? JSON.parse(userInfo) : null
  } catch {
    return null
  }
}

// 登录
export const login = (token, userInfo) => {
  localStorage.setItem('token', token)
  localStorage.setItem('userInfo', JSON.stringify(userInfo))
}

// 登出
export const logout = () => {
  localStorage.removeItem('token')
  localStorage.removeItem('userInfo')
  window.location.href = '/login'
}

// 获取token
export const getToken = () => {
  return localStorage.getItem('token')
}
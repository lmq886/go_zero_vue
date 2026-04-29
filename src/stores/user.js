import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import { getUserInfo, login as loginApi, logout as logoutApi } from '@/api/user'

export const useUserStore = defineStore('user', () => {
  const token = ref(localStorage.getItem('token') || '')
  const userInfo = ref(null)
  const permissions = ref([])
  const roles = ref([])

  const isAuthenticated = computed(() => !!token.value)

  // 初始化认证状态
  function initAuth() {
    if (token.value) {
      // 验证 token 是否有效，获取用户信息
      fetchUserInfo()
    }
  }

  // 获取用户信息
  async function fetchUserInfo() {
    try {
      const response = await getUserInfo()
      userInfo.value = response.data
      // 假设返回的数据中有 permissions 和 roles 字段
      if (response.data.permissions) {
        permissions.value = response.data.permissions
      }
      if (response.data.roles) {
        roles.value = response.data.roles
      }
    } catch (error) {
      console.error('获取用户信息失败:', error)
      // 如果获取失败，可能是 token 过期，清除登录状态
      logout()
      throw error
    }
  }

  // 登录
  async function login(loginForm) {
    try {
      const response = await loginApi(loginForm)
      // 假设返回的数据结构包含 token 字段
      const { token: newToken } = response.data
      token.value = newToken
      localStorage.setItem('token', newToken)
      
      // 登录成功后获取用户信息
      await fetchUserInfo()
      return response
    } catch (error) {
      console.error('登录失败:', error)
      throw error
    }
  }

  // 登出
  async function logout() {
    try {
      if (token.value) {
        await logoutApi()
      }
    } catch (error) {
      console.error('登出 API 调用失败:', error)
    } finally {
      // 无论 API 调用是否成功，都清除本地状态
      token.value = ''
      userInfo.value = null
      permissions.value = []
      roles.value = []
      localStorage.removeItem('token')
    }
  }

  // 更新用户信息
  function updateUserInfo(info) {
    userInfo.value = { ...userInfo.value, ...info }
  }

  return {
    token,
    userInfo,
    permissions,
    roles,
    isAuthenticated,
    initAuth,
    fetchUserInfo,
    login,
    logout,
    updateUserInfo
  }
})

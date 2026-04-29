import { defineStore } from 'pinia'
import { ref, computed } from 'vue'

export const useAppStore = defineStore('app', () => {
  // 状态
  const sidebar = ref({
    opened: localStorage.getItem('sidebarStatus') !== '0',
    withoutAnimation: false
  })
  
  const device = ref('desktop')
  const size = ref(localStorage.getItem('app-size') || 'default')
  const loading = ref(false)
  const language = ref(localStorage.getItem('language') || 'zh-CN')

  // 计算属性
  const getSidebarStatus = computed(() => sidebar.value.opened)
  const getDevice = computed(() => device.value)
  const getSize = computed(() => size.value)
  const isLoading = computed(() => loading.value)

  // 切换侧边栏
  function toggleSidebar(withoutAnimation = false) {
    sidebar.value.opened = !sidebar.value.opened
    sidebar.value.withoutAnimation = withoutAnimation
    localStorage.setItem('sidebarStatus', sidebar.value.opened ? '1' : '0')
  }

  // 关闭侧边栏
  function closeSidebar(withoutAnimation = false) {
    sidebar.value.opened = false
    sidebar.value.withoutAnimation = withoutAnimation
    localStorage.setItem('sidebarStatus', '0')
  }

  // 设置设备类型
  function setDevice(deviceType) {
    device.value = deviceType
  }

  // 设置尺寸
  function setSize(sizeValue) {
    size.value = sizeValue
    localStorage.setItem('app-size', sizeValue)
  }

  // 设置加载状态
  function setLoading(status) {
    loading.value = status
  }

  // 设置语言
  function setLanguage(lang) {
    language.value = lang
    localStorage.setItem('language', lang)
  }

  return {
    sidebar,
    device,
    size,
    loading,
    language,
    getSidebarStatus,
    getDevice,
    getSize,
    isLoading,
    toggleSidebar,
    closeSidebar,
    setDevice,
    setSize,
    setLoading,
    setLanguage
  }
})

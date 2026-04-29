import { get, post, put, del } from '@/utils/request'

/**
 * 获取系统信息
 */
export function getSystemInfo() {
  return get('/system/info')
}

/**
 * 获取菜单列表
 */
export function getMenuList() {
  return get('/menu/list')
}

/**
 * 获取当前用户的菜单
 */
export function getUserMenus() {
  return get('/menu/user')
}

/**
 * 创建菜单
 * @param {Object} data - 菜单信息
 */
export function createMenu(data) {
  return post('/menu', data)
}

/**
 * 更新菜单
 * @param {Object} data - 菜单信息
 */
export function updateMenu(data) {
  return put(`/menu/${data.id}`, data)
}

/**
 * 删除菜单
 * @param {Number} id - 菜单 ID
 */
export function deleteMenu(id) {
  return del(`/menu/${id}`)
}

/**
 * 获取字典列表
 * @param {String} type - 字典类型
 */
export function getDictionaryList(type) {
  return get(`/dictionary/${type}`)
}

/**
 * 上传文件
 * @param {FormData} formData - 表单数据
 * @param {Function} onUploadProgress - 上传进度回调
 */
export function uploadFile(formData, onUploadProgress) {
  return post('/file/upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    },
    onUploadProgress
  })
}

/**
 * 批量上传文件
 * @param {FormData} formData - 表单数据
 */
export function batchUploadFiles(formData) {
  return post('/file/batch-upload', formData, {
    headers: {
      'Content-Type': 'multipart/form-data'
    }
  })
}

/**
 * 导出数据
 * @param {String} url - 导出接口地址
 * @param {Object} params - 查询参数
 * @param {String} fileName - 文件名
 */
export function exportData(url, params, fileName) {
  return get(url, params, {
    responseType: 'blob'
  }).then(response => {
    const blob = new Blob([response.data])
    const link = document.createElement('a')
    link.href = URL.createObjectURL(blob)
    link.download = fileName || 'export.xlsx'
    link.click()
    URL.revokeObjectURL(link.href)
  })
}

/**
 * 获取验证码
 * @param {String} type - 验证码类型 (image, sms, email)
 */
export function getCaptcha(type = 'image') {
  return get(`/captcha/${type}`)
}

/**
 * 验证验证码
 * @param {String} key - 验证码 key
 * @param {String} code - 验证码值
 */
export function verifyCaptcha(key, code) {
  return post('/captcha/verify', { key, code })
}

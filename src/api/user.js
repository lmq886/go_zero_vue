import { get, post, put, del } from '@/utils/request'

/**
 * 用户登录
 * @param {Object} data - 登录信息 { username, password }
 */
export function login(data) {
  return post('/user/login', data)
}

/**
 * 用户注册
 * @param {Object} data - 注册信息 { username, password, email }
 */
export function register(data) {
  return post('/user/register', data)
}

/**
 * 用户登出
 */
export function logout() {
  return post('/user/logout')
}

/**
 * 获取当前用户信息
 */
export function getUserInfo() {
  return get('/user/info')
}

/**
 * 更新用户信息
 * @param {Object} data - 用户信息
 */
export function updateUserInfo(data) {
  return put('/user/info', data)
}

/**
 * 修改密码
 * @param {Object} data - 密码信息 { oldPassword, newPassword }
 */
export function changePassword(data) {
  return put('/user/password', data)
}

/**
 * 获取用户列表
 * @param {Object} params - 查询参数 { page, pageSize, keyword }
 */
export function getUserList(params) {
  return get('/user/list', params)
}

/**
 * 根据 ID 获取用户详情
 * @param {Number} id - 用户 ID
 */
export function getUserById(id) {
  return get(`/user/${id}`)
}

/**
 * 创建用户
 * @param {Object} data - 用户信息
 */
export function createUser(data) {
  return post('/user', data)
}

/**
 * 更新用户
 * @param {Object} data - 用户信息
 */
export function updateUser(data) {
  return put(`/user/${data.id}`, data)
}

/**
 * 删除用户
 * @param {Number} id - 用户 ID
 */
export function deleteUser(id) {
  return del(`/user/${id}`)
}

/**
 * 批量删除用户
 * @param {Array} ids - 用户 ID 数组
 */
export function batchDeleteUsers(ids) {
  return del('/user/batch', { ids })
}

/**
 * 重置用户密码
 * @param {Number} id - 用户 ID
 */
export function resetUserPassword(id) {
  return put(`/user/${id}/reset-password`)
}

/**
 * 切换用户状态
 * @param {Number} id - 用户 ID
 * @param {Number} status - 状态 (1: 启用, 0: 禁用)
 */
export function toggleUserStatus(id, status) {
  return put(`/user/${id}/status`, { status })
}

<template>
  <div class="settings-container">
    <el-row :gutter="20">
      <el-col :span="6">
        <el-card shadow="hover">
          <el-menu
            :default-active="activeMenu"
            class="settings-menu"
            @select="handleMenuSelect"
          >
            <el-menu-item index="basic">
              <el-icon><Setting /></el-icon>
              <span>基本设置</span>
            </el-menu-item>
            <el-menu-item index="security">
              <el-icon><Lock /></el-icon>
              <span>安全设置</span>
            </el-menu-item>
            <el-menu-item index="notification">
              <el-icon><Bell /></el-icon>
              <span>通知设置</span>
            </el-menu-item>
            <el-menu-item index="about">
              <el-icon><InfoFilled /></el-icon>
              <span>关于</span>
            </el-menu-item>
          </el-menu>
        </el-card>
      </el-col>
      <el-col :span="18">
        <el-card shadow="hover" v-if="activeMenu === 'basic'">
          <template #header>
            <span>基本设置</span>
          </template>
          <el-form
            ref="basicFormRef"
            :model="basicForm"
            :rules="basicRules"
            label-width="100px"
            style="max-width: 600px"
          >
            <el-form-item label="网站名称">
              <el-input v-model="basicForm.siteName" placeholder="请输入网站名称" />
            </el-form-item>
            <el-form-item label="网站描述">
              <el-input
                v-model="basicForm.siteDescription"
                type="textarea"
                :rows="3"
                placeholder="请输入网站描述"
              />
            </el-form-item>
            <el-form-item label="网站Logo">
              <el-upload
                class="logo-uploader"
                :show-file-list="false"
                :on-success="handleLogoSuccess"
                :before-upload="beforeLogoUpload"
              >
                <img v-if="basicForm.siteLogo" :src="basicForm.siteLogo" class="logo" />
                <el-icon v-else class="logo-uploader-icon"><Plus /></el-icon>
              </el-upload>
              <div class="el-upload__tip">只能上传 jpg/png 文件，且不超过 500kb</div>
            </el-form-item>
            <el-form-item label="版权信息">
              <el-input v-model="basicForm.copyright" placeholder="请输入版权信息" />
            </el-form-item>
            <el-form-item label="联系邮箱">
              <el-input v-model="basicForm.contactEmail" placeholder="请输入联系邮箱" />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveBasic">保存设置</el-button>
              <el-button @click="handleResetBasic">重置</el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card shadow="hover" v-if="activeMenu === 'security'">
          <template #header>
            <span>安全设置</span>
          </template>
          <el-form
            ref="securityFormRef"
            :model="securityForm"
            :rules="securityRules"
            label-width="120px"
            style="max-width: 600px"
          >
            <el-divider content-position="left">修改密码</el-divider>
            <el-form-item label="原密码">
              <el-input
                v-model="securityForm.oldPassword"
                type="password"
                placeholder="请输入原密码"
                show-password
              />
            </el-form-item>
            <el-form-item label="新密码">
              <el-input
                v-model="securityForm.newPassword"
                type="password"
                placeholder="请输入新密码"
                show-password
              />
            </el-form-item>
            <el-form-item label="确认新密码">
              <el-input
                v-model="securityForm.confirmPassword"
                type="password"
                placeholder="请再次输入新密码"
                show-password
              />
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleChangePassword">修改密码</el-button>
            </el-form-item>

            <el-divider content-position="left">登录安全</el-divider>
            <el-form-item label="开启验证码">
              <el-switch v-model="securityForm.enableCaptcha" />
            </el-form-item>
            <el-form-item label="登录失败限制">
              <el-input-number
                v-model="securityForm.loginLimit"
                :min="1"
                :max="10"
              />
              <span class="input-tip">次后锁定</span>
            </el-form-item>
            <el-form-item label="会话超时">
              <el-input-number
                v-model="securityForm.sessionTimeout"
                :min="30"
                :max="1440"
              />
              <span class="input-tip">分钟</span>
            </el-form-item>
            <el-form-item>
              <el-button type="primary" @click="handleSaveSecurity">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card shadow="hover" v-if="activeMenu === 'notification'">
          <template #header>
            <span>通知设置</span>
          </template>
          <el-form
            ref="notificationFormRef"
            :model="notificationForm"
            label-width="120px"
            style="max-width: 600px"
          >
            <el-divider content-position="left">系统通知</el-divider>
            <el-form-item label="系统公告">
              <el-switch v-model="notificationForm.systemNotice" />
              <span class="input-tip">接收系统公告通知</span>
            </el-form-item>
            <el-form-item label="邮件通知">
              <el-switch v-model="notificationForm.emailNotice" />
              <span class="input-tip">重要信息通过邮件通知</span>
            </el-form-item>
            <el-form-item label="站内消息">
              <el-switch v-model="notificationForm.messageNotice" />
              <span class="input-tip">接收站内消息提醒</span>
            </el-form-item>

            <el-divider content-position="left">业务通知</el-divider>
            <el-form-item label="订单通知">
              <el-switch v-model="notificationForm.orderNotice" />
              <span class="input-tip">订单状态变更时通知</span>
            </el-form-item>
            <el-form-item label="支付通知">
              <el-switch v-model="notificationForm.paymentNotice" />
              <span class="input-tip">支付成功时通知</span>
            </el-form-item>

            <el-form-item>
              <el-button type="primary" @click="handleSaveNotification">保存设置</el-button>
            </el-form-item>
          </el-form>
        </el-card>

        <el-card shadow="hover" v-if="activeMenu === 'about'">
          <template #header>
            <span>关于</span>
          </template>
          <div class="about-content">
            <el-descriptions title="系统信息" border :column="2">
              <el-descriptions-item label="系统名称">GoZero Vue</el-descriptions-item>
              <el-descriptions-item label="系统版本">v1.0.0</el-descriptions-item>
              <el-descriptions-item label="后端框架">Go-Zero</el-descriptions-item>
              <el-descriptions-item label="前端框架">Vue 3 + Vite</el-descriptions-item>
              <el-descriptions-item label="UI 组件">Element Plus</el-descriptions-item>
              <el-descriptions-item label="状态管理">Pinia</el-descriptions-item>
              <el-descriptions-item label="HTTP 客户端">Axios</el-descriptions-item>
              <el-descriptions-item label="路由管理">Vue Router</el-descriptions-item>
            </el-descriptions>

            <el-divider />

            <el-descriptions title="运行环境" border :column="2">
              <el-descriptions-item label="Node 版本">v18.x+</el-descriptions-item>
              <el-descriptions-item label="开发工具">Vite</el-descriptions-item>
              <el-descriptions-item label="包管理器">npm / yarn</el-descriptions-item>
              <el-descriptions-item label="开发模式">Hot Module Replacement</el-descriptions-item>
            </el-descriptions>

            <el-divider />

            <div class="tech-stack">
              <h4>技术栈</h4>
              <el-tag type="primary" style="margin: 5px;">Vue 3</el-tag>
              <el-tag type="success" style="margin: 5px;">Vite</el-tag>
              <el-tag type="warning" style="margin: 5px;">Pinia</el-tag>
              <el-tag type="danger" style="margin: 5px;">Vue Router</el-tag>
              <el-tag type="info" style="margin: 5px;">Axios</el-tag>
              <el-tag type="primary" style="margin: 5px;">Element Plus</el-tag>
              <el-tag type="success" style="margin: 5px;">Go-Zero</el-tag>
            </div>

            <el-divider />

            <div class="links">
              <h4>相关链接</h4>
              <el-link href="https://github.com/lmq886/go_zero" target="_blank" type="primary">
                GitHub: go_zero
              </el-link>
              <br />
              <el-link href="https://vuejs.org/" target="_blank" type="primary">
                Vue.js 官方文档
              </el-link>
              <br />
              <el-link href="https://element-plus.org/" target="_blank" type="primary">
                Element Plus 官方文档
              </el-link>
              <br />
              <el-link href="https://go-zero.dev/" target="_blank" type="primary">
                Go-Zero 官方文档
              </el-link>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { ElMessage } from 'element-plus'
import { Setting, Lock, Bell, InfoFilled, Plus } from '@element-plus/icons-vue'

// 当前激活的菜单
const activeMenu = ref('basic')

// 菜单选择
const handleMenuSelect = (index) => {
  activeMenu.value = index
}

// 基本设置
const basicFormRef = ref(null)
const basicForm = reactive({
  siteName: 'GoZero 管理系统',
  siteDescription: '一个基于 Go-Zero 和 Vue 3 的现代化管理系统',
  siteLogo: '',
  copyright: 'Copyright © 2024 GoZero',
  contactEmail: 'contact@example.com'
})

const basicRules = {
  siteName: [
    { required: true, message: '请输入网站名称', trigger: 'blur' }
  ]
}

// Logo 上传
const handleLogoSuccess = (response) => {
  basicForm.siteLogo = response.url
  ElMessage.success('Logo 上传成功')
}

const beforeLogoUpload = (file) => {
  const isJPGorPNG = file.type === 'image/jpeg' || file.type === 'image/png'
  const isLt500K = file.size / 1024 < 500

  if (!isJPGorPNG) {
    ElMessage.error('上传图片只能是 JPG/PNG 格式!')
    return false
  }
  if (!isLt500K) {
    ElMessage.error('上传图片大小不能超过 500KB!')
    return false
  }
  return true
}

// 保存基本设置
const handleSaveBasic = () => {
  basicFormRef.value.validate(async (valid) => {
    if (valid) {
      // 调用 API 保存设置
      ElMessage.success('保存成功')
    }
  })
}

// 重置基本设置
const handleResetBasic = () => {
  basicFormRef.value.resetFields()
}

// 安全设置
const securityFormRef = ref(null)
const securityForm = reactive({
  oldPassword: '',
  newPassword: '',
  confirmPassword: '',
  enableCaptcha: false,
  loginLimit: 5,
  sessionTimeout: 120
})

const validatePass = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请输入密码'))
  } else if (value.length < 6) {
    callback(new Error('密码长度不能少于6位'))
  } else {
    callback()
  }
}

const validateConfirmPass = (rule, value, callback) => {
  if (value === '') {
    callback(new Error('请再次输入密码'))
  } else if (value !== securityForm.newPassword) {
    callback(new Error('两次输入的密码不一致'))
  } else {
    callback()
  }
}

const securityRules = {
  oldPassword: [
    { required: true, message: '请输入原密码', trigger: 'blur' }
  ],
  newPassword: [
    { required: true, validator: validatePass, trigger: 'blur' }
  ],
  confirmPassword: [
    { required: true, validator: validateConfirmPass, trigger: 'blur' }
  ]
}

// 修改密码
const handleChangePassword = () => {
  securityFormRef.value.validate(async (valid) => {
    if (valid) {
      // 调用 API 修改密码
      ElMessage.success('密码修改成功')
      // 清空表单
      securityForm.oldPassword = ''
      securityForm.newPassword = ''
      securityForm.confirmPassword = ''
    }
  })
}

// 保存安全设置
const handleSaveSecurity = () => {
  // 调用 API 保存设置
  ElMessage.success('保存成功')
}

// 通知设置
const notificationFormRef = ref(null)
const notificationForm = reactive({
  systemNotice: true,
  emailNotice: true,
  messageNotice: true,
  orderNotice: true,
  paymentNotice: true
})

// 保存通知设置
const handleSaveNotification = () => {
  // 调用 API 保存设置
  ElMessage.success('保存成功')
}
</script>

<style scoped>
.settings-container {
  width: 100%;
}

.settings-menu {
  border-right: none;
}

.logo-uploader {
  width: 100px;
  height: 100px;
  border: 1px dashed #d9d9d9;
  border-radius: 6px;
  cursor: pointer;
  position: relative;
  overflow: hidden;
  transition: 0.3s;
}

.logo-uploader:hover {
  border-color: #409eff;
}

.logo-uploader-icon {
  font-size: 28px;
  color: #8c939d;
  width: 100px;
  height: 100px;
  line-height: 100px;
  text-align: center;
}

.logo {
  width: 100%;
  display: block;
}

.input-tip {
  margin-left: 10px;
  color: #909399;
  font-size: 14px;
}

.about-content {
  padding: 10px;
}

.tech-stack, .links {
  margin-top: 20px;
}

.tech-stack h4, .links h4 {
  margin-bottom: 15px;
  color: #303133;
}
</style>

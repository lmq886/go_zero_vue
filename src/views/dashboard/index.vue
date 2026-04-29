<template>
  <div class="dashboard-container">
    <el-row :gutter="20" class="stats-row">
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon blue">
              <el-icon><UserFilled /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.users }}</div>
              <div class="stat-label">用户总数</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend up">
              <el-icon><TrendCharts /></el-icon>
              12%
            </span>
            <span class="time">较上周</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon green">
              <el-icon><Document /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.orders }}</div>
              <div class="stat-label">订单总数</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend up">
              <el-icon><TrendCharts /></el-icon>
              8%
            </span>
            <span class="time">较上周</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon orange">
              <el-icon><Money /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">¥{{ stats.revenue }}</div>
              <div class="stat-label">总收入</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend down">
              <el-icon><TrendCharts /></el-icon>
              3%
            </span>
            <span class="time">较上周</span>
          </div>
        </el-card>
      </el-col>
      <el-col :span="6">
        <el-card shadow="hover" class="stat-card">
          <div class="stat-content">
            <div class="stat-icon purple">
              <el-icon><ChatDotRound /></el-icon>
            </div>
            <div class="stat-info">
              <div class="stat-value">{{ stats.messages }}</div>
              <div class="stat-label">消息数量</div>
            </div>
          </div>
          <div class="stat-footer">
            <span class="trend up">
              <el-icon><TrendCharts /></el-icon>
              25%
            </span>
            <span class="time">较上周</span>
          </div>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="content-row">
      <el-col :span="16">
        <el-card shadow="hover" class="chart-card">
          <template #header>
            <div class="card-header">
              <span>访问趋势</span>
              <el-radio-group v-model="chartType" size="small">
                <el-radio-button label="week">本周</el-radio-button>
                <el-radio-button label="month">本月</el-radio-button>
                <el-radio-button label="year">本年</el-radio-button>
              </el-radio-group>
            </div>
          </template>
          <div class="chart-placeholder">
            <el-empty description="图表区域" />
          </div>
        </el-card>
      </el-col>
      <el-col :span="8">
        <el-card shadow="hover" class="task-card">
          <template #header>
            <div class="card-header">
              <span>待办事项</span>
              <el-button type="primary" link size="small">添加</el-button>
            </div>
          </template>
          <el-table :data="tasks" style="width: 100%">
            <el-table-column prop="name" label="任务名称" min-width="150">
              <template #default="scope">
                <span :class="{ 'task-done': scope.row.done }">{{ scope.row.name }}</span>
              </template>
            </el-table-column>
            <el-table-column prop="status" label="状态" width="80" align="center">
              <template #default="scope">
                <el-tag :type="scope.row.done ? 'success' : 'warning'" size="small">
                  {{ scope.row.done ? '已完成' : '进行中' }}
                </el-tag>
              </template>
            </el-table-column>
          </el-table>
        </el-card>
      </el-col>
    </el-row>

    <el-row :gutter="20" class="content-row">
      <el-col :span="12">
        <el-card shadow="hover" class="activity-card">
          <template #header>
            <div class="card-header">
              <span>最近活动</span>
            </div>
          </template>
          <el-timeline>
            <el-timeline-item
              v-for="(activity, index) in activities"
              :key="index"
              :timestamp="activity.timestamp"
              placement="top"
              :type="activity.type"
            >
              <el-card shadow="never">
                <h4>{{ activity.title }}</h4>
                <p>{{ activity.description }}</p>
              </el-card>
            </el-timeline-item>
          </el-timeline>
        </el-card>
      </el-col>
      <el-col :span="12">
        <el-card shadow="hover" class="shortcut-card">
          <template #header>
            <div class="card-header">
              <span>快捷操作</span>
            </div>
          </template>
          <div class="shortcut-grid">
            <div class="shortcut-item" @click="handleShortcut('user')">
              <el-icon :size="32" color="#409eff"><User /></el-icon>
              <span>用户管理</span>
            </div>
            <div class="shortcut-item" @click="handleShortcut('order')">
              <el-icon :size="32" color="#67c23a"><Document /></el-icon>
              <span>订单管理</span>
            </div>
            <div class="shortcut-item" @click="handleShortcut('setting')">
              <el-icon :size="32" color="#e6a23c"><Setting /></el-icon>
              <span>系统设置</span>
            </div>
            <div class="shortcut-item" @click="handleShortcut('report')">
              <el-icon :size="32" color="#909399"><DataAnalysis /></el-icon>
              <span>数据分析</span>
            </div>
          </div>
        </el-card>
      </el-col>
    </el-row>
  </div>
</template>

<script setup>
import { ref, reactive } from 'vue'
import { useRouter } from 'vue-router'
import { 
  UserFilled, Document, Money, ChatDotRound, 
  TrendCharts, User, Setting, DataAnalysis 
} from '@element-plus/icons-vue'

const router = useRouter()

// 统计数据
const stats = reactive({
  users: 1258,
  orders: 3842,
  revenue: '89,520',
  messages: 256
})

// 图表类型
const chartType = ref('week')

// 任务列表
const tasks = ref([
  { name: '完善用户模块', done: true },
  { name: '优化查询性能', done: false },
  { name: '添加权限控制', done: false },
  { name: '系统测试', done: true },
  { name: '部署上线', done: false }
])

// 活动列表
const activities = ref([
  {
    title: '用户注册',
    description: '新用户张三注册成功',
    timestamp: '2024-03-15 10:30',
    type: 'success'
  },
  {
    title: '系统更新',
    description: '系统版本更新至 v1.2.0',
    timestamp: '2024-03-14 15:45',
    type: 'primary'
  },
  {
    title: '订单创建',
    description: '用户李四创建了新订单 #10086',
    timestamp: '2024-03-13 09:20',
    type: 'warning'
  }
])

// 处理快捷操作
const handleShortcut = (type) => {
  switch (type) {
    case 'user':
      router.push('/user')
      break
    case 'order':
      // 可以添加订单管理路由
      break
    case 'setting':
      router.push('/settings')
      break
    case 'report':
      // 可以添加数据分析路由
      break
  }
}
</script>

<style scoped>
.dashboard-container {
  width: 100%;
}

.stats-row {
  margin-bottom: 20px;
}

.stat-card {
  height: 120px;
}

.stat-content {
  display: flex;
  align-items: center;
  margin-bottom: 15px;
}

.stat-icon {
  width: 60px;
  height: 60px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 24px;
  color: white;
  margin-right: 15px;
}

.stat-icon.blue {
  background: linear-gradient(135deg, #409eff, #66b1ff);
}

.stat-icon.green {
  background: linear-gradient(135deg, #67c23a, #85ce61);
}

.stat-icon.orange {
  background: linear-gradient(135deg, #e6a23c, #ebb563);
}

.stat-icon.purple {
  background: linear-gradient(135deg, #909399, #b1b3b8);
}

.stat-info {
  flex: 1;
}

.stat-value {
  font-size: 28px;
  font-weight: bold;
  color: #303133;
}

.stat-label {
  font-size: 14px;
  color: #909399;
  margin-top: 5px;
}

.stat-footer {
  display: flex;
  align-items: center;
  font-size: 13px;
}

.trend {
  display: flex;
  align-items: center;
  margin-right: 10px;
}

.trend.up {
  color: #67c23a;
}

.trend.down {
  color: #f56c6c;
}

.time {
  color: #909399;
}

.content-row {
  margin-bottom: 20px;
}

.chart-card, .task-card, .activity-card, .shortcut-card {
  min-height: 350px;
}

.card-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
}

.chart-placeholder {
  height: 280px;
  display: flex;
  align-items: center;
  justify-content: center;
}

.task-done {
  text-decoration: line-through;
  color: #909399;
}

.shortcut-grid {
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 20px;
  padding: 20px;
}

.shortcut-item {
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  padding: 30px 20px;
  background-color: #f5f7fa;
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.3s;
}

.shortcut-item:hover {
  background-color: #ecf5ff;
  transform: translateY(-3px);
}

.shortcut-item span {
  margin-top: 10px;
  font-size: 14px;
  color: #606266;
}
</style>

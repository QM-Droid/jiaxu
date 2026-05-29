<template>
  <div class="app-container">
    <el-form
      :model="formData"
      ref="queryRef"
      :inline="true"
      label-width="68px"
      @submit.prevent
    >
      <el-form-item label="项目名称" prop="dealName">
        <el-input
          v-model="formData.dealName"
          placeholder="请输入项目名称"
          clearable
          style="width: 240px"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item label="项目状态" prop="dealName">
        <el-select
          v-model="formData.dealStatus"
          placeholder="请选择项目名称"
          clearable
          style="width: 200px"
        >
          <el-option
            v-for="dict in deal_status"
            :key="dict.value"
            :label="dict.label"
            :value="dict.value"
          />
        </el-select>
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <div class="nav-box">
      <el-button
        v-hasPermi="['project:add']"
        type="primary"
        icon="plus"
        @click="addFn"
        >新增</el-button
      >
    </div>

    <el-table v-loading="loading" :data="tableData" :row-class-name="tableRowClassName">
      <el-table-column
        label="项目名称"
        prop="dealName"
        width="200"
        fixed="left"
        :show-overflow-tooltip="true"
      >
        <template #default="{ row, $index }">
          <div class="project-name-cell">
            <span class="project-color-dot" :style="{ background: getProjectColor($index) }"></span>
            <span class="project-name-text">{{ row.dealName }}</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        label="项目状态"
        prop="dealStatus"
        align="center"
        :show-overflow-tooltip="true"
      >
        <template #default="scope">
          <dict-tag :options="deal_status" :value="scope.row.dealStatus" />
        </template>
      </el-table-column>
      <el-table-column
        label="进度"
        prop="schedule"
        width="120"
        align="center"
        :show-overflow-tooltip="true"
      >
        <template #default="{ row }">
          <div class="progress-cell">
            <el-progress
              :percentage="row.schedule || 0"
              :stroke-width="6"
              :color="getProgressColor(row.schedule || 0)"
              :show-text="false"
              style="width: 60px; display: inline-block; vertical-align: middle;"
            />
            <span class="progress-text" :style="{ color: getProgressColor(row.schedule || 0) }">{{ row.schedule || 0 }}%</span>
          </div>
        </template>
      </el-table-column>
      <el-table-column
        label="任务数"
        prop="taskNum"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="问题数"
        prop="problemNum"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="文档数"
        prop="docNum"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="任务进行数"
        prop="taskProNum"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="任务完成数"
        prop="taskFinishNum"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="任务完成率"
        prop="taskFinishRate"
        align="center"
        :show-overflow-tooltip="true"
      >
        <template #default="{ row }"> {{ row.taskFinishRate }}% </template>
      </el-table-column>
      <el-table-column
        label="任务逾期数"
        prop="taskExpireNum"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="任务逾期率"
        prop="taskExpireRate"
        width="110"
        align="center"
        :show-overflow-tooltip="true"
      >
        <template #default="{ row }"> {{ row.taskExpireRate }}% </template>
      </el-table-column>
      <el-table-column
        label="任务执行人数"
        prop="taskExePersonNum"
        min-width="100"
        align="center"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="操作"
        align="center"
        width="220"
        fixed="right"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            v-hasPermi="['project:edit']"
            link
            type="primary"
            :disabled="scope.$index === 0"
            @click="handleSort(scope.$index, 'up')"
          >
            <el-icon><Top /></el-icon>
          </el-button>
          <el-button
            v-hasPermi="['project:edit']"
            link
            type="primary"
            :disabled="scope.$index === tableData.length - 1"
            @click="handleSort(scope.$index, 'down')"
          >
            <el-icon><Bottom /></el-icon>
          </el-button>
          <el-button
            v-hasPermi="['project:edit']"
            link
            type="primary"
            @click="handleUpdate(scope.row)"
            >编辑</el-button
          >
          <el-popconfirm
            title="确定删除吗？"
            @confirm="handleDelete(scope.row)"
          >
            <template #reference>
              <el-button v-hasPermi="['project:delete']" link type="danger"
                >删除</el-button
              >
            </template>
          </el-popconfirm>
        </template>
      </el-table-column>
    </el-table>
    <pagination
      :total="total"
      v-model:page="pageParams.pageNum"
      v-model:limit="pageParams.pageSize"
    />
    <addDialog
      v-if="showDialog"
      :mode="mode"
      :item="selectRow"
      @ok="confirm"
      @close="showDialog = false"
    ></addDialog>
  </div>
</template>

<script setup>
import { list, del, editProject } from '@/api/bus/project'
import { Top, Bottom } from '@element-plus/icons-vue'
import { watchEffect } from 'vue'
import addDialog from './component/addDialog.vue'
const { proxy } = getCurrentInstance()
const { deal_status } = proxy.useDict('deal_status')

const loading = ref(false)
const showDialog = ref(false)
const tableData = ref([])
const total = ref(0)
const mode = ref(0) // 弹窗模式 0：新增 1：编辑
const selectRow = ref({})
const data = reactive({
  formData: {},
  queryParams: {
    dealName: undefined,
  },
  pageParams: {
    pageNum: 1,
    pageSize: 10,
  },
})

const { formData, queryParams, pageParams } = toRefs(data)

watchEffect(() => {
  loading.value = true
  list({ ...queryParams.value, ...pageParams.value }).then((res) => {
    loading.value = false
    tableData.value = res.rows
    total.value = res.total
  })
})

/** 查询用户列表 */
function getList() {
  loading.value = true
  list({ ...queryParams.value, ...pageParams.value }).then((res) => {
    loading.value = false
    tableData.value = res.rows
    total.value = res.total
  })
}

/** 搜索按钮操作 */
function handleQuery() {
  queryParams.value = { ...formData.value }
  pageParams.value.pageNum = 1
}

/** 重置按钮操作 */
function resetQuery() {
  formData.value = {}
  handleQuery()
}

function addFn() {
  mode.value = 0
  selectRow.value = {}
  showDialog.value = true
}

/** 删除按钮操作 */
function handleDelete(row) {
  del(row.id).then(() => {
    getList()
  })
}

/** 修改按钮操作 */
function handleUpdate(row) {
  mode.value = 1
  selectRow.value = { ...row }
  showDialog.value = true
}

function confirm() {
  handleQuery()
}

/** 排序操作 */
async function handleSort(index, direction) {
  const currentRow = tableData.value[index]
  const targetIndex = direction === 'up' ? index - 1 : index + 1
  const targetRow = tableData.value[targetIndex]

  const currentSort = currentRow.sortNum ?? index
  const targetSort = targetRow.sortNum ?? targetIndex

  // 下移：当前 +1，下方 -1；上移：当前 -1，上方 +1
  const offset = direction === 'down' ? 1 : -1

  try {
    loading.value = true
    await editProject({ id: currentRow.id, sortNum: currentSort + offset })
    await editProject({ id: targetRow.id, sortNum: targetSort - offset })
    getList()
  } catch (e) {
    loading.value = false
  }
}

/** 项目标识色 — 视觉规范 2.4 部门色板衍生，为不同项目分配不同颜色 */
const PROJECT_COLORS = [
  '#2563EB', // 平台核心蓝
  '#4F46E5', // 技术研发紫
  '#059669', // 质量检测绿
  '#0891B2', // 商务运营青
  '#7C3AED', // 人文行政紫
  '#FF7D00', // 财务管理橙
  '#1D4ED8', // 工业制造蓝
  '#6366F1', // 运维支撑靛
]

function getProjectColor(index) {
  return PROJECT_COLORS[index % PROJECT_COLORS.length]
}

function getProgressColor(percent) {
  if (percent >= 80) return '#00B42A'  // Semantic.success
  if (percent >= 50) return '#0066FF'  // Theme.main
  if (percent >= 30) return '#FF7D00'  // Semantic.warning
  return '#F53F3F'  // Semantic.error
}

function tableRowClassName({ row, rowIndex }) {
  return ''
}
</script>

<style lang="scss" scoped>
/* 视觉规范V7适配 */
.nav-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}

.project-name-cell {
  display: flex;
  align-items: center;
  gap: 8px;
}

.project-color-dot {
  width: 6px;
  height: 6px;
  border-radius: 50%;
  flex-shrink: 0;
}

.project-name-text {
  font-weight: 700;
  font-size: 13px;
  color: var(--gray-900);
}

.progress-cell {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
}

.progress-text {
  font-size: 13px;
  font-weight: 700;
  font-family: 'DM Sans', 'Inter', ui-monospace, monospace; /* font-mono 数字 */
  min-width: 40px;
  text-align: right;
}
</style>

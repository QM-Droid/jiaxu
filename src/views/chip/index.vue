<template>
  <div class="app-container">
    <div class="container-slide">
      <div class="slide-left">
        <ProjectList @select="selectProject" />
      </div>
      <div class="slide-right">
        <el-form
          :model="formData"
          ref="queryRef"
          :inline="true"
          label-width="90px"
          @submit.prevent
        >
          <el-form-item label="流片批次号" prop="batchNo">
            <el-input
              v-model="formData.batchNo"
              placeholder="请输入流片批次号"
              clearable
              @keyup.enter="handleQuery"
            />
          </el-form-item>
          <el-form-item label="流片状态" prop="status">
            <el-select
              clearable
              v-model="formData.status"
              placeholder="请选择流片状态"
              class="w200"
            >
              <el-option
                v-for="dict in chip_status"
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
            v-hasPermi="['chip:add']"
            v-if="projectId"
            type="primary"
            icon="plus"
            @click="addFn"
            >新增</el-button
          >
          <el-button
            v-hasPermi="['chip:test:report']"
            v-if="projectId"
            type="primary"
            @click="exportFn"
            >导出汇总信息</el-button
          >
          <el-button
            v-hasPermi="['chip:test:report']"
            v-if="projectId"
            type="primary"
            @click="previewFn"
            >预览汇总信息</el-button
          >
          <el-upload
            :action="uploadRemark"
            :before-upload="handleBeforeUpload"
            :on-success="handleUploadSuccess"
            :on-error="handleUploadError"
            name="file"
            :show-file-list="false"
            :headers="headers"
            :data="{
              dealId: projectId,
            }"
            style="margin-left: 12px"
          >
            <el-button
              v-hasPermi="['chip:test:report']"
              v-if="projectId"
              type="primary"
              >导入批注</el-button
            >
          </el-upload>
        </div>

        <el-table v-loading="loading" :data="tableData">
          <el-table-column
            label="流片批次号"
            prop="batchNo"
            min-width="220"
            fixed
            :show-overflow-tooltip="true"
          />
          <!-- <el-table-column
            label="工艺特点"
            prop="processTd"
            align="center"
            :show-overflow-tooltip="true"
          >
            <template #default="scope">
              <dict-tag :options="chip_feature" :value="scope.row.processTd" />
            </template>
          </el-table-column> -->
          <el-table-column
            label="波段"
            prop="wave"
            align="center"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            label="规模"
            prop="specs"
            align="center"
            :show-overflow-tooltip="true"
          >
          </el-table-column>
          <el-table-column
            label="批次"
            prop="batch"
            align="center"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="材料号"
            prop="materialNo"
            align="center"
            width="120"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="流片负责人"
            prop="personCharge"
            align="center"
            :show-overflow-tooltip="true"
            width="90"
          >
            <template #default="scope">
              <dict-tag
                :options="chargerList"
                :value="scope.row.personCharge"
              />
            </template>
          </el-table-column>
          <el-table-column
            label="进度"
            prop="progress"
            align="center"
            width="180"
            :show-overflow-tooltip="true"
          >
            <template #default="{ row }">
              <div class="progress-cell">
                <el-progress
                  :percentage="row.progress || 0"
                  :stroke-width="6"
                  :color="getProgressColor(row.progress || 0)"
                  :show-text="false"
                  class="progress-bar"
                />
                <span class="progress-text" :style="{ color: getProgressColor(row.progress || 0) }">{{ row.progress || 0 }}%</span>
                <span v-if="row.jdms" class="progress-desc">{{ row.jdms }}</span>
              </div>
            </template>
          </el-table-column>
          <el-table-column
            label="开始时间"
            prop="beginTime"
            width="100"
            align="center"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="结束时间"
            prop="endTime"
            width="100"
            align="center"
            :show-overflow-tooltip="true"
          />
          <el-table-column
            label="操作"
            align="center"
            width="240"
            fixed="right"
            class-name="small-padding fixed-width"
          >
            <template #default="scope">
              <template v-if="hasOperateAll(scope.row.personCharge)">
                <el-button
                  v-if="hasOperate(scope.row.personCharge)"
                  v-hasPermi="['chip:edit']"
                  link
                  type="primary"
                  @click="handleUpdate(scope.row)"
                  >编辑</el-button
                >
                <el-button
                  v-if="hasOperate(scope.row.personCharge)"
                  v-hasPermi="['chip:report']"
                  link
                  type="primary"
                  @click="exportReport(scope.row)"
                  >导出报告</el-button
                >
                <el-popconfirm
                  v-if="
                    hasOperate(scope.row.personCharge) &&
                    hasPermission(['chip:delete'])
                  "
                  title="确定删除吗？"
                  @confirm="handleDelete(scope.row)"
                >
                  <template #reference>
                    <el-button link type="danger">删除</el-button>
                  </template>
                </el-popconfirm>
                <el-dropdown
                  placement="bottom-end"
                  @command="(val) => selectBtn(val, scope.row)"
                >
                  <span class="more-btn">…</span>
                  <template #dropdown>
                    <el-dropdown-menu>
                      <el-dropdown-item
                        v-if="hasPermission(['chip:qd:open'])"
                        :command="1"
                        >前道工艺</el-dropdown-item
                      >
                      <el-dropdown-item
                        v-if="
                          hasOther(scope.row.personCharge) &&
                          hasPermission(['chip:cs1:open'])
                        "
                        :command="2"
                        >单元器件测试</el-dropdown-item
                      >
                      <el-dropdown-item
                        v-if="hasPermission(['chip:hd:open'])"
                        :command="3"
                        >后道工艺</el-dropdown-item
                      >
                      <el-dropdown-item
                        v-if="
                          hasOther(scope.row.personCharge) &&
                          hasPermission(['chip:cs2:open'])
                        "
                        :command="4"
                        >焦平面测试</el-dropdown-item
                      >
                      <el-dropdown-item
                        v-if="
                          hasOther(scope.row.personCharge) &&
                          hasPermission(['chip:eva']) &&
                          scope.row.status == '2'
                        "
                        :command="5"
                        >总结反馈</el-dropdown-item
                      >
                    </el-dropdown-menu>
                  </template>
                </el-dropdown>
              </template>
            </template>
          </el-table-column>
        </el-table>
        <pagination
          :total="total"
          v-model:page="pageParams.pageNum"
          v-model:limit="pageParams.pageSize"
        />
      </div>
    </div>
    <addDialog
      v-if="showDialog"
      :mode="mode"
      :projectId="projectId"
      :item="selectRow"
      @ok="confirm"
      @close="showDialog = false"
    ></addDialog>
    <Qiandao
      v-if="showDialogQd"
      :projectId="projectId"
      :item="selectRow"
      @ok="confirm"
      @close="showDialogQd = false"
    ></Qiandao>
    <Houdao
      v-if="showDialogHd"
      :projectId="projectId"
      :item="selectRow"
      @ok="confirm"
      @close="showDialogHd = false"
    ></Houdao>
    <Ceshi1
      v-if="showDialogCs1"
      :projectId="projectId"
      :item="selectRow"
      @ok="confirm"
      @close="showDialogCs1 = false"
    ></Ceshi1>
    <Ceshi2
      v-if="showDialogCs2"
      :projectId="projectId"
      :chip="selectRow"
      @ok="confirm"
      @close="showDialogCs2 = false"
    ></Ceshi2>
    <EvaDialog
      v-if="showDialogEva"
      :item="selectRow"
      @close="showDialogEva = false"
    ></EvaDialog>
  </div>
</template>

<script setup>
import {
  list as chipList,
  del,
  chipUrl,
  sumUrl,
  getChargerList,
  getUserNeRoles,
  uploadCommentFile,
  getPreviewUrl,
} from '@/api/bus/chip'
import { getToken } from '@/utils/auth'
import usePersonStore from '@/store/modules/person'
import { hasPermission } from '@/directive/permission/hasPermi'
import { hasOperateAll, hasOperate, hasOther } from '@/directive/auth/hasAuth'
import ProjectList from './component/ProjectList.vue'
import addDialog from './component/addDialog.vue'
import addStep from './component/addStep.vue'
import Qiandao from './component/Qiandao.vue'
import Houdao from './component/Houdao.vue'
import Ceshi1 from './component/Ceshi1.vue'
import Ceshi2 from './component/Ceshi2.vue'
import EvaDialog from './component/EvaDialog.vue'
const router = useRouter()
const prsonStore = usePersonStore()
const { proxy } = getCurrentInstance()
const { chip_feature, chip_wave, chip_specs, chip_status } = proxy.useDict(
  'chip_feature',
  'chip_wave',
  'chip_specs',
  'chip_status',
)
const loading = ref(false)
const showDialog = ref(false)
const showDialogQd = ref(false)
const showDialogCs1 = ref(false)
const showDialogHd = ref(false)
const showDialogCs2 = ref(false)
const showDialogEva = ref(false)
const tableData = ref([])
const total = ref(0)
const mode = ref(0) // 弹窗模式 0：新增 1：编辑
const selectRow = ref({})
const projectId = ref(null)
const chargerList = ref([])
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

const uploadRemark = ref(import.meta.env.VITE_APP_BASE_API + uploadCommentFile)
const headers = ref({
  Authorization: 'Bearer ' + getToken(),
})
watchEffect(() => {
  getList()
})

/** 查询用户列表 */
function getList() {
  if (!projectId.value) return
  loading.value = true
  chipList({
    ...queryParams.value,
    ...pageParams.value,
    dealId: projectId.value,
  }).then((res) => {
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

function exportFn() {
  proxy.download(sumUrl + projectId.value, {}, '工艺流片测试汇总.xlsx')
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

function editGyCs(row) {
  selectRow.value = { ...row }
  showDialogQd.value = true
}

function exportReport(row) {
  // window.open(chipUrl + row.id, '_blank')
  proxy.download(chipUrl + row.id, {}, '流片报告.doc')
}

function confirm() {
  queryParams.value = { ...formData.value }
}

function selectProject(id) {
  projectId.value = id
  handleQuery()
}

function selectBtn(val, row) {
  prsonStore.setActiveChip({ ...row })
  selectRow.value = { ...row }
  if (val == 1) {
    showDialogQd.value = true
  } else if (val == 2) {
    showDialogCs1.value = true
  } else if (val == 3) {
    showDialogHd.value = true
  } else if (val == 4) {
    showDialogCs2.value = true
  } else if (val == 5) {
    showDialogEva.value = true
  }
}

// 上传前校检格式和大小
function handleBeforeUpload(file) {
  const type = [
    'application/vnd.ms-excel',
    'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet',
  ]
  const isType = type.includes(file.type)
  //检验文件格式
  if (!isType) {
    proxy.$modal.msgError(`请上传.xls,.xlsx类型的文件`)
    return false
  }
  console.log(file.size)
  // 校检文件大小
  const isLt = file.size / 1024 / 1024 < 5
  if (!isLt) {
    proxy.$modal.msgError(`上传文件大小不能超过 ${5} MB!`)
    return false
  }
  return true
}

function handleUploadSuccess(res, file) {
  // 如果上传成功
  if (res.code == 200) {
    proxy.$modal.msgSuccess('批注导入成功')
  } else {
    proxy.$modal.msgError('批注导入失败')
  }
}

// 上传失败处理
function handleUploadError() {
  proxy.$modal.msgError('批注导入失败')
}

// 预览汇总信息
function previewFn() {
  getPreviewUrl(projectId.value)
    .then(({ msg }) => {
      if (msg) {
        window.open(msg, '_blank')
      }
    })
    .catch((err) => {
      console.log(err, 222)
    })
}

function getProgressColor(percent) {
  if (percent >= 80) return '#00B42A'  // Semantic.success
  if (percent >= 50) return '#0066FF'  // Theme.main
  if (percent >= 30) return '#FF7D00'  // Semantic.warning
  return '#F53F3F'  // Semantic.error
}

onMounted(() => {
  getChargerList().then(({ data }) => {
    for (const item of data) {
      item.value = item.userName
      item.label = item.nickName
    }
    chargerList.value = data
  })

  getUserNeRoles('admin,manager').then(({ data }) => {
    prsonStore.setNeAdmin(data)
  })
})
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.module.scss';

/* 视觉规范V7适配 */
.nav-box {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 16px;
}

.container-slide {
  display: flex;
  height: 100%;
  gap: 20px;
}

.slide-left {
  width: 200px;
  flex-shrink: 0;
}

.slide-right {
  flex: 1;
  overflow: auto;
  min-width: 0;
}

.more-btn {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  padding: 2px 6px;
  margin-left: 4px;
  cursor: pointer;
  color: var(--blue);
  font-weight: 700;
  font-size: 16px;
  outline: none;
  border-radius: 4px;
  transition: background 0.15s;
  vertical-align: middle;
  line-height: 1;

  &:hover {
    background: rgba(0, 102, 255, 0.08);
  }
}

/* 操作列强制不换行 */
:deep(.small-padding .cell) {
  white-space: nowrap !important;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-wrap: nowrap;
}

.progress-cell {
  display: flex;
  align-items: center;
  gap: 6px;
}

.progress-bar {
  width: 48px;
  flex-shrink: 0;
}

.progress-text {
  font-size: 13px;
  font-weight: 700;
  font-family: 'DM Sans', 'Inter', ui-monospace, monospace;
  width: 36px;
  flex-shrink: 0;
  text-align: right;
}

.progress-desc {
  font-size: 12px;
  color: var(--gray-400);
  font-weight: 500;
  white-space: nowrap;
}
</style>

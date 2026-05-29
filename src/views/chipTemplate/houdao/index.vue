<template>
  <div class="app-container">
    <el-form
      :model="formData"
      ref="queryRef"
      :inline="true"
      label-width="68px"
      @submit.prevent
    >
      <el-form-item label="模板名称" prop="name">
        <el-input
          v-model="formData.name"
          placeholder="请输入模板名称"
          clearable
          style="width: 240px"
          @keyup.enter="handleQuery"
        />
      </el-form-item>
      <el-form-item>
        <el-button type="primary" icon="Search" @click="handleQuery"
          >搜索</el-button
        >
        <el-button icon="Refresh" @click="resetQuery">重置</el-button>
      </el-form-item>
    </el-form>

    <div class="nav-box">
      <el-button type="primary" icon="plus" @click="addFn">新增</el-button>
    </div>

    <el-table v-loading="loading" :data="tableData">
      <el-table-column
        label="模板名称"
        prop="name"
        min-width="300"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="创建时间"
        prop="createTime"
        align="center"
        min-width="200"
        :show-overflow-tooltip="true"
      />
      <el-table-column
        label="操作"
        align="center"
        width="250"
        class-name="small-padding fixed-width"
      >
        <template #default="scope">
          <el-button
            link
            type="primary"
            :disabled="scope.$index === 0"
            @click="handleSort(scope.$index, 'up')"
          >
            <el-icon><Top /></el-icon>
          </el-button>
          <el-button
            link
            type="primary"
            :disabled="scope.$index === tableData.length - 1"
            @click="handleSort(scope.$index, 'down')"
          >
            <el-icon><Bottom /></el-icon>
          </el-button>
          <el-button link type="primary" @click="handleCopy(scope.row)"
            >复制</el-button
          >
          <el-button link type="primary" @click="handleUpdate(scope.row)"
            >编辑</el-button
          >
          <el-popconfirm
            title="确定删除吗？"
            @confirm="handleDelete(scope.row)"
          >
            <template #reference>
              <el-button link type="danger">删除</el-button>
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
import { listHd, delHd, editTempHd } from '@/api/bus/temp'
import { Top, Bottom } from '@element-plus/icons-vue'
import addDialog from './component/addDialog.vue'
const { proxy } = getCurrentInstance()

const loading = ref(false)
const showDialog = ref(false)
const tableData = ref([])
const total = ref(0)
const mode = ref(0) // 弹窗模式 0：新增 1：编辑 2：复制
const selectRow = ref({})
const data = reactive({
  formData: {},
  queryParams: {
    name: undefined,
  },
  pageParams: {
    pageNum: 1,
    pageSize: 10,
  },
})

const { formData, queryParams, pageParams } = toRefs(data)

watchEffect(() => {
  loading.value = true
  listHd({ ...queryParams.value, ...pageParams.value }).then((res) => {
    loading.value = false
    tableData.value = res.rows
    total.value = res.total
  })
})

/** 查询用户列表 */
function getList() {
  loading.value = true
  listHd({ ...queryParams.value, ...pageParams.value }).then((res) => {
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
  delHd(row.id).then(() => {
    getList()
  })
}

/** 修改按钮操作 */
function handleUpdate(row) {
  mode.value = 1
  selectRow.value = { ...row }
  showDialog.value = true
}

function handleCopy(row) {
  mode.value = 2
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
    await editTempHd({ id: currentRow.id, sortNum: currentSort + offset })
    await editTempHd({ id: targetRow.id, sortNum: targetSort - offset })
    getList()
  } catch (e) {
    loading.value = false
  }
}
</script>

<style lang="scss" scoped>
.nav-box {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 16px;
}
</style>

<template>
  <el-dialog
    title="后道工艺"
    v-model="open"
    width="1400px"
    append-to-body
    :close-on-click-modal="false"
    @close="cancel"
  >
    <div class="step-box">
      <div class="step-item">
        <el-form
          :model="formData"
          ref="formRef"
          :rules="rules"
          :disabled="!hasChipAuth(item.personCharge)"
        >
          <div class="cs2-section">
            <div class="cs2-section-title">基本参数</div>
            <div class="cs2-grid">
              <div class="cs2-field">
                <label>流片编号</label>
                <el-form-item prop="chipCode">
                  <el-input v-model="formData.chipCode" placeholder="请输入流片编号" />
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>材料号</label>
                <el-form-item prop="materialCode">
                  <el-input v-model="formData.materialCode" placeholder="请输入材料号" />
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>分类</label>
                <el-form-item prop="category">
                  <el-select clearable v-model="formData.category" placeholder="请选择分类" style="width: 100%;">
                    <el-option v-for="dict in chip_type" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>版本号</label>
                <el-form-item prop="version">
                  <el-input v-model="formData.version" placeholder="请输入版本号" />
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>备注</label>
                <el-form-item prop="remark">
                  <el-input v-model="formData.remark" placeholder="请输入备注" />
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>模板</label>
                <el-form-item prop="templeId">
                  <el-select clearable v-model="formData.templeId" placeholder="请选择模板" :disabled="isEdit" @change="selectTemp" style="width: 100%;">
                    <el-option v-for="item in tempOptions" :key="item.id" :label="item.name" :value="item.id" />
                  </el-select>
                </el-form-item>
              </div>
            </div>
          </div>
        </el-form>
        <el-tabs
          v-model="activeTab"
          type="card"
          editable
          class="step-tabs"
          @edit="editFn"
        >
          <el-tab-pane
            v-for="(item, index) in houdaoList"
            :key="item.name"
            :label="item.name"
            :name="index"
          >
            <HoudaoTable v-model="houdaoList[index]" />
          </el-tab-pane>
          <template #add-icon v-if="hasChipAuth(item.personCharge)">
            <el-icon @click="editFn('add')" size="20"><CirclePlus /></el-icon>
          </template>
          <template #add-icon v-else><i></i></template>
        </el-tabs>
        <!-- 后道工艺步骤 -->
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-hasPermi="['chip:hd:add']" type="primary" @click="finishFn"
          >保 存</el-button
        >
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { hasAuth, hasChipAuth } from '@/directive/auth/hasAuth'
import { queryHD, saveHD, deleteHD } from '@/api/bus/chip'
import { listHd, getDetailHd2 } from '@/api/bus/temp'
import HoudaoTable from './HoudaoTable'

const { proxy } = getCurrentInstance()
const { chip_type, chip_size } = proxy.useDict('chip_type', 'chip_size')
const props = defineProps({
  item: {
    type: Object,
    default: () => {},
  },
  projectId: {
    type: String,
  },
})
const emits = defineEmits(['ok', 'close'])
const data = reactive({
  open: true,
  formData: {},
  formRef: null,
  houdaoList: [],
  tempTable: [],
  tempOptions: [],
  rules: {
    templeId: [{ required: true, message: '模板不能为空', trigger: 'change' }],
  },
  isEdit: false,
  activeTab: 0,
})

const {
  open,
  formData,
  formRef,
  houdaoList,
  tempTable,
  tempOptions,
  rules,
  isEdit,
  activeTab,
} = toRefs(data)

async function selectTemp(val) {
  if (val) {
    await getTempTable(val)
    houdaoList.value = [
      {
        name: '',
        categoryList: [...tempTable.value],
      },
    ]
  }
}

function getTempTable(val) {
  return getDetailHd2(val).then(({ data }) => {
    tempTable.value = data.categoryList || []
  })
}

function editFn(val, type) {
  if (type == 'add') {
    houdaoList.value.push({
      name: '',
      categoryList: [...tempTable.value],
    })
    activeTab.value = houdaoList.value.length - 1
  } else if (type == 'remove') {
    if (houdaoList.value.length > 1) {
      if (houdaoList.value[val].id) {
        ElMessageBox.confirm('确定删除吗?', 'Warning', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          deleteHD(houdaoList.value[val].id).then(() => {
            houdaoList.value.splice(val, 1)
            activeTab.value = Math.max(activeTab.value - 1, 0)
          })
        })
      } else {
        houdaoList.value.splice(val, 1)
        activeTab.value = activeTab.value - 1
      }
    } else {
      ElMessage.warning('就剩一条了，还删...')
    }
  }
}

function cancel() {
  emits('close')
}

async function finishFn() {
  formRef.value.validate((valid) => {
    if (valid) {
      for (let item of houdaoList.value) {
        item.tapeoutId = props.item.id
        item = Object.assign(item, {
          ...formData.value,
        })
      }
      saveHD(houdaoList.value).then(() => {
        ElMessage.success('保存成功')
        emits('ok')
        cancel()
      })
    }
  })
}

onMounted(() => {
  queryHD(props.item.id).then(({ data }) => {
    if (data && data[0]) {
      formData.value.chipCode = data[0].chipCode
      formData.value.materialCode = data[0].materialCode
      formData.value.category = data[0].category
      formData.value.version = data[0].version
      formData.value.remark = data[0].remark
      formData.value.templeId = data[0].templeId
      if (data[0].templeId) {
        isEdit.value = true
        getTempTable(data[0].templeId)
      }
      houdaoList.value = data
    } else {
      formData.value.chipCode = props.item.batchNo
      formData.value.materialCode = props.item.materialNo
    }
  })
  listHd({
    pageNum: 1,
    pageSize: 100,
  }).then(({ rows }) => {
    tempOptions.value = rows || []
  })
})
</script>

<style lang="scss" scoped>
/* === 与焦平面测试统一的三列网格布局 === */
.cs2-section {
  margin-bottom: 20px;
}

.cs2-section-title {
  font-size: 14px;
  font-weight: 700;
  color: var(--gray-900);
  padding-bottom: 10px;
  margin-bottom: 16px;
  border-bottom: 1px solid var(--gray-200);
  display: flex;
  align-items: center;
  gap: 8px;

  &::before {
    content: '';
    width: 3px;
    height: 14px;
    background-color: var(--blue);
    border-radius: 2px;
  }
}

.cs2-grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 16px 24px;
}

.cs2-field {
  display: flex;
  flex-direction: column;
  gap: 6px;

  label {
    font-size: 12px;
    font-weight: 600;
    color: var(--gray-600);
  }

  :deep(.el-form-item) {
    margin-bottom: 0;
  }
  :deep(.el-form-item__label) {
    display: none;
  }
}

.step-item {
  height: 520px;
  overflow: auto;
  padding: 0 4px;
}

.step-tabs {
  :deep(.el-tabs__new-tab) {
    border: none;
    display: inline;
    width: initial;
    height: initial;
  }
}
</style>

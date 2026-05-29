<template>
  <el-dialog
    title="工艺模板"
    v-model="open"
    width="1400px"
    append-to-body
    :close-on-click-modal="false"
    @close="cancel"
  >
    <div class="step-box">
      <div class="step-item">
        <el-form :model="formData" ref="formRef" :rules="rules">
          <div class="cs2-section">
            <div class="cs2-section-title">基本参数</div>
            <div class="cs2-grid">
              <div class="cs2-field">
                <label>模板名称</label>
                <el-form-item prop="name">
                  <el-input v-model="formData.name" placeholder="请输入模板名称" maxlength="50" />
                </el-form-item>
              </div>
            </div>
          </div>
        </el-form>
        <!-- 前道工艺步骤 -->
        <table class="step-table" style="width: 100%" border="1">
          <thead>
            <tr>
              <th width="10%">工艺步骤</th>
              <th width="7%">工艺</th>
              <th width="7%">设备</th>
              <th width="15%">工艺要求</th>
              <th width="10%">标准</th>
              <th width="12%">检测设备</th>
              <th width="17%">编辑权限</th>
              <th width="17%">查看权限</th>
              <th>操作</th>
            </tr>
          </thead>
          <template v-for="(step, index) in stepList" :key="index">
            <tbody>
              <tr>
                <td colspan="12">
                  <div class="step-title" @click="foldFn(step)">
                    <el-input-number
                      class="head-input"
                      v-model="step.order"
                      placeholder="请输入工艺序号"
                      @click.stop
                      :step="1"
                      step-strictly
                      :min="1"
                      @change="(val) => (step.dataType = val)"
                    ></el-input-number>
                    <el-input
                      class="head-input"
                      v-model="step.name"
                      placeholder="请输入工艺名称"
                      @click.stop
                    ></el-input>
                    <div class="btn-box">
                      <span class="pra-btn">
                        <el-icon
                          ><Plus @click.stop="handleItem(index, 1)"
                        /></el-icon>
                      </span>
                      <span v-show="stepList.length > 1" class="pra-btn">
                        <el-icon
                          ><Minus @click.stop="handleItem(index, -1)"
                        /></el-icon>
                      </span>
                    </div>
                    <el-icon
                      class="step-arrow"
                      :class="{ active: step.show }"
                      size="16"
                      ><ArrowRight
                    /></el-icon>
                  </div>
                </td>
              </tr>
            </tbody>
            <QiandaoItem
              v-model="step.detailList"
              v-if="step.show"
              :roles="roles"
            ></QiandaoItem>
          </template>
        </table>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="finishFn">保 存</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { getDetailQd, getDetailQd2, addTempQd } from '@/api/bus/temp'
import { reactive } from 'vue'
import QiandaoItem from '../../component/QiandaoItem.vue'
import { dataType } from 'element-plus/es/components/table-v2/src/common'
import { queryRolesByKeyword } from '@/api/system/role'
const { proxy } = getCurrentInstance()
const props = defineProps({
  item: {
    type: Object,
    default: () => null,
  },
  mode: Number,
})
const emits = defineEmits(['ok', 'close'])
const open = ref(true)
const formData = ref({})
const formRef = ref(null)
const stepList = ref([{ name: '', dataType: 1, show: false }])
const rules = ref({
  name: [{ required: true, message: '模板名称不能为空', trigger: 'blur' }],
})
const foldFn = (step) => {
  step.show = !step.show
}
const roles = ref([])

watchEffect(() => {
  stepList.value.sort((m, n) => {
    if (m.dataType && n.dataType) {
      return m.dataType > n.dataType ? 1 : -1
    } else {
      return 0
    }
  })
})

function handleItem(index, val) {
  if (val > 0) {
    stepList.value.splice(index + 1, 0, {})
  } else {
    stepList.value.splice(index, 1)
  }
}

function cancel() {
  emits('close')
}

async function finishFn() {
  formRef.value.validate((valid) => {
    if (valid) {
      const params = {
        ...formData.value,
        categoryList: stepList.value,
      }
      addTempQd({ ...params, loading: true }).then(() => {
        ElMessage.success('保存成功')
        emits('ok')
        cancel()
      })
    }
  })
}

onMounted(() => {
  if ([1, 2].includes(props.mode)) {
    ;(props.mode == 1 ? getDetailQd : getDetailQd2)(props.item.id).then(
      ({ data }) => {
        if (data && data.id && props.mode == 1) {
          formData.value = {
            id: data.id,
            name: data.name,
          }
        }
        if (data.categoryList && data.categoryList.length > 0) {
          stepList.value = data.categoryList || []
          for (const item of stepList.value) {
            item.dataType = Number(item.dataType)
            item.order = item.dataType
          }
        }
      }
    )
  }

  queryRolesByKeyword('gy_').then(({ data }) => {
    roles.value = data
  })
})
</script>

<style lang="scss" scoped>
.step-item {
  height: 500px;
  overflow: auto;
}

.cs2-section { margin-bottom: 20px; }
.cs2-section-title {
  font-size: 14px; font-weight: 700; color: var(--gray-900);
  padding-bottom: 10px; margin-bottom: 16px; border-bottom: 1px solid var(--gray-200);
  display: flex; align-items: center; gap: 8px;
  &::before { content: ''; width: 3px; height: 14px; background-color: var(--blue); border-radius: 2px; }
}
.cs2-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 16px 24px; }
.cs2-field {
  display: flex; flex-direction: column; gap: 6px;
  label { font-size: 12px; font-weight: 600; color: var(--gray-600); }
  :deep(.el-form-item) { margin-bottom: 0; }
  :deep(.el-form-item__label) { display: none; }
}

th { text-align: center; }

.step-title {
  display: flex;
  align-items: center;
  gap: 10px;
  font-size: 14px;
  color: var(--gray-900);
  padding: 12px 16px;
  cursor: pointer;
  background: var(--gray-50);
  transition: background 0.2s;

  &:hover { background: var(--gray-100); }
}

.head-input {
  width: 160px;

  :deep(input) {
    text-align: center;
    font-size: 13px;
  }
}

.step-arrow {
  margin-left: auto;
  cursor: pointer;
  transition: transform 0.3s, color 0.2s;
  color: var(--gray-400);
  flex-shrink: 0;

  &.active {
    transform: rotate(90deg);
    color: var(--blue);
  }
}

.btn-box {
  display: flex;
  align-items: center;
  gap: 6px;

  .pra-btn {
    display: inline-flex;
    justify-content: center;
    align-items: center;
    cursor: pointer;
    border: 1px solid var(--gray-200);
    border-radius: 50%;
    width: 24px;
    height: 24px;
    color: var(--gray-400);
    transition: all 0.2s;

    &:hover {
      color: var(--blue);
      border-color: var(--blue);
    }
  }
}
</style>

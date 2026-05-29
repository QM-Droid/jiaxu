<template>
  <el-dialog
    title="前道工艺"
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
          <!-- 基本参数 — 与焦平面测试统一的三列网格 -->
          <div class="cs2-section">
            <div class="cs2-section-title">基本参数</div>
            <div class="cs2-grid">
              <div class="cs2-field">
                <label>材料号</label>
                <el-form-item prop="materialNo">
                  <el-input v-model="formData.materialNo" placeholder="请输入材料号" maxlength="50" />
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>流片开始日期</label>
                <el-form-item prop="startDate">
                  <el-date-picker v-model="formData.startDate" type="date" format="YYYY-MM-DD" value-format="YYYY-MM-DD" placeholder="请选择开始日期" style="width: 100%;" />
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>类型</label>
                <el-form-item prop="type">
                  <el-select clearable v-model="formData.type" placeholder="请选择类型" style="width: 100%;">
                    <el-option v-for="dict in chip_type" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>工艺特点</label>
                <el-form-item prop="technologyFeature">
                  <el-select clearable v-model="formData.technologyFeature" placeholder="请选择工艺特点" style="width: 100%;">
                    <el-option v-for="dict in chip_feature" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>材料波段</label>
                <el-form-item prop="materialBand">
                  <el-select clearable v-model="formData.materialBand" placeholder="请选择波段" style="width: 100%;">
                    <el-option v-for="dict in chip_wave" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>流片负责人</label>
                <el-form-item prop="personCharge">
                  <el-select clearable v-model="formData.personCharge" placeholder="请选择流片负责人" style="width: 100%;">
                    <el-option v-for="dict in chargerList" :key="dict.id" :label="dict.nickName" :value="dict.userName" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>尺寸</label>
                <el-form-item prop="dimensions">
                  <el-select clearable v-model="formData.dimensions" placeholder="请选择尺寸" style="width: 100%;">
                    <el-option v-for="dict in chip_size" :key="dict.value" :label="dict.label" :value="dict.value" />
                  </el-select>
                </el-form-item>
              </div>
              <div class="cs2-field">
                <label>模板</label>
                <el-form-item prop="templeId">
                  <el-select clearable v-model="formData.templeId" placeholder="请选择模板" :disabled="isEdit" @change="selectTemp" style="width: 100%;">
                    <el-option v-for="item in tempList" :key="item.id" :label="item.name" :value="item.id" />
                  </el-select>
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
              <th width="21%">工艺要求</th>
              <th width="14%">标准</th>
              <th width="7%">检测设备</th>
              <th width="13%">详细工艺情况</th>
              <th width="7%">开始时间</th>
              <th width="7%">结束时间</th>
              <th width="7%">操作人</th>
            </tr>
          </thead>
          <template v-for="step in stepList" :key="step.name">
            <tbody>
              <tr>
                <td colspan="12">
                  <div class="step-title" @click="foldFn(step)">
                    <span class="step-num">{{ step.dataType }}</span>
                    <span class="step-name">{{ step.name }}</span>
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
            ></QiandaoItem>
          </template>
        </table>
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button v-hasPermi="['chip:qd:add']" type="primary" @click="finishFn"
          >保 存</el-button
        >
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage } from 'element-plus'
import { hasAuth, hasChipAuth } from '@/directive/auth/hasAuth'
import { queryQD, saveQD, getChargerList } from '@/api/bus/chip'
import QiandaoItem from './QiandaoSteps/QiandaoItem.vue'
import { listQd, getDetailQd2 } from '@/api/bus/temp'
import { reactive, toRefs } from 'vue'

const { proxy } = getCurrentInstance()
const { chip_type, chip_size, chip_feature, chip_wave } = proxy.useDict(
  'chip_type',
  'chip_size',
  'chip_feature',
  'chip_wave'
)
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
// const open = ref(true)
// const formData = ref({})
// const formRef = ref(null)
// const stepList = ref([])
// const tempList = ref([])
const data = reactive({
  open: true,
  formData: {},
  formRef: null,
  stepList: [],
  tempList: [],
  rules: {
    templeId: [{ required: true, message: '模板不能为空', trigger: 'change' }],
  },
  isEdit: false,
  chargerList: [],
})

const {
  open,
  formData,
  formRef,
  stepList,
  tempList,
  rules,
  isEdit,
  chargerList,
} = toRefs(data)

function selectTemp(val) {
  if (val) {
    getDetailQd2(val).then(({ data }) => {
      stepList.value = data.categoryList || []
    })
  }
}

const foldFn = (step) => {
  step.show = !step.show
}

function cancel() {
  emits('close')
}

async function finishFn() {
  formRef.value.validate((valid) => {
    if (valid) {
      const params = {
        ...formData.value,
        tapeoutId: props.item.id,
        categoryList: stepList.value,
      }
      saveQD({ ...params, loading: true }).then(() => {
        ElMessage.success('保存成功')
        emits('ok')
        cancel()
      })
    }
  })
}

onMounted(() => {
  queryQD(props.item.id).then(({ data }) => {
    if (data && data.id) {
      formData.value.materialNo = data.materialNo
      formData.value.startDate = data.startDate
      formData.value.type = data.type
      formData.value.technologyFeature = data.technologyFeature
      formData.value.materialBand = data.materialBand
      formData.value.personCharge = data.personCharge
      formData.value.dimensions = data.dimensions
      formData.value.templeId = data.templeId
      formData.value.id = data.id
      if (data.templeId) isEdit.value = true
      if (data.categoryList && data.categoryList.length > 0) {
        stepList.value = data.categoryList || []
        for (const item of stepList.value) {
          item.dataType = Number(item.dataType)
        }
      }
    } else {
      formData.value.materialNo = props.item.materialNo
      formData.value.startDate = props.item.beginTime
      formData.value.technologyFeature = props.item.processTd
      formData.value.materialBand = props.item.wave
      formData.value.personCharge = props.item.personCharge
    }
  })
  listQd({
    pageNum: 1,
    pageSize: 100,
  }).then(({ rows }) => {
    tempList.value = rows || []
  })
  getChargerList().then(({ data }) => {
    chargerList.value = data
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

  /* 去掉 el-form-item 默认的 margin-bottom */
  :deep(.el-form-item) {
    margin-bottom: 0;
  }
  :deep(.el-form-item__label) {
    display: none;
  }
}

/* === 滚动内容区 === */
.step-item {
  height: 520px;
  overflow: auto;
  padding: 0 4px;
}

th {
  text-align: center;
}

/* === 工艺步骤折叠标题 === */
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

  &:hover {
    background: var(--gray-100);
  }
}

.step-num {
  display: inline-flex;
  align-items: center;
  justify-content: center;
  width: 22px;
  height: 22px;
  border-radius: 6px;
  background: var(--blue);
  color: #fff;
  font-size: 12px;
  font-weight: 700;
  font-family: 'DM Sans', sans-serif;
  flex-shrink: 0;
}

.step-name {
  font-weight: 600;
  flex: 1;
  min-width: 0;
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
</style>

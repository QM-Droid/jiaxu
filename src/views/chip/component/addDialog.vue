<template>
  <el-dialog
    :title="title"
    v-model="open"
    width="1200px"
    append-to-body
    @close="cancel"
  >
    <div class="qj-title">基础信息</div>
    <el-form :model="formData" :rules="rules" ref="formRef" label-width="120px">
      <el-row>
        <el-col :span="12">
          <el-form-item label="流片批次号" prop="batchNo">
            <el-input
              v-model="formData.batchNo"
              placeholder="请输入流片批次号"
              maxlength="256"
              disabled
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="流片周期" prop="daterange">
            <el-date-picker
              v-model="formData.daterange"
              type="daterange"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD 00:00:00"
            />
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="12">
          <el-form-item label="工艺特点" prop="processTd">
            <el-select
              clearable
              v-model="formData.processTd"
              placeholder="请选择工艺特点"
            >
              <el-option
                v-for="dict in chip_feature"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="流片负责人" prop="personCharge">
            <el-select
              clearable
              v-model="formData.personCharge"
              placeholder="请选择流片负责人"
              @change="selectFzr"
            >
              <el-option
                v-for="dict in chargerList"
                :key="dict.id"
                :label="dict.nickName"
                :value="dict.userName"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
      <el-row>
        <el-col :span="6">
          <el-form-item label="波段" prop="wave">
            <el-select
              clearable
              v-model="formData.wave"
              placeholder="请选择波段"
            >
              <el-option
                v-for="dict in chip_wave"
                :key="dict.label"
                :label="dict.label"
                :value="dict.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="极性" prop="polarity">
            <el-select
              clearable
              v-model="formData.polarity"
              placeholder="请选择波段"
            >
              <el-option
                v-for="dict in chip_polarity"
                :key="dict.label"
                :label="dict.label"
                :value="dict.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="规格" prop="specs">
            <el-select
              clearable
              v-model="formData.specs"
              placeholder="请选择规格"
            >
              <el-option
                v-for="dict in chip_specs"
                :key="dict.label"
                :label="dict.label"
                :value="dict.label"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="批次" prop="batch">
            <el-input
              v-model="formData.batch"
              placeholder="请输入批次"
              maxlength="50"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="材料号" prop="materialNo">
            <el-input
              v-model="formData.materialNo"
              placeholder="请输入材料号"
              maxlength="50"
            />
          </el-form-item>
        </el-col>
        <el-col :span="6">
          <el-form-item label="进度" prop="progress">
            <el-progress
              :percentage="Number(formData.progress)"
              style="width: 300px"
            />
          </el-form-item>
        </el-col>
        <el-col v-if="formData.progress == 100" :span="6">
          <el-form-item label="是否合格" prop="qualified">
            <el-select
              clearable
              v-model="formData.qualified"
              placeholder="请选择"
              @change="selectGg"
            >
              <el-option
                v-for="dict in flagList"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <div class="qj-title">外延信息</div>
    <el-table
      :data="waiyanData"
      :span-method="wySpanMethod"
      :show-header="false"
    >
      <el-table-column prop="title" label="标题" width="120" align="center">
        <template #default="scope">
          {{ scope.row.title }}
        </template>
      </el-table-column>
      <el-table-column prop="order" label="序号" width="120" align="center">
        <template #default="scope">
          <div v-if="scope.$index == 0" style="text-align: left; padding-left: 8px;">
            共
            <el-input-number
              class="num-input"
              v-model="scope.row.totalDays"
              :min="0"
              :max="200"
              :step="1"
              step-strictly
              :controls="false"
            ></el-input-number>
            天
          </div>
          <div v-else>Day{{ scope.$index }}</div>
        </template>
      </el-table-column>
      <el-table-column prop="planDate" label="日期" width="160" align="center">
        <template #default="{ row }">
          <el-date-picker
            class="w130"
            v-model="row.planDate"
            type="date"
            format="YYYY-MM-DD"
            value-format="YYYY-MM-DD 00:00:00"
            placeholder="计划完成日期"
          />
        </template>
      </el-table-column>
      <el-table-column prop="targetFinish" label="备注">
        <template #default="{ row }">
          <el-input
            class="hide-boder"
            v-model="row.targetFinish"
            placeholder="完成目标"
          ></el-input>
        </template>
      </el-table-column>
    </el-table>
    <div class="qj-title">
      <span>流片信息</span>
      <el-button type="primary" size="small" icon="Plus" style="margin-left: auto;" @click="addChipFn">新增</el-button>
    </div>
    <el-table :data="chipData">
      <el-table-column
        prop="title"
        label="序号"
        width="120"
        align="center"
        type="index"
      >
      </el-table-column>
      <el-table-column
        prop="experimentContent"
        label="流片实验内容"
        width="280"
        align="center"
      >
        <template #default="{ row }">
          <el-input
            class="hide-boder"
            v-model="row.experimentContent"
            placeholder="请输入流片实验内容"
          ></el-input>
        </template>
      </el-table-column>
      <el-table-column prop="reason" label="原因" align="center">
        <template #default="{ row }">
          <el-input
            class="hide-boder"
            v-model="row.reason"
            placeholder="请输入原因"
          ></el-input>
        </template>
      </el-table-column>
      <el-table-column align="center" width="100">
        <template #default="{ $index }">
          <span
            v-if="chipData.length > 1"
            class="opt-text"
            @click="deleteChipFn($index)"
            >删除</span
          >
        </template>
      </el-table-column>
    </el-table>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { pinyin } from 'pinyin-pro'
import {
  addChip,
  editChip,
  getChipDetail,
  getChargerList,
} from '@/api/bus/chip'
const { proxy } = getCurrentInstance()
const { chip_feature, chip_wave, chip_specs, chip_polarity } = proxy.useDict(
  'chip_feature',
  'chip_wave',
  'chip_specs',
  'chip_polarity'
)
const props = defineProps({
  mode: {
    type: Number,
    default: 0,
  },
  item: {
    type: Object,
    default: () => {},
  },
  projectId: {
    type: String,
  },
})
const { mode, item, projectId } = toRefs(props)
const emits = defineEmits(['ok', 'close'])
const open = ref(true)
const flagList = ref([
  { value: '1', label: '是' },
  { value: '0', label: '否' },
])

const title = computed(() => {
  return mode.value == 0 ? '新建流片信息' : '编辑流片信息'
})

const formData = ref({
  progress: 0,
})
const formRef = ref(null)
const rules = ref({
  daterange: [
    { required: true, message: '流片周期不能为空', trigger: 'change' },
  ],
  processTd: [{ required: true, message: '工艺特点不能为空', trigger: 'blur' }],
  wave: [{ required: true, message: '波段不能为空', trigger: 'change' }],
  polarity: [{ required: true, message: '极性不能为空', trigger: 'change' }],
  specs: [{ required: true, message: '规格不能为空', trigger: 'change' }],
  batch: [{ required: true, message: '批次不能为空', trigger: 'blur' }],
  materialNo: [{ required: true, message: '材料号不能为空', trigger: 'blur' }],
  personCharge: [
    { required: true, message: '流片负责人不能为空', trigger: 'blur' },
  ],
})
// 外延表格数据
const waiyanData = ref([
  {
    title: '流片计划周期',
    totalDays: 0,
  },
])
// 流片信息表格数据
const chipData = ref([{}])
const chargerList = ref([])

watchEffect(() => {
  const attrs = ['wave', 'polarity', 'specs', 'batch', 'materialNo', 'charger']
  const values = []
  for (const attr of attrs) {
    if (formData.value[attr]) {
      values.push(formData.value[attr])
    }
  }
  formData.value.batchNo = values.join('-')
})

watch(
  () => waiyanData.value[0].totalDays,
  (val) => {
    const len = val - waiyanData.value.length
    if (len > -1) {
      for (let index = -1; index < len; index++) {
        waiyanData.value.push({})
      }
    } else if (len < -1 && val >= 0) {
      waiyanData.value.splice(val + 1)
    }
  }
)

const wySpanMethod = ({ row, column, rowIndex, columnIndex }) => {
  if (rowIndex == 0) {
    if (columnIndex == 1) {
      return [1, 4]
    } else if (columnIndex > 1) {
      return [0, 0]
    }
  }
  if (columnIndex == 0) {
    if (rowIndex == 0) {
      return {
        rowspan: waiyanData.value.length,
        colspan: 1,
      }
    } else {
      return {
        rowspan: 0,
        colspan: 0,
      }
    }
  }
}

const addChipFn = () => {
  chipData.value.push({})
}

const deleteChipFn = (index) => {
  chipData.value.splice(index, 1)
}

const selectFzr = (val) => {
  const item = chargerList.value.find((el) => el.userName == val)
  const pyList = pinyin(item.nickName, { pattern: 'first', type: 'array' }).map(
    (el) => el.toLocaleUpperCase()
  )
  formData.value.charger = pyList.join('')
}

const selectGg = (val) => {
  formData.value.status = '2'
}

const submitForm = () => {
  formRef.value.validate((valid) => {
    if (valid) {
      formData.value.beginTime = formData.value.daterange[0]
      formData.value.endTime = formData.value.daterange[1]
      ;(mode.value == 0 ? addChip : editChip)({
        ...formData.value,
        tapeoutDetailsList: chipData.value,
        tapeoutPlanCycleList: waiyanData.value.slice(1),
        totalDays: waiyanData.value[0].totalDays,
        dealId: projectId.value,
        loading: true,
      }).then(() => {
        proxy.$modal.msgSuccess(`保存成功!`)
        emits('ok')
        cancel()
      })
    }
  })
}

const cancel = () => {
  emits('close')
}

onMounted(() => {
  getChargerList().then(({ data }) => {
    chargerList.value = data
  })
  if (mode.value != 0) {
    getChipDetail(item.value.id).then(({ data }) => {
      formData.value = { ...data }
      formData.value.daterange = [data.beginTime, data.endTime]
      if (!data.tapeoutDetailsList || data.tapeoutDetailsList.length == 0) {
        chipData.value = [{}]
      } else {
        chipData.value = data.tapeoutDetailsList
      }
      if (data.tapeoutPlanCycleList && data.tapeoutPlanCycleList.length >= 0) {
        waiyanData.value[0].totalDays = data.totalDays
        setTimeout(() => {
          waiyanData.value.splice(
            1,
            data.totalDays,
            ...data.tapeoutPlanCycleList
          )
        })
      }
    })
  }
})
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.module.scss';
.num-input {
  width: 80px;
}

.opt-text {
  cursor: pointer;
  color: $--color-primary;
}

/* .qj-title 已由全局样式统一定义，此处不再重复 */
</style>

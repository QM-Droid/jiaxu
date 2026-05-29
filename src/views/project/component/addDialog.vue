<template>
  <el-dialog
    :title="title"
    v-model="open"
    width="720px"
    append-to-body
    @close="cancel"
  >
    <el-form
      :model="formData"
      :rules="rules"
      ref="tableRef"
      label-width="100px"
    >
      <el-row :gutter="16">
        <el-col :span="12">
          <el-form-item label="项目名称" prop="dealName">
            <el-input
              v-model="formData.dealName"
              placeholder="请输入项目名称"
              maxlength="64"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目周期" prop="daterange">
            <el-date-picker
              v-model="formData.daterange"
              type="daterange"
              start-placeholder="开始日期"
              end-placeholder="结束日期"
              value-format="YYYY-MM-DD 00:00:00"
            />
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="负责人" prop="personCharge">
            <el-select
              clearable
              v-model="formData.personCharge"
              placeholder="请选择负责人"
              @change="selectFzr"
            >
              <el-option
                v-for="dict in chargerList"
                :key="dict.id"
                :label="dict.nickName"
                :value="dict.nickName"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目团队" prop="dealTeam">
            <el-select
              v-model="formData.dealTeam"
              placeholder="请选择项目团队"
              class="form-select"
            >
              <el-option
                v-for="item in options.team"
                :key="item.value"
                :label="item.label"
                :value="item.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="项目归属" prop="dealOwn">
            <el-select
              v-model="formData.dealOwn"
              placeholder="请选择项目归属"
              class="form-select"
            >
              <el-option
                v-for="dict in deal_own"
                :key="dict.value"
                :label="dict.label"
                :value="dict.value"
              />
            </el-select>
          </el-form-item>
        </el-col>
        <el-col :span="12">
          <el-form-item label="排序" prop="sortNum">
            <el-input-number
              v-model="formData.sortNum"
              :min="0"
              controls-position="right"
              placeholder="请输入排序号"
              style="width: 100%"
            />
          </el-form-item>
        </el-col>
        <el-col :span="24">
          <el-form-item label="项目描述" prop="description">
            <el-input
              v-model="formData.description"
              :rows="4"
              type="textarea"
              placeholder="请输入项目描述"
            />
          </el-form-item>
        </el-col>
      </el-row>
    </el-form>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="submitForm">确 定</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { addProject, editProject } from '@/api/bus/project'
import { getChargerList } from '@/api/bus/chip'
import { onMounted } from 'vue'
const { proxy } = getCurrentInstance()
const { deal_own } = proxy.useDict('deal_own')
const props = defineProps({
  mode: {
    type: Number,
    default: 0,
  },
  item: {
    type: Object,
    default: () => {},
  },
})
const { mode, item } = toRefs(props)
const emits = defineEmits(['ok', 'close'])
const open = ref(true)

const title = computed(() => {
  return mode.value == 0 ? '新建项目' : '编辑项目'
})

const formData = ref({})
const tableRef = ref(null)
const chargerList = ref([])

const options = reactive({
  team: [
    { value: '0', label: '器件工艺部' },
    { value: '1', label: '测试部' },
  ],
})

const rules = ref({
  dealName: [{ required: true, message: '项目名称不能为空', trigger: 'blur' }],
  daterange: [
    { required: true, message: '项目周期不能为空', trigger: 'change' },
  ],
  dealTeam: [
    { required: true, message: '项目团队不能为空', trigger: 'change' },
  ],
})

const submitForm = () => {
  tableRef.value.validate((valid) => {
    if (valid) {
      formData.value.startTime = formData.value.daterange[0]
      formData.value.endTime = formData.value.daterange[1]
      ;(mode.value == 0 ? addProject : editProject)({
        ...formData.value,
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
  if (mode.value != 0) {
    formData.value = { ...item.value }
    formData.value.daterange = [item.value.startTime, item.value.endTime]
  }
  getChargerList().then(({ data }) => {
    chargerList.value = data
  })
})
</script>

<style lang="scss" scoped></style>

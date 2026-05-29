<template>
  <el-dialog
    title="焦平面测试"
    v-model="open"
    width="1400px"
    append-to-body
    :close-on-click-modal="false"
    @close="cancel"
  >
    <div class="step-box">
      <el-tabs
        v-model="activeTab"
        type="card"
        editable
        class="step-tabs"
        @edit="editFn"
      >
        <el-tab-pane
          v-for="(item, index) in testList"
          :key="item.name"
          :label="item.testName"
          :name="index"
        >
          <Cs2Table v-model="testList[index]" />
        </el-tab-pane>
      </el-tabs>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button
          v-hasPermi="['chip:cs2:add']"
          type="primary"
          @click="finishFn"
          >保 存</el-button
        >
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import { ElMessage, ElMessageBox } from 'element-plus'
import { queryCS2, saveCS2, editCS2, deleteCS2 } from '@/api/bus/chip'
import Cs2Table from './Cs2Table'
const { proxy } = getCurrentInstance()
const props = defineProps({
  chip: {
    type: Object,
    default: () => {},
  },
  projectId: {
    type: String,
  },
})
const emits = defineEmits(['ok', 'close'])
const open = ref(true)
const testList = ref([])
const activeTab = ref(0)

function editFn(val, type) {
  if (type == 'add') {
    testList.value.push({})
    activeTab.value = testList.value.length - 1
  } else if (type == 'remove') {
    if (testList.value.length > 1) {
      if (testList.value[val].id) {
        ElMessageBox.confirm('确定删除本次测试吗?', 'Warning', {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        }).then(() => {
          deleteCS2(testList.value[val].id).then(() => {
            testList.value.splice(val, 1)
            activeTab.value = activeTab.value - 1
          })
        })
      } else {
        testList.value.splice(val, 1)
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
  Promise.all(
    testList.value.map(
      (el) =>
        new Promise((resolve) => {
          if (el.id) {
            resolve(editCS2({ ...el, tapeoutId: props.chip.id }))
          } else {
            resolve(saveCS2({ ...el, tapeoutId: props.chip.id }))
          }
        })
    )
  ).then(() => {
    ElMessage.success('保存成功')
    emits('ok')
    cancel()
  })
}

onMounted(() => {
  queryCS2(props.chip.id).then(({ data }) => {
    if (data && data.length > 0) {
      testList.value = data
    } else {
      testList.value = [{}]
    }
  })
})
</script>

<style lang="scss" scoped>
.file-list {
  display: flex;
  align-items: flex-start;
  justify-content: space-around;
  padding: 20px;
  text-align: left;
}

.upload-btn {
  text-align: center;
  border-bottom: 2px solid #f34e19;
  margin-bottom: 10px;
  img {
    display: block;
  }

  span {
    font-size: 16px;
    display: inline-block;
    margin: 6px 0;
  }
}
</style>

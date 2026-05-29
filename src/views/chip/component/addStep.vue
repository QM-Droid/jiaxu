<template>
  <el-dialog
    title="流片工艺和测试信息"
    v-model="open"
    width="1400px"
    append-to-body
    @close="cancel"
  >
    <div class="step-box">
      <el-tabs v-model="activeTab" class="demo-tabs">
        <el-tab-pane label="前道工艺" :name="0"></el-tab-pane>
        <el-tab-pane label="后道工艺" :name="1"></el-tab-pane>
        <el-tab-pane label="测试1" :name="2"></el-tab-pane>
        <el-tab-pane label="测试2" :name="3"></el-tab-pane>
      </el-tabs>
      <div class="step-item">
        <Qiandao
          ref="qiandaoRef"
          v-show="activeTab == 0"
          :tapeoutId="item.id"
        />
        <Houdao ref="houdaoRef" v-show="activeTab == 1" :tapeoutId="item.id" />
        <Ceshi1 ref="ceshi1Ref" v-show="activeTab == 2" :tapeoutId="item.id" />
        <Ceshi2 ref="ceshi2Ref" v-show="activeTab == 3" :tapeoutId="item.id" />
      </div>
    </div>
    <template #footer>
      <div class="dialog-footer">
        <el-button type="primary" @click="saveFn">保 存</el-button>
        <el-button type="primary" @click="finishFn">完 成</el-button>
        <el-button @click="cancel">取 消</el-button>
      </div>
    </template>
  </el-dialog>
</template>

<script setup>
import Qiandao from './Qiandao.vue'
import Houdao from './Houdao.vue'
import Ceshi1 from './Ceshi1.vue'
import Ceshi2 from './Ceshi2.vue'
import { editChip } from '@/api/bus/chip'

const { proxy } = getCurrentInstance()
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
const open = ref(true)
const activeTab = ref(0)
const qiandaoRef = ref(null)
const houdaoRef = ref(null)
const ceshi1Ref = ref(null)
const ceshi2Ref = ref(null)

const saveFn = () => {
  Promise.all([
    qiandaoRef.value.saveData(),
    houdaoRef.value.saveData(),
    ceshi1Ref.value.saveData(),
    ceshi2Ref.value.saveData(),
  ]).then(() => {
    emits('ok')
    cancel()
  })
}

function cancel() {
  emits('close')
}

async function finishFn() {
  await editChip({
    ...props.item,
    status: 1,
  })
  saveFn()
}

onMounted(() => {})
</script>

<style lang="scss" scoped>
.step-item {
  height: 500px;
  overflow: auto;
}
</style>

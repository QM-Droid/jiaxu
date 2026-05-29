<template>
  <el-dialog
    title="总结反馈"
    v-model="open"
    width="700px"
    append-to-body
    @close="cancel"
  >
    <el-form label-width="120px">
      <p class="form-hint">请填写流片工艺的总结反馈信息</p>
      <el-form-item label="总结反馈内容">
        <el-input type="textarea" v-model="eva" rows="10"></el-input>
      </el-form-item>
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
import { updateTapeoutEvaluate } from '@/api/bus/chip'
const { proxy } = getCurrentInstance()
const props = defineProps({
  item: {
    type: Object,
    default: () => {},
  },
})
const emits = defineEmits(['close'])
const open = ref(true)
const eva = ref(props.item.evaluate)

const submitForm = () => {
  updateTapeoutEvaluate({
    id: props.item.id,
    evaluate: eva.value,
  }).then(() => {
    proxy.$modal.msgSuccess(`保存成功!`)
    cancel()
  })
}

const cancel = () => {
  emits('close')
}
</script>

<style lang="scss" scoped>
.form-hint {
  font-size: 12px;
  color: var(--gray-400);
  margin: 0 0 12px 120px;
}
</style>

<template>
  <el-select
    clearable
    v-model="selectValue"
    multiple
    placeholder="请选择"
    @change="changeFn"
  >
    <el-option
      v-for="item in list"
      :key="item[options.value]"
      :label="item[options.label]"
      :value="item[options.value]"
    />
  </el-select>
</template>

<script setup>
import { watchEffect } from 'vue'

const props = defineProps({
  modelValue: {
    type: String,
    default: '',
  },
  list: {
    type: Array,
  },
  options: {
    type: Object,
    default: () => {
      return {
        label: 'roleName',
        value: 'roleKey',
      }
    },
  },
})

const emits = defineEmits(['update:modelValue'])

const selectValue = ref([])

watchEffect(() => {
  selectValue.value = props.modelValue ? props.modelValue.split(',') : []
})

function changeFn() {
  emits('update:modelValue', selectValue.value.join(','))
}
</script>

<style lang="scss" scoped></style>

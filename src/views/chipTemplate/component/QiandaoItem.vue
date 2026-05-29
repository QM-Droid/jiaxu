<template>
  <tbody>
    <tr v-for="(item, index) in formData.slice(0, -2)" :key="index">
      <td>
        <el-input v-model="item.technologyStage"></el-input>
      </td>
      <td>
        <el-input v-model="item.technology"></el-input>
      </td>
      <td>
        <el-input v-model="item.equipment"></el-input>
      </td>
      <td>
        <el-input type="textarea" v-model="item.technologyRequire1"></el-input>
      </td>
      <td>
        <el-input type="textarea" v-model="item.standard"></el-input>
      </td>
      <td>
        <el-input v-model="item.checkEquipment"></el-input>
      </td>
      <td>
        <MultipleSelect :list="roles" v-model="item.isEdit"></MultipleSelect>
      </td>
      <td>
        <MultipleSelect :list="roles" v-model="item.isRead"></MultipleSelect>
      </td>
      <td>
        <span class="pra-btn">
          <el-icon><Plus @click="handleItem(index, 1)" /></el-icon>
        </span>
        <span class="pra-btn">
          <el-icon><Minus @click="handleItem(index, -1)" /></el-icon>
        </span>
      </td>
    </tr>
    <tr>
      <td>{{ formData[formData.length - 2].technologyStage }}</td>
      <td colspan="5">
        <ImageUpload
          class="table-pic"
          v-model="formData[formData.length - 2].technologyPic"
          :fileType="['jpg', 'jpeg', 'png', 'tif']"
          :limit="10"
          :fileSize="100"
          :isShowTip="false"
          disabled
        >
          <div class="upload-btn">
            <el-icon size="40"><Picture /></el-icon>
          </div>
        </ImageUpload>
      </td>
      <td>
        <MultipleSelect
          :list="roles"
          v-model="formData[formData.length - 2].isEdit"
        ></MultipleSelect>
      </td>
      <td>
        <MultipleSelect
          :list="roles"
          v-model="formData[formData.length - 2].isRead"
        ></MultipleSelect>
      </td>
    </tr>
    <tr>
      <td>{{ formData[formData.length - 1].technologyStage }}</td>
      <td colspan="5">
        <el-input
          v-model="formData[formData.length - 1].exceptionRemark"
          placeholder="请输入异常备注"
          disabled
        ></el-input>
      </td>
      <td>
        <MultipleSelect
          :list="roles"
          v-model="formData[formData.length - 1].isEdit"
        ></MultipleSelect>
      </td>
      <td>
        <MultipleSelect
          :list="roles"
          v-model="formData[formData.length - 1].isRead"
        ></MultipleSelect>
      </td>
    </tr>
  </tbody>
</template>

<script setup>
import { onMounted, watchEffect } from 'vue'
import MultipleSelect from '@/components/MultipleSelect'
const props = defineProps({
  modelValue: {
    type: Object,
  },
  roles: {
    type: Array,
  },
})
const emits = defineEmits(['update:modelValue'])
const formData = ref([
  {},
  {
    technologyStage: '上传工艺图片',
    technologyPic: '',
    dataType: props.stepNum,
  },
  {
    technologyStage: '异常备注',
    exceptionRemark: '',
    dataType: props.stepNum,
  },
])

watchEffect(() => {
  if (props.modelValue && props.modelValue.length > 0) {
    formData.value = props.modelValue
  }

  for (const key in formData.value) {
    formData.value[key].sortNum = key
  }

  emits('update:modelValue', formData.value)
})

function handleItem(index, val) {
  if (val > 0) {
    formData.value.splice(index + 1, 0, {})
  } else {
    formData.value.splice(index, 1)
  }
}

const getData = () => {
  return [...formData.value]
}
</script>

<style lang="scss" scoped>
@import '@/assets/styles/variables.module.scss';
.pra-btn {
  display: inline-flex;
  justify-content: center;
  align-items: center;
  cursor: pointer;
  border: 1px solid var(--gray-200);
  border-radius: 50%;
  width: 20px;
  height: 20px;
  margin: 0 3px;
  &:hover {
    color: $--color-primary;
    border-color: $--color-primary;
  }
}
</style>

<template>
  <tbody>
    <tr v-for="(item, index) in formDataList" :key="index">
      <td>
        {{ item.orderNum }}
      </td>
      <td>
        {{ item.name }}
      </td>
      <td>
        {{ item.device }}
      </td>
      <td>
        {{ item.processParam1 }}
      </td>
      <td>
        <el-input
          v-if="hasEditAuth(item.isEdit, activeChip.personCharge)"
          class="hide-boder"
          v-model="item.date"
        ></el-input>
        <span v-else>{{ item.date }}</span>
      </td>
      <td>
        <el-input
          v-if="hasEditAuth(item.isEdit, activeChip.personCharge)"
          class="hide-boder"
          v-model="item.beginDate"
        ></el-input>
        <span v-else>{{ item.beginDate }}</span>
      </td>
      <td>
        <el-input
          v-if="hasEditAuth(item.isEdit, activeChip.personCharge)"
          class="hide-boder"
          v-model="item.endDate"
        ></el-input>
        <span v-else>{{ item.endDate }}</span>
      </td>
      <td>
        <el-select
          v-if="hasEditAuth(item.isEdit, activeChip.personCharge)"
          class="hide-boder"
          clearable
          v-model="item.writeBy"
        >
          <el-option
            v-for="dict in txList"
            :key="dict.id"
            :label="dict.nickName"
            :value="dict.nickName"
          />
        </el-select>
        <span v-else>{{ item.writeBy }}</span>
      </td>
    </tr>
    <tr v-if="picIndex >= 0">
      <td>{{ formData[picIndex].name }}</td>
      <td colspan="12">
        <ImageUpload
          class="table-pic"
          v-model="formData[picIndex].technologyPic"
          :fileType="['jpg', 'jpeg', 'png', 'tif']"
          :limit="10"
          :fileSize="100"
          :isShowTip="false"
          :disabled="
            !hasEditAuth(formData[picIndex].isEdit, activeChip.personCharge)
          "
        >
          <div class="upload-btn">
            <el-icon size="40"><Picture /></el-icon>
          </div>
        </ImageUpload>
      </td>
    </tr>
    <tr v-if="remarkIndex >= 0">
      <td>{{ formData[remarkIndex].name }}</td>
      <td colspan="12">
        <el-input
          v-if="
            hasEditAuth(formData[remarkIndex].isEdit, activeChip.personCharge)
          "
          v-model="formData[remarkIndex].exceptionRemark"
          placeholder="请输入异常备注"
        ></el-input>
        <span v-else>{{ formData[remarkIndex].exceptionRemark }}</span>
      </td>
    </tr>
  </tbody>
</template>

<script setup>
import { watchEffect } from 'vue'
import { hasEditAuth } from '@/directive/auth/hasAuth'
import usePersonStore from '@/store/modules/person'
const prsonStore = usePersonStore()
const props = defineProps({
  modelValue: {
    type: Object,
  },
})
const emits = defineEmits(['update:modelValue'])
const formData = ref([])
const txList = ref(prsonStore.neAdmin)
const activeChip = ref(prsonStore.activeChip)

if (props.modelValue && props.modelValue.length > 0) {
  // 清空图片字段，默认显示空上传状态
  formData.value = props.modelValue.map(item => ({
    ...item,
    // technologyPic: null,
  }))
}

const picIndex = computed(() => {
  return formData.value.findIndex((el) => el.name == '上传工艺图片')
})

const remarkIndex = computed(() => {
  return formData.value.findIndex((el) => el.name == '异常备注')
})

const formDataList = computed(() => {
  return formData.value.filter(
    (el) => !['上传工艺图片', '异常备注'].includes(el.name)
  )
})

watchEffect(() => {
  emits('update:modelValue', formData.value)
})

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

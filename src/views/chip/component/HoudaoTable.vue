<template>
  <div class="cs2-section">
    <div class="cs2-section-title">基本参数</div>
    <div class="cs2-grid">
      <div class="cs2-field">
        <label>后道工艺名称</label>
        <el-input
          v-model="changeName"
          placeholder="请输入后道工艺名称"
          @change="(val) => (name = val)"
        />
      </div>
    </div>
  </div>
  <table class="step-table" style="width: 100%" border="1">
    <thead>
      <tr>
        <th width="9%">序号</th>
        <th width="10%">工艺</th>
        <th width="9%">设备</th>
        <th width="36%">工艺参数或试剂</th>
        <th width="9%">日期</th>
        <th width="18%" colspan="2">起止时间</th>
        <th width="9%">操作人</th>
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
      <HoudaoItem v-model="step.detailList" v-if="step.show"></HoudaoItem>
    </template>
  </table>
</template>

<script setup>
import HoudaoItem from './HoudaoSteps/HoudaoItem.vue'
const props = defineProps({
  modelValue: {
    type: Object,
  },
})
const { modelValue } = toRefs(props)
const emits = defineEmits(['update:modelValue'])
const stepList = ref([])
const changeName = ref('')
const name = ref('')
const values = modelValue.value
stepList.value = modelValue.value.categoryList
name.value = modelValue.value.name
changeName.value = modelValue.value.name

watchEffect(() => {
  emits('update:modelValue', {
    ...values,
    name: name.value,
    categoryList: stepList.value,
  })
})

const foldFn = (step) => {
  step.show = !step.show
}
</script>

<style lang="scss" scoped>
.cs2-section { margin-bottom: 20px; }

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
  &.active { transform: rotate(90deg); color: var(--blue); }
}
</style>

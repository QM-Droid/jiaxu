<template>
  <div class="p-box">
    <div class="p-list-header">项目列表</div>
    <ul class="p-list">
      <li
        v-for="(item, index) in projectList"
        :key="item.id"
        :class="{ active: tabIndex === item.id }"
        @click="selectItem(item)"
      >
        <span class="project-dot" :style="{ background: getColor(index) }"></span>
        {{ item.dealName }}
      </li>
    </ul>
  </div>
</template>

<script setup>
import { list } from '@/api/bus/project'

const emits = defineEmits(['select'])
const total = ref(0)
const tabIndex = ref(null)
const data = reactive({
  pageParams: {
    pageNum: 1,
    pageSize: 999,
  },
  projectList: [],
})
const { pageParams, projectList } = toRefs(data)

function getList() {
  return list({ ...pageParams.value }).then((res) => {
    projectList.value = res.rows
    total.value = res.total
  })
}

/** 项目标识色 — 视觉规范 2.4 部门色板衍生 */
const PROJECT_COLORS = [
  '#2563EB', '#4F46E5', '#059669', '#0891B2',
  '#7C3AED', '#FF7D00', '#1D4ED8', '#6366F1',
]

function getColor(index) {
  return PROJECT_COLORS[index % PROJECT_COLORS.length]
}

function selectItem(item) {
  if (tabIndex.value !== item.id) {
    tabIndex.value = item.id
    emits('select', item.id)
  }
}

onMounted(async () => {
  await getList()
  if (projectList.value.length > 0) {
    selectItem(projectList.value[0])
  }
})
</script>

<style lang="scss" scoped>
.p-box {
  height: 100%;
  display: flex;
  flex-direction: column;
  background: var(--white);
  border: 1px solid var(--gray-200);
  border-radius: 16px;
  overflow: hidden;
}

.p-list-header {
  padding: 14px 16px 10px;
  font-size: 14px;
  font-weight: 600;
  color: var(--gray-900);
  border-bottom: 1px solid var(--gray-200);
}

.p-list {
  flex: 1;
  overflow: auto;
  padding: 8px;

  li {
    font-size: 14px;
    padding: 10px 12px;
    color: var(--gray-600);
    margin-bottom: 4px;
    transition: all 0.2s;
    border-radius: 8px;
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
    cursor: pointer;
    display: flex;
    align-items: center;
    gap: 8px;

    &:hover {
      background: var(--gray-50);
      color: var(--gray-900);
    }

    &.active {
      background: rgba(0, 102, 255, 0.08);
      color: var(--blue);
      font-weight: 700;
      position: relative;

      /* 视觉规范V7: 左侧3px指示线 */
      &::before {
        content: '';
        position: absolute;
        left: 0;
        top: 20%;
        bottom: 20%;
        width: 3px;
        border-radius: 0 3px 3px 0;
        background-color: var(--blue);
      }
    }
  }
}

.project-dot {
  width: 8px;
  height: 8px;
  border-radius: 50%;
  flex-shrink: 0;
}
</style>

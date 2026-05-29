<template>
  <div class="app-container home-page">
    <div class="page-header">
      <h2 class="page-title">流片概览</h2>
      <p class="page-desc">器件工艺部数据处理系统 · 实时进度总览</p>
    </div>
    <div class="stats-row">
      <div class="stat-card stat-card--primary">
        <div class="stat-num">{{ totalNum.num }}</div>
        <div class="stat-desc">在流片<span>进行中</span></div>
      </div>
      <div class="stat-card stat-card--neutral">
        <div class="stat-num">{{ totalNum.total }}</div>
        <div class="stat-desc">流片总数<span>累计</span></div>
      </div>
      <div class="stat-card stat-card--danger">
        <div class="stat-num danger">{{ lowProgressCount }}</div>
        <div class="stat-desc">低进度批次<span>&lt;20%</span></div>
      </div>
      <div class="stat-card stat-card--success">
        <div class="stat-num success">{{ highProgressCount }}</div>
        <div class="stat-desc">即将完成<span>≥80%</span></div>
      </div>
    </div>

    <div class="content-row">
      <div class="main-panel">
        <div class="panel-head">按项目维度 <em>BY PROJECT</em></div>
        <el-table height="520" :data="tableData1">
          <el-table-column label="项目" prop="dealName" align="left" width="150" :show-overflow-tooltip="true">
            <template #default="{ row }"><b>{{ row.dealName }}</b></template>
          </el-table-column>
          <el-table-column label="流片进度">
            <template #default="scope">
              <ul class="batch-list">
                <li v-for="item in useList(scope.row.tapeoutList)" :key="item.id">
                  <el-tooltip :content="item.batchNo" placement="top">
                    <span class="batch-name">{{ item.batchNo }}</span>
                  </el-tooltip>
                  <span class="batch-pct" :class="getProgressClass(item.progress)">{{ item.progress }}%</span>
                </li>
                <li v-if="scope.row.tapeoutList && scope.row.tapeoutList.length > 8" class="batch-more" @click="showMore(scope.row)">查看全部 →</li>
              </ul>
            </template>
          </el-table-column>
        </el-table>
      </div>
      <div class="sub-panel">
        <div class="panel-head">按波段规格维度 <em>BY WAVE SPEC</em></div>
        <el-table height="520" :data="tableData2">
          <el-table-column label="波段-规格" prop="waveSpec" align="left" width="130" :show-overflow-tooltip="true">
            <template #default="{ row }"><b>{{ row.waveSpec }}</b></template>
          </el-table-column>
          <el-table-column label="流片进度">
            <template #default="scope">
              <ul class="batch-list">
                <li v-for="item in useList(scope.row.tapeoutList)" :key="item.id">
                  <el-tooltip :content="item.batchNo" placement="top">
                    <span class="batch-name">{{ item.batchNo }}</span>
                  </el-tooltip>
                  <span class="batch-pct" :class="getProgressClass(item.progress)">{{ item.progress }}%</span>
                </li>
                <li v-if="scope.row.tapeoutList && scope.row.tapeoutList.length > 8" class="batch-more" @click="showMore(scope.row)">查看全部 →</li>
              </ul>
            </template>
          </el-table-column>
        </el-table>
      </div>
    </div>

    <el-dialog title="流片信息" v-model="open" width="700px" append-to-body @close="open = false">
      <div class="dlg-title">{{ selectRow.dealName || selectRow.waveSpec }}</div>
      <div class="dlg-head"><span>流片批次号</span><span>进度</span></div>
      <ul class="dlg-list">
        <li v-for="chip in selectRow.tapeoutList" :key="chip.id">
          <span>{{ chip.batchNo }}</span>
          <span :class="getProgressClass(chip.progress)">{{ chip.progress }}%</span>
        </li>
      </ul>
      <template #footer><el-button @click="open = false">关闭</el-button></template>
    </el-dialog>
  </div>
</template>

<script setup>
import { getDealCount } from '@/api/bus/home'
const totalNum = ref({ num: 0, total: 0 })
const tableData1 = ref([])
const tableData2 = ref([])
const open = ref(false)
const selectRow = ref({})

const lowProgressCount = computed(() => {
  let c = 0
  tableData1.value.forEach(i => { if (i.tapeoutList) c += i.tapeoutList.filter(t => t.progress < 20).length })
  return c
})
const highProgressCount = computed(() => {
  let c = 0
  tableData1.value.forEach(i => { if (i.tapeoutList) c += i.tapeoutList.filter(t => t.progress >= 80).length })
  return c
})
const useList = computed(() => (list) => {
  if (!list) return []
  return list.slice(0, list.length > 8 ? 7 : 8)
})
function sortByWaveSpec(list) {
  return [...list].sort((a, b) => {
    const [waveA = '', specA = ''] = (a.waveSpec || '').split('-')
    const [waveB = '', specB = ''] = (b.waveSpec || '').split('-')
    const waveCmp = waveA.localeCompare(waveB, 'zh-CN')
    if (waveCmp !== 0) return waveCmp
    return specA.localeCompare(specB, 'zh-CN', { numeric: true })
  })
}
function getNum() {
  getDealCount().then(({ data }) => {
    totalNum.value.num = data.zlp
    totalNum.value.total = data.zsl
    tableData1.value = [...data.dealVos]
    tableData2.value = sortByWaveSpec(data.waveSpecVos || [])
  })
}
function showMore(row) { selectRow.value = row; open.value = true }
function getProgressClass(p) {
  if (p >= 80) return 's'
  if (p >= 50) return 'p'
  if (p >= 30) return 'w'
  return 'd'
}
onMounted(() => { getNum() })
</script>

<style lang="scss" scoped>
.home-page { margin: 0 auto; min-width: 0; }

/* ── 首页标题 ── */
.page-header { margin-bottom: 16px; }
.page-title { font: 600 18px/1.3 inherit; color: var(--gray-900); margin: 0 0 2px; }
.page-desc { font-size: 12px; color: var(--gray-300); margin: 0; }

/* ── 概览卡 ── */
.stats-row { display: grid; grid-template-columns: repeat(4,1fr); gap: 14px; margin-bottom: 18px; }
.stat-card {
  background: var(--white); border: 1px solid var(--gray-200); border-radius: 8px; padding: 18px 22px;
  border-top: 2px solid transparent;
  &--primary { border-top-color: var(--blue); }
  &--neutral { border-top-color: var(--gray-200); }
  &--danger  { border-top-color: var(--el-color-danger); }
  &--success { border-top-color: var(--el-color-success); }
}
.stat-num {
  font: 700 28px/1 'DM Sans','Inter',ui-monospace,monospace;
  color: var(--gray-900); letter-spacing: -.02em; margin-bottom: 4px;
  &.danger { color: var(--el-color-danger); }
  &.success { color: var(--el-color-success); }
}
.stat-desc { font-size: 13px; color: var(--gray-600); span { color: var(--gray-300); font-size: 11px; margin-left: 4px; } }

/* ── 双栏 ── */
.content-row { display: flex; gap: 16px; }
.main-panel { flex: 1; background: var(--white); border: 1px solid var(--gray-200); border-radius: 8px; overflow: hidden; }
.sub-panel  { flex: 1; background: var(--white); border: 1px solid var(--gray-200); border-radius: 8px; overflow: hidden; }

.panel-head {
  padding: 13px 20px 11px; border-bottom: 1px solid var(--gray-200);
  font: 600 14px/1.4 inherit; color: var(--gray-900);
  em { font-style: normal; font-size: 10px; color: var(--gray-300); margin-left: 8px; letter-spacing: .06em; font-family: 'DM Sans',monospace; font-weight: 400; }
}
/* 两侧面板标题统一样式，不做差异化覆盖 */

/* ── 表格内 ── */
b { font-weight: 600; color: var(--gray-900); font-size: 13px; }
.batch-list {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 4px 16px;
  li { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
}
.batch-name { flex: 1; min-width: 0; font-size: 13px; color: var(--gray-600); overflow: hidden; text-overflow: ellipsis; white-space: nowrap; }
.batch-pct {
  font: 700 11px/1 'DM Sans',monospace; min-width: 40px; text-align: center; padding: 2px 6px; border-radius: 4px;
  background: var(--gray-100); color: var(--gray-400);
  &.s { color: var(--el-color-success); background: rgba(0,180,42,.06); }
  &.p { color: var(--blue); background: rgba(0,102,255,.06); }
  &.w { color: var(--el-color-warning); background: rgba(255,125,0,.06); }
  &.d { color: var(--el-color-danger); background: rgba(245,63,63,.06); }
}
.batch-more {
  display: block; width: 100% !important; margin: 6px 0 2px !important; padding-top: 6px;
  font-size: 12px; color: var(--gray-300); cursor: pointer; text-align: right; border-top: 1px solid var(--gray-100);
  &:hover { color: var(--blue); }
}

/* ── 弹窗 ── */
.dlg-title { font: 600 15px/1 inherit; color: var(--gray-900); padding-bottom: 12px; border-bottom: 1px solid var(--gray-200); margin-bottom: 12px; }
.dlg-head { display: flex; justify-content: space-between; padding: 8px 12px; background: var(--gray-50); border-radius: 8px; margin-bottom: 4px; font-size: 11px; font-weight: 600; color: var(--gray-600); }
.dlg-list {
  li { display: flex; justify-content: space-between; padding: 10px 12px; border-bottom: 1px solid var(--gray-100); font-size: 13px; color: var(--gray-900);
    &:hover { background: var(--gray-50); }
    span:last-child { font: 700 13px/1 'DM Sans',monospace;
      &.s { color: var(--el-color-success); } &.p { color: var(--blue); } &.w { color: var(--el-color-warning); } &.d { color: var(--el-color-danger); }
    }
  }
}
</style>

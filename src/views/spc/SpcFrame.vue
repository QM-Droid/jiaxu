<template>
  <div ref="wrapperRef" class="spc-frame" :class="{ 'is-fullscreen': isFullscreen }">
    <button class="fs-btn" @click="toggleFullscreen" :title="isFullscreen ? '退出全屏' : '全屏'">
      {{ isFullscreen ? '⛶ 退出全屏' : '⛶ 全屏' }}
    </button>
    <iframe :src="src" class="spc-iframe" frameborder="0" allow="clipboard-read; clipboard-write" />
  </div>
</template>

<script setup>
import { ref, onMounted, onBeforeUnmount } from 'vue'

defineProps({
  src: { type: String, default: 'http://127.0.0.1:8050' }
})

const wrapperRef = ref(null)
const isFullscreen = ref(false)

function toggleFullscreen() {
  if (!document.fullscreenElement) {
    wrapperRef.value.requestFullscreen().then(() => { isFullscreen.value = true })
  } else {
    document.exitFullscreen().then(() => { isFullscreen.value = false })
  }
}
function syncFullscreenState() {
  isFullscreen.value = !!document.fullscreenElement
}

onMounted(() => {
  document.body.classList.add('spc-page-active')
  document.addEventListener('fullscreenchange', syncFullscreenState)
})
onBeforeUnmount(() => {
  document.body.classList.remove('spc-page-active')
  document.removeEventListener('fullscreenchange', syncFullscreenState)
})
</script>

<style scoped>
.spc-frame {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: calc(100vh - 76px);
  background: #1a1d23;
  overflow: hidden;
}
.spc-frame.is-fullscreen {
  height: 100vh;
  min-height: 100vh;
}
.spc-iframe {
  width: 100%;
  height: 100%;
  border: none;
  display: block;
}
.fs-btn {
  position: absolute;
  top: 8px;
  right: 12px;
  z-index: 10;
  padding: 4px 10px;
  font-size: 12px;
  color: #fff;
  background: rgba(0, 0, 0, 0.4);
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 4px;
  cursor: pointer;
  user-select: none;
}
.fs-btn:hover {
  background: rgba(255, 255, 255, 0.15);
}
</style>

<!-- 非 scoped: 让若依主区域在 SPC 页面时与 iframe 衔接成一片深色 -->
<style>
body.spc-page-active .app-main {
  background: #1a1d23 !important;
}
</style>

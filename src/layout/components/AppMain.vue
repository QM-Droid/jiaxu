<template>
  <section class="app-main">
    <router-view v-slot="{ Component, route }">
      <transition name="fade-transform" mode="out-in">
        <keep-alive :include="tagsViewStore.cachedViews">
          <component
            v-if="!route.meta.link"
            :is="Component"
            :key="route.path"
          />
        </keep-alive>
      </transition>
    </router-view>
    <iframe-toggle />
  </section>
</template>

<script setup>
import iframeToggle from './IframeToggle/index'
import useTagsViewStore from '@/store/modules/tagsView'

const tagsViewStore = useTagsViewStore()
</script>

<style lang="scss" scoped>
.app-main {
  /* 40 = navbar 40px */
  min-height: calc(100vh - 40px);
  width: 100%;
  position: relative;
  overflow: auto;
}

.fixed-header + .app-main {
  padding-top: 40px;
}

.hasTagsView {
  .app-main {
    /* 76 = navbar + tags-view = 40 + 36 */
    min-height: initial;
    height: calc(100vh - 76px);
  }

  .fixed-header + .app-main {
    padding-top: 76px;
  }
}
</style>

<style lang="scss">
// fix css style bug in open el-dialog
.el-popup-parent--hidden {
  .fixed-header {
    padding-right: 6px;
  }
}

::-webkit-scrollbar {
  width: 6px;
  height: 6px;
}

::-webkit-scrollbar-track {
  background-color: #F2F3F5;
}

::-webkit-scrollbar-thumb {
  background-color: #C9CDD4;
  border-radius: 4px;

  &:hover {
    background-color: #86909C;
  }
}
</style>

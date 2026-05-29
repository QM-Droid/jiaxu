<template></template>

<script setup>
import { h } from 'vue'

const Fragment = (props, context) => {
  return h(FunctionalComponent, `h${props.level}`, context.attrs, context.slots)
}
</script>
<style lang="scss" scoped></style>

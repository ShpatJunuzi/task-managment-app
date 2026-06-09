<script setup>
defineProps({ loading: { type: Boolean, default: false } })
</script>

<template>
  <button v-bind="$attrs" :disabled="loading">
    <span v-if="loading" class="spinner-border spinner-border-sm me-2"></span>
    <slot />
  </button>
</template>
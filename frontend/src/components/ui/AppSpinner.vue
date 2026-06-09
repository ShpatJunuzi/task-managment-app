<script setup>
defineProps({ loading: { type: Boolean, default: false } })
</script>

<template>
  <div v-if="loading" class="spinner-border text-primary" role="status">
    <span class="visually-hidden">Loading...</span>
  </div>
</template>
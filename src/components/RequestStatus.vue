<script setup>
defineProps({ isLoading: Boolean, error: String });
const emit = defineEmits(['retry']);
</script>

<template>
  <div v-if="isLoading" class="notice" role="status">Загружаем товары…</div>
  <div v-else-if="error" class="notice notice-error" role="alert">
    <p>{{ error }}</p>
    <button type="button" class="button secondary" @click="emit('retry')">Повторить загрузку</button>
  </div>
</template>

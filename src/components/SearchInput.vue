<script setup>
const search = defineModel({ type: String, required: true });
</script>

<template>
  <label class="field">
    Поиск по названию
    <input v-model="search" type="search">
  </label>
</template>

<script setup>
import SearchInput from './SearchInput.vue';
import { CATEGORY_LABELS } from '../data/categories.js';

const search = defineModel('search', { type: String, required: true });
const category = defineModel('category', { type: String, required: true });
const sort = defineModel('sort', { type: String, required: true });
const emit = defineEmits(['reset']);
</script>

<template>
  <div class="controls">
    <SearchInput v-model="search" />
    <label class="field">
      Категория
      <select v-model="category">
        <option value="all">Все категории</option>
        <option v-for="(name, id) in CATEGORY_LABELS" :key="id" :value="id">{{ name }}</option>
      </select>
    </label>
    <label class="field">
      Сортировка
      <select v-model="sort">
        <option value="default">По умолчанию</option>
        <option value="asc">Сначала дешевле</option>
        <option value="desc">Сначала дороже</option>
        <option value="title">По названию</option>
      </select>
    </label>
    <button class="button secondary" type="button" @click="emit('reset')">Сбросить</button>
  </div>
</template>

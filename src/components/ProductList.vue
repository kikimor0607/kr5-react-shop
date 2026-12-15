<script setup>
import ProductCard from './ProductCard.vue';

defineProps({ products: { type: Array, required: true } });
const emit = defineEmits(['add']);
</script>

<template>
  <div v-if="products.length" class="product-grid">
    <ProductCard v-for="product in products" :key="product.id" :product="product" @add="emit('add', $event)" />
  </div>
  <p v-else class="notice" role="status">Ничего не найдено. Попробуйте изменить фильтры.</p>
</template>

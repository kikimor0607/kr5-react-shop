<script setup>
import { CATEGORY_LABELS } from '../data/categories.js';
import { finalPrice, formatPrice, productPhoto } from '../utils/productUtils.js';

defineProps({ product: { type: Object, required: true } });
const emit = defineEmits(['add']);
</script>

<template>
  <article class="product-card">
    <img class="card-photo" :src="productPhoto(product)"
      :alt="product.category === 'accessory' ? 'Заваривание в воронке' : 'Жареные зёрна'"
      width="800" height="600" loading="lazy">
    <div class="card-body">
      <p class="muted small">{{ CATEGORY_LABELS[product.category] }} · {{ product.unit }}</p>
      <h3><RouterLink :to="`/catalog/${product.id}`">{{ product.title }}</RouterLink></h3>
      <p>{{ product.description }}</p>
      <div class="price">
        {{ formatPrice(finalPrice(product)) }}
        <del v-if="product.discountPercent > 0">{{ formatPrice(product.price) }}</del>
      </div>
      <div class="actions">
        <RouterLink class="button secondary" :to="`/catalog/${product.id}`">Подробнее</RouterLink>
        <button class="button" type="button" :disabled="!product.isAvailable" @click="emit('add', product)">
          {{ product.isAvailable ? 'В корзину' : 'Нет в наличии' }}
        </button>
      </div>
    </div>
  </article>
</template>

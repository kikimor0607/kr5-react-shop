<script setup>
import { computed } from 'vue';
import { getProducts } from '../api/productsApi.js';
import ProductList from '../components/ProductList.vue';
import RequestStatus from '../components/RequestStatus.vue';
import { useCart } from '../composables/useCart.js';
import { useRequest } from '../composables/useRequest.js';
import { asset } from '../utils/productUtils.js';

const { addProduct } = useCart();
const { data, isLoading, error, retry } = useRequest(getProducts);
const featured = computed(() => data.value?.filter(product => product.isAvailable).slice(0, 3) ?? []);
</script>

<template>
  <section class="hero">
    <div>
      <p class="small">Обжарочная кофе</p>
      <h1>Кофе свежей обжарки</h1>
      <p>Моносорта, смеси для эспрессо и всё для заваривания дома.</p>
      <RouterLink class="button" to="/catalog">Открыть каталог</RouterLink>
    </div>
    <img :src="asset('images/hero-960.webp')" alt="Чашка кофе и жареные зёрна" width="960" height="720">
  </section>
  <section>
    <h2>Выбор для дома</h2>
    <RequestStatus v-if="isLoading || error" :is-loading="isLoading" :error="error" @retry="retry" />
    <ProductList v-else :products="featured" @add="addProduct" />
  </section>
</template>

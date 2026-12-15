<script setup>
import { computed, ref } from 'vue';
import { getProducts } from '../api/productsApi.js';
import CatalogControls from '../components/CatalogControls.vue';
import ProductList from '../components/ProductList.vue';
import RequestStatus from '../components/RequestStatus.vue';
import { useCart } from '../composables/useCart.js';
import { useRequest } from '../composables/useRequest.js';
import { filterProducts } from '../utils/productUtils.js';

const search = ref('');
const category = ref('all');
const sort = ref('default');
const { addProduct } = useCart();
const { data, isLoading, error, retry } = useRequest(getProducts);
const visible = computed(() => filterProducts(data.value ?? [], {
  search: search.value, category: category.value, sort: sort.value,
}));

function reset() {
  search.value = '';
  category.value = 'all';
  sort.value = 'default';
}
</script>

<template>
  <section>
    <h1>Каталог</h1>
    <CatalogControls v-model:search="search" v-model:category="category" v-model:sort="sort" @reset="reset" />
    <RequestStatus v-if="isLoading || error" :is-loading="isLoading" :error="error" @retry="retry" />
    <template v-else>
      <p class="muted" role="status">Найдено товаров: {{ visible.length }}</p>
      <ProductList :products="visible" @add="addProduct" />
    </template>
  </section>
</template>

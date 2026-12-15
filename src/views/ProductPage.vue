<script setup>
import { useRoute } from 'vue-router';
import { getProductById } from '../api/productsApi.js';
import RequestStatus from '../components/RequestStatus.vue';
import { useCart } from '../composables/useCart.js';
import { useRequest } from '../composables/useRequest.js';
import { CATEGORY_LABELS } from '../data/categories.js';
import { finalPrice, formatPrice, productPhoto } from '../utils/productUtils.js';
import NotFoundPage from './NotFoundPage.vue';

const route = useRoute();
const { addProduct } = useCart();
const { data: product, isLoading, error, retry } = useRequest(getProductById, () => route.params.productId);
</script>

<template>
  <RequestStatus v-if="isLoading || error" :is-loading="isLoading" :error="error" @retry="retry" />
  <NotFoundPage v-else-if="!product" product />
  <template v-else>
    <p><RouterLink to="/catalog">← Каталог</RouterLink></p>
    <article class="detail panel">
      <img class="card-photo" :src="productPhoto(product)"
        :alt="product.category === 'accessory' ? 'Заваривание в воронке' : 'Жареные зёрна'"
        width="800" height="600">
      <div>
        <p class="muted">{{ CATEGORY_LABELS[product.category] }} · {{ product.unit }}</p>
        <h1>{{ product.title }}</h1>
        <p>{{ product.about }}</p>
        <p class="price">
          {{ formatPrice(finalPrice(product)) }}
          <del v-if="product.discountPercent > 0">{{ formatPrice(product.price) }}</del>
        </p>
        <div class="actions">
          <button type="button" class="button" :disabled="!product.isAvailable" @click="addProduct(product)">
            {{ product.isAvailable ? 'В корзину' : 'Нет в наличии' }}
          </button>
          <RouterLink v-if="product.isAvailable" class="button secondary" :to="{ path: '/order', query: { product: product.id } }">
            Оставить заявку
          </RouterLink>
        </div>
      </div>
    </article>
    <section class="panel detail-specs">
      <h2>Характеристики</h2>
      <table class="specs">
        <tbody>
          <tr v-for="[name, value] in product.specs" :key="name">
            <th scope="row">{{ name }}</th><td>{{ value }}</td>
          </tr>
        </tbody>
      </table>
    </section>
  </template>
</template>

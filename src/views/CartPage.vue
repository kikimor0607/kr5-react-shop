<script setup>
import { computed, ref } from 'vue';
import { useCart } from '../composables/useCart.js';
import { calculateCart, finalPrice, formatPrice } from '../utils/productUtils.js';

const { items, changeQuantity, clear } = useCart();
const promo = ref('');
const applied = ref(false);
const promoError = ref('');
const totals = computed(() => calculateCart(items.value, applied.value ? 'FIRST10' : ''));

function applyPromo() {
  applied.value = promo.value.trim().toUpperCase() === 'FIRST10';
  promoError.value = applied.value ? '' : 'Такого промокода нет.';
}
</script>

<template>
  <section>
    <h1>Корзина</h1>
    <div v-if="items.length === 0" class="panel">
      <p>В корзине пока пусто.</p>
      <RouterLink class="button" to="/catalog">В каталог</RouterLink>
    </div>
    <div v-else class="cart-layout">
      <ul class="panel cart-list">
        <li v-for="{ product, quantity } in items" :key="product.id">
          <RouterLink :to="`/catalog/${product.id}`">{{ product.title }}</RouterLink>
          <p class="muted">{{ formatPrice(finalPrice(product)) }} · {{ product.unit }}</p>
          <div class="actions">
            <button type="button" class="button secondary" :aria-label="`Уменьшить количество: ${product.title}`"
              :disabled="quantity <= 1" @click="changeQuantity(product.id, quantity - 1)">−</button>
            <span aria-label="Количество">{{ quantity }}</span>
            <button type="button" class="button secondary" :aria-label="`Увеличить количество: ${product.title}`"
              :disabled="quantity >= 99" @click="changeQuantity(product.id, quantity + 1)">+</button>
            <button type="button" class="button secondary" :aria-label="`Удалить: ${product.title}`"
              @click="changeQuantity(product.id, 0)">Удалить</button>
          </div>
        </li>
        <li><button type="button" class="button secondary" @click="clear">Очистить корзину</button></li>
      </ul>
      <div class="panel">
        <h2>Итого</h2>
        <p>Товары: {{ formatPrice(totals.subtotal) }}</p>
        <form class="order-form" @submit.prevent="applyPromo">
          <label class="field">Промокод<input v-model="promo"></label>
          <button type="submit" class="button secondary">Применить</button>
        </form>
        <p class="muted small promo-hint">FIRST10 даёт 10% от 1500 ₽.</p>
        <p v-if="promoError" class="field-error" role="status">{{ promoError }}</p>
        <p v-else-if="applied" role="status">
          {{ totals.discount ? `Скидка: ${formatPrice(totals.discount)}` : 'Промокод применится от 1500 ₽.' }}
        </p>
        <p class="price" aria-label="Сумма со скидкой">{{ formatPrice(totals.total) }}</p>
        <RouterLink class="button" :to="{ path: '/order', query: totals.discount ? { promo: 'FIRST10' } : {} }">
          Перейти к заявке
        </RouterLink>
      </div>
    </div>
  </section>
</template>

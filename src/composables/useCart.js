import { computed, inject, onUnmounted, provide, ref } from 'vue';
import { useStoredState } from './useStoredState.js';

const cartKey = Symbol('cart');

function validCart(value) {
  return Array.isArray(value) && value.every(item =>
    Number.isInteger(item?.product?.id) && typeof item.product.title === 'string' &&
    Number.isFinite(item.product.price) && Number.isFinite(item.product.discountPercent) &&
    Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99
  );
}

export function provideCart() {
  const items = useStoredState('zerno-kr5-cart', [], validCart);
  const count = computed(() => items.value.reduce((sum, item) => sum + item.quantity, 0));
  const status = ref('');
  let timeout;

  function addProduct(product) {
    if (!product.isAvailable) return;
    const match = items.value.find(item => item.product.id === product.id);
    if (match) match.quantity = Math.min(match.quantity + 1, 99);
    else items.value.push({ product, quantity: 1 });

    status.value = `${product.title} в корзине.`;
    clearTimeout(timeout);
    timeout = setTimeout(() => { status.value = ''; }, 3200);
  }

  function changeQuantity(id, quantity) {
    if (quantity === 0) {
      items.value = items.value.filter(item => item.product.id !== id);
      return;
    }
    const match = items.value.find(item => item.product.id === id);
    if (match) match.quantity = Math.min(99, Math.max(1, quantity));
  }

  function clear() {
    items.value = [];
  }

  onUnmounted(() => clearTimeout(timeout));
  const cart = { items, count, status, addProduct, changeQuantity, clear };
  provide(cartKey, cart);
  return cart;
}

export function useCart() {
  return inject(cartKey);
}

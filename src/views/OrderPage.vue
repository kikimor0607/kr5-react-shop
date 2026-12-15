<script setup>
import { computed, ref } from 'vue';
import { useRoute } from 'vue-router';
import { submitOrder } from '../api/orderApi.js';
import { getProductById } from '../api/productsApi.js';
import FormField from '../components/FormField.vue';
import RequestStatus from '../components/RequestStatus.vue';
import { useCart } from '../composables/useCart.js';
import { useRequest } from '../composables/useRequest.js';
import { useStoredState } from '../composables/useStoredState.js';
import { initialForm, isOrderDraft, validateOrder } from '../utils/formValidation.js';
import { calculateCart, formatPrice } from '../utils/productUtils.js';

const route = useRoute();
const { items } = useCart();
const hasSelection = computed(() => typeof route.query.product === 'string');
const { data: selected, isLoading, error, retry } = useRequest(
  getProductById, () => route.query.product, () => hasSelection.value,
);
const promo = computed(() => hasSelection.value ? '' : (route.query.promo ?? ''));
const canSubmit = computed(() => !hasSelection.value || Boolean(selected.value?.isAvailable));
const orderItems = computed(() => {
  if (!hasSelection.value) return items.value;
  return selected.value?.isAvailable ? [{ product: selected.value, quantity: 1 }] : [];
});
const total = computed(() => calculateCart(orderItems.value, promo.value).total);
const formData = useStoredState('zerno-kr5-order', { ...initialForm }, isOrderDraft);
const errors = ref({});
const status = ref('idle');

function clearError(name) {
  delete errors.value[name];
  status.value = 'idle';
}

async function submit(event) {
  if (status.value === 'sending' || !canSubmit.value) return;

  errors.value = validateOrder(formData.value);
  const firstError = Object.keys(errors.value)[0];
  if (firstError) {
    event.currentTarget.elements.namedItem(firstError)?.focus();
    return;
  }

  status.value = 'sending';
  try {
    const order = Object.fromEntries(
      Object.keys(initialForm).map(key => [key, formData.value[key].trim()]),
    );
    const result = await submitOrder({
      ...order,
      items: orderItems.value.map(({ product, quantity }) => ({ id: product.id, quantity })),
      promo: promo.value,
    });
    if (!result.accepted) throw new Error('Заявка не принята.');
    formData.value = { ...initialForm };
    status.value = 'success';
  } catch {
    status.value = 'error';
  }
}
</script>

<template>
  <section class="panel order-panel" aria-labelledby="order-title">
    <h1 id="order-title">Заявка на заказ</h1>
    <p class="muted">Укажите контакты. В учебной версии заявка обрабатывается в браузере.</p>
    <RequestStatus v-if="hasSelection" :is-loading="isLoading" :error="error" @retry="retry" />
    <p v-if="hasSelection && !isLoading && !error && !canSubmit" class="field-error" role="alert">
      Выбранный товар недоступен. Вернитесь в каталог.
    </p>
    <div v-if="orderItems.length" class="order-summary">
      <ul>
        <li v-for="{ product, quantity } in orderItems" :key="product.id">{{ product.title }} × {{ quantity }}</li>
      </ul>
      <p>Товары на сумму {{ formatPrice(total) }}</p>
    </div>

    <form class="order-form" novalidate @submit.prevent="submit">
      <fieldset :disabled="status === 'sending'">
        <FormField v-model="formData.name" name="name" label="Имя" autocomplete="name" required
          :error="errors.name" @update:model-value="clearError('name')" />
        <FormField v-model="formData.email" name="email" label="Email" type="email" autocomplete="email" required
          :error="errors.email" @update:model-value="clearError('email')" />
        <FormField v-model="formData.phone" name="phone" label="Телефон" type="tel" autocomplete="tel" required
          :error="errors.phone" @update:model-value="clearError('phone')" />
        <FormField v-model="formData.comment" name="comment" label="Комментарий (необязательно)" multiline
          :error="errors.comment" @update:model-value="clearError('comment')" />
        <button class="button" type="submit" :disabled="!canSubmit">
          {{ status === 'sending' ? 'Отправляем…' : 'Отправить заявку' }}
        </button>
      </fieldset>
    </form>
    <p v-if="status === 'error'" class="notice notice-error" role="alert">Не удалось отправить заявку. Попробуйте ещё раз.</p>
    <p v-else-if="status === 'success'" class="notice notice-success" role="status">Заявка принята в демонстрационном режиме.</p>
  </section>
</template>

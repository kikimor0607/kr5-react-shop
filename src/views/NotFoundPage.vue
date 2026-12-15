<script setup>
defineProps({ product: Boolean });
</script>

<template>
  <section class="panel">
    <h1>404</h1>
    <p>{{ product ? 'Товар не найден.' : 'Страница не найдена.' }}</p>
    <RouterLink class="button" :to="product ? '/catalog' : '/'">{{ product ? 'В каталог' : 'На главную' }}</RouterLink>
  </section>
</template>

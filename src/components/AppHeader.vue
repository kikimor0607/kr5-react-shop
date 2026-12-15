<script setup>
import { asset } from '../utils/productUtils.js';

defineProps({ count: { type: Number, required: true } });
</script>

<template>
  <header class="top">
    <div class="wrap header-inner">
      <RouterLink class="brand" to="/">
        <img :src="asset('images/favicon.svg')" alt="" width="30" height="30">Зерно
      </RouterLink>
      <nav class="nav" aria-label="Основное меню">
        <RouterLink to="/catalog">Каталог</RouterLink>
        <RouterLink to="/about">О магазине</RouterLink>
        <RouterLink to="/order">Заявка</RouterLink>
        <RouterLink to="/cart">Корзина ({{ count }})</RouterLink>
      </nav>
    </div>
  </header>
</template>

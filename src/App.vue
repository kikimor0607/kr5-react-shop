<script setup>
import AppHeader from './components/AppHeader.vue';
import { provideCart } from './composables/useCart.js';

const { count, status } = provideCart();
</script>

<template>
  <a class="skip" href="#main">К содержанию</a>
  <AppHeader :count="count" />
  <main id="main" class="wrap" tabindex="-1">
    <RouterView />
  </main>
  <div class="toast" role="status">{{ status }}</div>
  <footer>
    <div class="wrap footer-inner">
      <span>© 2026 Зерно · Бачинский Даниэль</span>
      <RouterLink to="/about">О магазине</RouterLink>
    </div>
  </footer>
</template>

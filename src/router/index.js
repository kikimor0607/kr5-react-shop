import { createRouter, createWebHistory } from 'vue-router';
import HomePage from '../views/HomePage.vue';
import NotFoundPage from '../views/NotFoundPage.vue';

export default createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes: [
    { path: '/', component: HomePage },
    { path: '/catalog', component: () => import('../views/CatalogPage.vue') },
    { path: '/catalog/:productId', alias: '/product/:productId', component: () => import('../views/ProductPage.vue') },
    { path: '/about', component: () => import('../views/AboutPage.vue') },
    { path: '/order', component: () => import('../views/OrderPage.vue') },
    { path: '/cart', component: () => import('../views/CartPage.vue') },
    { path: '/:pathMatch(.*)*', component: NotFoundPage },
  ],
  scrollBehavior(to, from, savedPosition) {
    return savedPosition ?? { top: 0 };
  },
});

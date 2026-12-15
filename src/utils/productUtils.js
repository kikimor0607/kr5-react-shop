const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

export const formatPrice = amount => rubles.format(amount);
export const finalPrice = product => Math.round(product.price * (100 - product.discountPercent) / 100);
export const asset = path => import.meta.env.BASE_URL + path;
export const productPhoto = product => asset(`images/products/${product.image}-800.webp`);

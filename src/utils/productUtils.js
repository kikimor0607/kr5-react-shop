const rubles = new Intl.NumberFormat('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 0,
});

export const formatPrice = amount => rubles.format(amount);
export const finalPrice = product => Math.round(product.price * (100 - product.discountPercent) / 100);
export const asset = path => import.meta.env.BASE_URL + path;
export const productPhoto = product => asset(`images/products/${product.image}-800.webp`);

export function filterProducts(products, { search, category, sort }) {
  const query = search.trim().toLocaleLowerCase('ru');
  const results = products.filter(product =>
    product.title.toLocaleLowerCase('ru').includes(query) &&
    (category === 'all' || product.category === category)
  );

  if (sort === 'asc') results.sort((a, b) => finalPrice(a) - finalPrice(b));
  if (sort === 'desc') results.sort((a, b) => finalPrice(b) - finalPrice(a));
  if (sort === 'title') results.sort((a, b) => a.title.localeCompare(b.title, 'ru'));
  return results;
}

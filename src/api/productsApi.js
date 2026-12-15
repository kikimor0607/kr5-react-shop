const productsUrl = import.meta.env.BASE_URL + 'products.json';

export async function requestJson(url, { signal } = {}) {
  const response = await fetch(url, { signal });
  if (!response.ok) throw new Error(`Не удалось загрузить каталог (HTTP ${response.status}).`);
  return response.json();
}

export async function getProducts(options) {
  const products = await requestJson(productsUrl, options);
  if (!Array.isArray(products)) throw new Error('Каталог пришёл в неверном формате.');
  return products;
}

export async function getProductById(id, options) {
  const products = await getProducts(options);
  return products.find(product => String(product.id) === String(id)) ?? null;
}

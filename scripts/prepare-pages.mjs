import { copyFile, mkdir, readFile } from 'node:fs/promises';

const dist = new URL('../dist/', import.meta.url);
const products = JSON.parse(await readFile(new URL('products.json', dist), 'utf8'));
const routes = [
  'catalog', 'about', 'cart', 'order',
  ...products.flatMap(({ id }) => [`catalog/${id}`, `product/${id}`]),
];

for (const route of routes) {
  const page = new URL(`${route}/`, dist);
  await mkdir(page, { recursive: true });
  await copyFile(new URL('index.html', dist), new URL('index.html', page));
}

await copyFile(new URL('index.html', dist), new URL('404.html', dist));

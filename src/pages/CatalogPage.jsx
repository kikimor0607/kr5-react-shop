import { useState } from 'react';
import { products } from '../data/products';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { filterProducts } from '../utils/productUtils';

const initialFilters = { search: '', category: 'all', sort: 'default' };

export default function CatalogPage({ onAdd }) {
  const [filters, setFilters] = useState(initialFilters);
  const visible = filterProducts(products, filters);
  function changeFilter(name, value) {
    setFilters(current => ({ ...current, [name]: value }));
  }
  return <section id="catalog">
    <h2>Каталог</h2>
    <CatalogControls filters={filters} onChange={changeFilter} onReset={() => setFilters(initialFilters)} />
    <p className="muted" role="status">Найдено товаров: {visible.length}</p>
    <ProductList products={visible} onAdd={onAdd} />
  </section>;
}

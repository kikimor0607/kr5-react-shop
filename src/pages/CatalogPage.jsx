import { useState } from 'react';
import { getProducts } from '../api/productsApi';
import useRequest from '../hooks/useRequest';
import RequestStatus from '../components/RequestStatus';
import CatalogControls from '../components/CatalogControls';
import ProductList from '../components/ProductList';
import { filterProducts } from '../utils/productUtils';

const initialFilters = { search: '', category: 'all', sort: 'default' };

export default function CatalogPage({ onAdd }) {
  const [filters, setFilters] = useState(initialFilters);
  const request = useRequest(getProducts);
  const visible = filterProducts(request.data ?? [], filters);
  function changeFilter(name, value) {
    setFilters(current => ({ ...current, [name]: value }));
  }
  return <section id="catalog">
    <h1>Каталог</h1>
    <CatalogControls filters={filters} onChange={changeFilter} onReset={() => setFilters(initialFilters)} />
    <RequestStatus {...request} />
    {!request.isLoading && !request.error && <>
    <p className="muted" role="status">Найдено товаров: {visible.length}</p>
    <ProductList products={visible} onAdd={onAdd} />
    </>}
  </section>;
}

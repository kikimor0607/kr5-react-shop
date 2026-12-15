import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) return <p role="status">Ничего не найдено. Попробуйте изменить фильтры.</p>;
  return <div className="product-grid">
    {products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
  </div>;
}

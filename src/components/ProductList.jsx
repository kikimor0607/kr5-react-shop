import Alert from '@mui/material/Alert';
import ProductCard from './ProductCard';

export default function ProductList({ products, onAdd }) {
  if (products.length === 0) return <Alert severity="info" role="status">Ничего не найдено. Попробуйте изменить фильтры.</Alert>;
  return <div className="product-grid">
    {products.map(product => <ProductCard key={product.id} product={product} onAdd={onAdd} />)}
  </div>;
}

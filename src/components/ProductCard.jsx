import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import { Link } from 'react-router-dom';
import { CATEGORY_LABELS } from '../data/categories';
import { finalPrice, formatPrice, productPhoto } from '../utils/productUtils';

export default function ProductCard({ product, onAdd }) {
  return (
    <Card component="article" className="product-card" variant="outlined">
      <img className="card-photo" src={productPhoto(product)} alt={product.category === 'accessory' ? 'Заваривание в воронке' : 'Жареные зёрна'} width="800" height="600" loading="lazy" />
      <CardContent className="card-body" sx={{ '&:last-child': { pb: 2 } }}>
        <p className="muted small">{CATEGORY_LABELS[product.category]} · {product.unit}</p>
        <h3><Link to={`/catalog/${product.id}`}>{product.title}</Link></h3>
        <p>{product.description}</p>
        <div className="price">{formatPrice(finalPrice(product))} {product.discountPercent > 0 && <del>{formatPrice(product.price)}</del>}</div>
        <div className="actions"><Button component={Link} variant="outlined" to={`/catalog/${product.id}`}>Подробнее</Button>
        {onAdd && <Button variant="contained" disableElevation disabled={!product.isAvailable} onClick={() => onAdd(product)}>{product.isAvailable ? 'В корзину' : 'Нет в наличии'}</Button>}</div>
      </CardContent>
    </Card>
  );
}

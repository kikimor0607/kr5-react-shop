import { CATEGORY_LABELS } from '../data/categories';
import { finalPrice, formatPrice, productPhoto } from '../utils/productUtils';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <img className="card-photo" src={productPhoto(product)} alt={product.category === 'accessory' ? 'Заваривание в воронке' : 'Жареные зёрна'} width="800" height="600" loading="lazy" />
      <div className="card-body">
        <p className="muted small">{CATEGORY_LABELS[product.category]} · {product.unit}</p>
        <h3>{product.title}</h3>
        <p>{product.description}</p>
        <div className="price">{formatPrice(finalPrice(product))} {product.discountPercent > 0 && <del>{formatPrice(product.price)}</del>}</div>
        {onAdd && <button className="button" disabled={!product.isAvailable} onClick={() => onAdd(product)}>{product.isAvailable ? 'В корзину' : 'Нет в наличии'}</button>}
      </div>
    </article>
  );
}

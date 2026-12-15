import { Link, useParams } from 'react-router-dom';
import { products } from '../data/products';
import { CATEGORY_LABELS } from '../data/categories';
import { finalPrice, formatPrice, productPhoto } from '../utils/productUtils';
import NotFoundPage from './NotFoundPage';

export default function ProductPage({ onAdd }) {
  const { productId, id } = useParams();
  const product = products.find(item => String(item.id) === (productId ?? id));
  if (!product) return <NotFoundPage product />;
  return <ProductDetails product={product} onAdd={onAdd} />;
}

function ProductDetails({ product, onAdd }) {
  return <>
    <p><Link to="/catalog">← Каталог</Link></p>
    <article className="detail panel">
      <img className="card-photo" src={productPhoto(product)} width="800" height="600" alt={product.category === 'accessory' ? 'Заваривание в воронке' : 'Жареные зёрна'} />
      <div>
        <p className="muted">{CATEGORY_LABELS[product.category]} · {product.unit}</p>
        <h1>{product.title}</h1>
        <p>{product.about}</p>
        <p className="price">{formatPrice(finalPrice(product))} {product.discountPercent > 0 && <del>{formatPrice(product.price)}</del>}</p>
        <div className="actions">
          <button className="button" disabled={!product.isAvailable} onClick={() => onAdd(product)}>{product.isAvailable ? 'В корзину' : 'Нет в наличии'}</button>
          {product.isAvailable && <Link className="button secondary" to={`/order?product=${product.id}`}>Оставить заявку</Link>}
        </div>
      </div>
    </article>
    <section className="panel">
      <h2>Характеристики</h2>
      <table className="specs"><tbody>{product.specs.map(([name, value]) => <tr key={name}><th scope="row">{name}</th><td>{value}</td></tr>)}</tbody></table>
    </section>
  </>;
}

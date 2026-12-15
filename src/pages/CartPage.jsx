import { useState } from 'react';
import { Link } from 'react-router-dom';
import { finalPrice, formatPrice } from '../utils/productUtils';

export default function CartPage({ items, changeQuantity, clear }) {
  const [promo, setPromo] = useState('');
  const [applied, setApplied] = useState(false);
  const [promoError, setPromoError] = useState('');
  const subtotal = items.reduce((sum, { product, quantity }) => sum + finalPrice(product) * quantity, 0);
  const discount = applied && subtotal >= 1500 ? Math.round(subtotal * 0.1) : 0;

  function applyPromo(event) {
    event.preventDefault();
    const valid = promo.trim().toUpperCase() === 'FIRST10';
    setApplied(valid);
    setPromoError(valid ? '' : 'Такого промокода нет.');
  }

  return <section>
    <h1>Корзина</h1>
    {items.length === 0 ? <div className="panel"><p>В корзине пока пусто.</p><Link className="button" to="/catalog">В каталог</Link></div> :
      <div className="cart-layout">
        <ul className="panel cart-list">
          {items.map(({ product, quantity }) => <li key={product.id}>
            <Link to={`/catalog/${product.id}`}>{product.title}</Link>
            <p className="muted">{formatPrice(finalPrice(product))} · {product.unit}</p>
            <div className="actions">
              <button className="button secondary" aria-label={`Уменьшить количество: ${product.title}`} disabled={quantity <= 1} onClick={() => changeQuantity(product.id, quantity - 1)}>−</button>
              <span aria-label="Количество">{quantity}</span>
              <button className="button secondary" aria-label={`Увеличить количество: ${product.title}`} disabled={quantity >= 99} onClick={() => changeQuantity(product.id, quantity + 1)}>+</button>
              <button className="button secondary" aria-label={`Удалить: ${product.title}`} onClick={() => changeQuantity(product.id, 0)}>Удалить</button>
            </div>
          </li>)}
          <li><button className="button secondary" onClick={clear}>Очистить корзину</button></li>
        </ul>
        <div className="panel">
          <h2>Итого</h2>
          <p>Товары: {formatPrice(subtotal)}</p>
          <form onSubmit={applyPromo} className="order-form">
            <label className="field">Промокод<input value={promo} onChange={event => setPromo(event.target.value)} /></label>
            <button type="submit" className="button secondary">Применить</button>
          </form>
          <p className="muted small promo-hint">FIRST10 даёт 10% от 1500 ₽.</p>
          {promoError && <p className="field-error" role="status">{promoError}</p>}
          {applied && <p role="status">{discount ? `Скидка: ${formatPrice(discount)}` : 'Промокод применится от 1500 ₽.'}</p>}
          <p className="price" aria-label="Сумма со скидкой">{formatPrice(subtotal - discount)}</p>
          <Link className="button" to={`/order${discount ? '?promo=FIRST10' : ''}`}>Перейти к заявке</Link>
        </div>
      </div>}
  </section>;
}

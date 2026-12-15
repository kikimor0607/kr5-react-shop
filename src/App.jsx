import { lazy, Suspense, useEffect, useState } from 'react';
import { Link, Route, Routes, useLocation } from 'react-router-dom';
import Header from './components/Header';
import useLocalStorage from './hooks/useLocalStorage';
import AboutPage from './pages/AboutPage';
import CartPage from './pages/CartPage';
import HomePage from './pages/HomePage';
import NotFoundPage from './pages/NotFoundPage';
import ProductPage from './pages/ProductPage';

const CatalogPage = lazy(() => import('./pages/CatalogPage'));
const OrderPage = lazy(() => import('./pages/OrderPage'));
const emptyCart = [];
const validCart = value => Array.isArray(value) && value.every(item =>
  Number.isInteger(item?.product?.id) && typeof item.product.title === 'string' &&
  Number.isFinite(item.product.price) && Number.isFinite(item.product.discountPercent) &&
  Number.isInteger(item.quantity) && item.quantity >= 1 && item.quantity <= 99
);

export default function App() {
  const [items, setItems] = useLocalStorage('zerno-kr5-cart', emptyCart, validCart);
  const [cartStatus, setCartStatus] = useState(null);
  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const { pathname } = useLocation();

  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);

  useEffect(() => {
    if (!cartStatus) return;
    const timeout = setTimeout(() => setCartStatus(null), 3200);
    return () => clearTimeout(timeout);
  }, [cartStatus]);

  function addProduct(product) {
    if (!product.isAvailable) return;
    setItems(current => {
      const match = current.find(item => item.product.id === product.id);
      if (!match) return [...current, { product, quantity: 1 }];
      return current.map(item => item === match ? { product, quantity: Math.min(item.quantity + 1, 99) } : item);
    });
    setCartStatus({ text: `${product.title} в корзине.` });
  }

  function changeQuantity(id, quantity) {
    setItems(current => current.flatMap(item => {
      if (item.product.id !== id) return [item];
      return quantity ? [{ ...item, quantity }] : [];
    }));
  }

  return <>
    <a className="skip" href="#main">К содержанию</a>
    <Header count={count} />
    <main className="wrap" id="main">
      <Suspense fallback={<p role="status">Загружаем страницу…</p>}>
        <Routes>
          <Route path="/" element={<HomePage onAdd={addProduct} />} />
          <Route path="/catalog" element={<CatalogPage onAdd={addProduct} />} />
          <Route path="/catalog/:productId" element={<ProductPage onAdd={addProduct} />} />
          <Route path="/product/:id" element={<ProductPage onAdd={addProduct} />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/order" element={<OrderPage items={items} />} />
          <Route path="/cart" element={<CartPage items={items} changeQuantity={changeQuantity} clear={() => setItems(emptyCart)} />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </Suspense>
    </main>
    <div className="toast" role="status">{cartStatus?.text}</div>
    <footer><div className="wrap footer-inner"><span>© 2026 Зерно · Бачинский Даниэль</span><Link to="/about">О магазине</Link></div></footer>
  </>;
}

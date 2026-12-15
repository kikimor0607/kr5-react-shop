import Header from './components/Header';
import useLocalStorage from './hooks/useLocalStorage';
import OrderPage from './pages/OrderPage';
import CatalogPage from './pages/CatalogPage';
import { asset } from './utils/productUtils';

export default function App() {
  const [count, setCount] = useLocalStorage('zerno-kr5-count', 0, Number.isInteger);
  return <>
    <Header count={count} />
    <main className="wrap" id="top">
      <section className="hero">
        <div><p className="small">Обжарочная кофе</p><h1>Кофе свежей обжарки</h1><p>Моносорта, смеси для эспрессо и всё для заваривания дома.</p><a className="button" href="#catalog">Открыть каталог</a></div>
        <img src={asset('images/hero-960.webp')} alt="Чашка кофе и жареные зёрна" width="960" height="720" />
      </section>
      <CatalogPage onAdd={() => setCount(value => value + 1)} />
      <OrderPage />
    </main>
  </>;
}

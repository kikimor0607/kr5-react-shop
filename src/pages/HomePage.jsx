import { Link } from 'react-router-dom';
import ProductList from '../components/ProductList';
import { getProducts } from '../api/productsApi';
import useRequest from '../hooks/useRequest';
import RequestStatus from '../components/RequestStatus';
import { asset } from '../utils/productUtils';

export default function HomePage({ onAdd }) {
  const request = useRequest(getProducts);
  return <>
    <section className="hero">
      <div>
        <p className="small">Обжарочная кофе</p>
        <h1>Кофе свежей обжарки</h1>
        <p>Моносорта, смеси для эспрессо и всё для заваривания дома.</p>
        <Link className="button" to="/catalog">Открыть каталог</Link>
      </div>
      <img src={asset('images/hero-960.webp')} alt="Чашка кофе и жареные зёрна" width="960" height="720" />
    </section>
    <section><h2>Выбор для дома</h2><RequestStatus {...request} />{request.data && <ProductList products={request.data.filter(product => product.isAvailable).slice(0, 3)} onAdd={onAdd} />}</section>
  </>;
}

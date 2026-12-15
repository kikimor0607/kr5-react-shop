import { Link } from 'react-router-dom';

export default function NotFoundPage({ product = false }) {
  return <section className="panel">
    <h1>404</h1>
    <p>{product ? 'Товар не найден.' : 'Страница не найдена.'}</p>
    <Link className="button" to={product ? '/catalog' : '/'}>{product ? 'В каталог' : 'На главную'}</Link>
  </section>;
}

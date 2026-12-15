import { asset } from '../utils/productUtils';

export default function Header({ count = 0 }) {
  return (
    <header className="top">
      <div className="wrap header-inner">
        <a className="brand" href="#top"><img src={asset('images/favicon.svg')} alt="" />Зерно</a>
        <nav className="nav" aria-label="Основное меню">
          <a href="#catalog">Каталог</a>
          <span>Корзина · {count}</span>
        </nav>
      </div>
    </header>
  );
}

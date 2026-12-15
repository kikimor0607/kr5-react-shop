import { Link, NavLink } from 'react-router-dom';
import { asset } from '../utils/productUtils';

export default function Header({ count }) {
  return (
    <header className="top">
      <div className="wrap header-inner">
        <Link className="brand" to="/"><img src={asset('images/favicon.svg')} alt="" />Зерно</Link>
        <nav className="nav" aria-label="Основное меню">
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/about">О магазине</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink to="/cart">Корзина ({count})</NavLink>
        </nav>
      </div>
    </header>
  );
}

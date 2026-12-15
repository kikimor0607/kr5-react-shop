import AppBar from '@mui/material/AppBar';
import ShoppingBagOutlined from '@mui/icons-material/ShoppingBagOutlined';
import { Link, NavLink } from 'react-router-dom';
import { asset } from '../utils/productUtils';

export default function Header({ count }) {
  return (
    <AppBar position="static" component="header" elevation={0} sx={{ bgcolor: '#281c16', color: '#fff7ec' }}>
      <div className="wrap header-inner">
        <Link className="brand" to="/"><img src={asset('images/favicon.svg')} alt="" />Зерно</Link>
        <nav className="nav" aria-label="Основное меню">
          <NavLink to="/catalog">Каталог</NavLink>
          <NavLink to="/about">О магазине</NavLink>
          <NavLink to="/order">Заявка</NavLink>
          <NavLink className={({ isActive }) => isActive ? 'cart-link active' : 'cart-link'} to="/cart"><ShoppingBagOutlined fontSize="small" aria-hidden="true" /> Корзина ({count})</NavLink>
        </nav>
      </div>
    </AppBar>
  );
}

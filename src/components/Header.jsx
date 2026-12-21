import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import { useTheme } from '../context/ThemeContext';
import SearchBar from './SearchBar';

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { count } = useCart();
  const { favorites } = useFavorites();
  const { theme, toggleTheme } = useTheme();

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <button
          className="nav-toggle"
          aria-expanded={menuOpen}
          aria-label={menuOpen ? 'Закрыть меню' : 'Открыть меню'}
          onClick={() => setMenuOpen(o => !o)}
          type="button"
        >
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
          <span className="nav-toggle__bar" />
        </button>

        <Link
          className="site-header__logo"
          to="/"
          style={{ display: 'flex', alignItems: 'center', gap: 8 }}
        >
          <span style={{ fontSize: 32 }}>👗</span>
          <span>DRESS</span>
        </Link>

        <SearchBar />

        <nav className={`site-nav ${menuOpen ? 'is-open' : ''}`}>
          <ul className="site-nav__list">
            <li className="site-nav__item">
              <NavLink className="site-nav__link" to="/" end>
                Главная
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className="site-nav__link" to="/catalog">
                Каталог
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className="site-nav__link" to="/about">
                О нас
              </NavLink>
            </li>
            <li className="site-nav__item">
              <NavLink className="site-nav__link" to="/contacts">
                Контакты
              </NavLink>
            </li>
          </ul>
        </nav>

        <div className="site-header__actions">
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            type="button"
            aria-label="Переключить тему"
          >
            {theme === 'dark' ? '☀️' : '🌙'}
          </button>
          <Link className="favorites-btn" to="/favorites" aria-label="Избранное">
            ❤️ <span className="favorites-count">{favorites.length}</span>
          </Link>
          <Link className="cart-link" to="/cart" aria-label="Корзина">
            🛒 <span>{count}</span>
          </Link>
          <Link className="profile-link" to="/profile" aria-label="Профиль">
            👤
          </Link>
        </div>
      </div>
    </header>
  );
}
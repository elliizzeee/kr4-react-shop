import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductSocks() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 5;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Носки</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/носки.png" alt="Набор хлопковых носков, 3 пары, белого цвета" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Носки</h1>
          <p className="product-detail__description">Хлопковые носки (3 пары). Мягкие, дышащие, отлично держат форму после стирки.</p>
          <p className="product-detail__price">Цена: 500 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="S">S (35-38)</option>
              <option value="M">M (39-42)</option>
              <option value="L">L (43-46)</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Носки', price: 500, image: '/images/носки.png', link: '/product-socks', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Носки» в избранное">
              <span aria-hidden="true">{isFav ? '❤️' : '🤍'}</span>
            </button>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Характеристики товара</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Основные характеристики</caption>
            <thead><tr><th>Параметр</th><th>Значение</th></tr></thead>
            <tbody>
              <tr><td>Бренд</td><td>DRESS</td></tr>
              <tr><td>Страна производства</td><td>Россия</td></tr>
              <tr><td>Состав</td><td>80% хлопок, 20% полиамид</td></tr>
              <tr><td>Тип</td><td>Классические</td></tr>
              <tr><td>Количество</td><td>3 пары</td></tr>
              <tr><td>Сезон</td><td>Всесезонный</td></tr>
              <tr><td>Цвет</td><td>Белый</td></tr>
              <tr><td>Уход</td><td>Стирка при 40°</td></tr>
              <tr><td>Артикул</td><td>SC-005</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Игорь</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Хорошие носки, не скользят, не натирают.</p>
            <p className="review__date">20 сентября 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Павел</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Плотные, качественные. Чуть дороговато, но стоит.</p>
            <p className="review__date">11 сентября 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}
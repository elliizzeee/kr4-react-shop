import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductCardigan() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 8;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Кардиган</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/кардиган.png" alt="Тёплый вязаный кардиган крупной вязки молочного цвета с пуговицами и накладными карманами" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Кардиган</h1>
          <p className="product-detail__description">Теплый вязаный кардиган. Идеален для прохладной погоды. Крупная вязка и уютный крой.</p>
          <p className="product-detail__price">Цена: 3000 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="XS">XS</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Кардиган', price: 3000, image: '/images/кардиган.png', link: '/product-cardigan', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Кардиган» в избранное">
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
              <tr><td>Состав</td><td>50% шерсть, 50% акрил</td></tr>
              <tr><td>Тип вязки</td><td>Крупная (оверсайз)</td></tr>
              <tr><td>Застежка</td><td>Пуговицы</td></tr>
              <tr><td>Карманы</td><td>Накладные</td></tr>
              <tr><td>Сезон</td><td>Зима / Осень</td></tr>
              <tr><td>Цвет</td><td>Молочный</td></tr>
              <tr><td>Уход</td><td>Ручная стирка при 30°</td></tr>
              <tr><td>Артикул</td><td>CD-008</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Размерная сетка</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Таблица размеров (Кардиган)</caption>
            <thead><tr><th>Размер</th><th>Грудь (см)</th><th>Длина рукава (см)</th><th>Длина изделия (см)</th></tr></thead>
            <tbody>
              <tr><td>S/M</td><td>92-100</td><td>58</td><td>70</td></tr>
              <tr><td>L/XL</td><td>100-110</td><td>60</td><td>72</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Юлия</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Очень уютный, теплый. Мягкий, не колется. Ношу с удовольствием!</p>
            <p className="review__date">1 декабря 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Анастасия</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Красивый цвет, но лучше стирать вручную, чтобы не растянулся.</p>
            <p className="review__date">27 ноября 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}
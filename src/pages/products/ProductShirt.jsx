import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductShirt() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 6;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Рубашка</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/рубашка.png" alt="Классическая женская рубашка из хлопка, приталенного кроя, вид спереди" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Рубашка</h1>
          <p className="product-detail__description">Классическая рубашка. Подходит для офиса и повседневной носки. Отличное качество пошива.</p>
          <p className="product-detail__price">Цена: 3500 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="XS">XS</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Рубашка', price: 3500, image: '/images/рубашка.png', link: '/product-shirt', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Рубашка» в избранное">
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
              <tr><td>Состав</td><td>100% хлопок</td></tr>
              <tr><td>Тип ткани</td><td>Поплин</td></tr>
              <tr><td>Покрой</td><td>Классический</td></tr>
              <tr><td>Воротник</td><td>Отложной</td></tr>
              <tr><td>Сезон</td><td>Всесезонный</td></tr>
              <tr><td>Цвет</td><td>Голубой</td></tr>
              <tr><td>Уход</td><td>Стирка при 40°, глажка</td></tr>
              <tr><td>Артикул</td><td>RT-006</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Размерная сетка</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Таблица размеров (Рубашка)</caption>
            <thead><tr><th>Размер</th><th>Воротник (см)</th><th>Грудь (см)</th><th>Длина рукава (см)</th></tr></thead>
            <tbody>
              <tr><td>S (46)</td><td>38-39</td><td>92-96</td><td>62</td></tr>
              <tr><td>M (48)</td><td>39-40</td><td>96-100</td><td>63</td></tr>
              <tr><td>L (50)</td><td>40-41</td><td>100-104</td><td>64</td></tr>
              <tr><td>XL (52)</td><td>41-42</td><td>104-108</td><td>65</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Сергей</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Сидит отлично, не сковывает движения. Ткань приятная.</p>
            <p className="review__date">5 мая 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Владимир</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Хорошая рубашка, но мнется. Нужно гладить после каждой стирки.</p>
            <p className="review__date">22 июня 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}
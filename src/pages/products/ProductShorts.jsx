import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductShorts() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 4;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Шорты</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/шорты.png" alt="Спортивные шорты из полиэстера, тёмно-синего цвета, вид спереди" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Шорты</h1>
          <p className="product-detail__description">Спортивные шорты. Легкие, удобные, идеальны для тренировок и активного отдыха.</p>
          <p className="product-detail__price">Цена: 1500 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="XS">XS</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Шорты', price: 1500, image: '/images/шорты.png', link: '/product-shorts', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Шорты» в избранное">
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
              <tr><td>Состав</td><td>100% полиэстер</td></tr>
              <tr><td>Тип ткани</td><td>Спортивная синтетика</td></tr>
              <tr><td>Покрой</td><td>Свободный</td></tr>
              <tr><td>Длина</td><td>До середины бедра</td></tr>
              <tr><td>Сезон</td><td>Лето / Весна</td></tr>
              <tr><td>Цвет</td><td>Тёмно-синий</td></tr>
              <tr><td>Уход</td><td>Стирка при 30°</td></tr>
              <tr><td>Артикул</td><td>SH-004</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Размерная сетка</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Таблица размеров (Шорты)</caption>
            <thead><tr><th>Размер</th><th>Талия (см)</th><th>Бедра (см)</th><th>Длина (см)</th></tr></thead>
            <tbody>
              <tr><td>S (42-44)</td><td>64-68</td><td>90-94</td><td>38</td></tr>
              <tr><td>M (46-48)</td><td>68-72</td><td>94-98</td><td>40</td></tr>
              <tr><td>L (50-52)</td><td>72-76</td><td>98-102</td><td>42</td></tr>
              <tr><td>XL (54-56)</td><td>76-80</td><td>102-106</td><td>44</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Ольга</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Удобные, легкие. Идеально для тренировок.</p>
            <p className="review__date">2 августа 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Дмитрий</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Хорошие шорты, но немного блестят на солнце.</p>
            <p className="review__date">18 июля 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}
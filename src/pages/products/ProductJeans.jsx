import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductJeans() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 3;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Джинсы</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/джинсы.png" alt="Классические синие джинсы прямого кроя с высокой посадкой, вид спереди" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Джинсы</h1>
          <p className="product-detail__description">Классические синие джинсы прямого кроя. Плотный деним, удобная посадка. Настоящая база гардероба.</p>
          <p className="product-detail__price">Цена: 4000 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="XS">XS</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Джинсы', price: 4000, image: '/images/джинсы.png', link: '/product-jeans', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Джинсы» в избранное">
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
              <tr><td>Состав</td><td>98% хлопок, 2% эластан</td></tr>
              <tr><td>Тип ткани</td><td>Деним (Джинс)</td></tr>
              <tr><td>Покрой</td><td>Прямой</td></tr>
              <tr><td>Посадка</td><td>Высокая</td></tr>
              <tr><td>Сезон</td><td>Всесезонный</td></tr>
              <tr><td>Цвет</td><td>Синий (Indigo)</td></tr>
              <tr><td>Уход</td><td>Машинная стирка при 30°</td></tr>
              <tr><td>Артикул</td><td>JN-003</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Размерная сетка</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Таблица размеров (Джинсы)</caption>
            <thead><tr><th>Размер</th><th>Талия (см)</th><th>Бедра (см)</th><th>Длина по шву (см)</th></tr></thead>
            <tbody>
              <tr><td>S (42-44)</td><td>64-68</td><td>90-94</td><td>100</td></tr>
              <tr><td>M (46-48)</td><td>68-72</td><td>94-98</td><td>102</td></tr>
              <tr><td>L (50-52)</td><td>72-76</td><td>98-102</td><td>104</td></tr>
              <tr><td>XL (54-56)</td><td>76-80</td><td>102-106</td><td>106</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Анна</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Идеально! Качество супер, доставка быстрая.</p>
            <p className="review__date">10 октября 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Мария</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Супер, но немного маломерят. Берите на один размер больше.</p>
            <p className="review__date">5 октября 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Екатерина</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Отличное качество! Пришло быстро, размер полностью совпал.</p>
            <p className="review__date">1 октября 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}

import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductSkirt() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 2;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Юбка</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/юбка.png" alt="Летняя женская юбка свободного кроя из льна, бежевого цвета, вид спереди" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Юбка</h1>
          <p className="product-detail__description">Летняя юбка свободного кроя из льна. Легкая, дышащая, идеальна для жаркой погоды.</p>
          <p className="product-detail__price">Цена: 1500 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="XS">XS</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Юбка', price: 1500, image: '/images/юбка.png', link: '/product-skirt', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Юбка» в избранное">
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
              <tr><td>Состав</td><td>100% лён</td></tr>
              <tr><td>Тип ткани</td><td>Лён</td></tr>
              <tr><td>Покрой</td><td>Свободный</td></tr>
              <tr><td>Длина</td><td>Миди</td></tr>
              <tr><td>Сезон</td><td>Лето</td></tr>
              <tr><td>Цвет</td><td>Бежевый</td></tr>
              <tr><td>Уход</td><td>Стирка при 30°</td></tr>
              <tr><td>Артикул</td><td>SK-002</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Размерная сетка</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Таблица размеров (Юбка)</caption>
            <thead><tr><th>Размер</th><th>Талия (см)</th><th>Бедра (см)</th><th>Длина (см)</th></tr></thead>
            <tbody>
              <tr><td>S (42-44)</td><td>64-68</td><td>90-94</td><td>70</td></tr>
              <tr><td>M (46-48)</td><td>68-72</td><td>94-98</td><td>72</td></tr>
              <tr><td>L (50-52)</td><td>72-76</td><td>98-102</td><td>74</td></tr>
              <tr><td>XL (54-56)</td><td>76-80</td><td>102-106</td><td>76</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Елена</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Очень легкая и красивая. Идеально на лето!</p>
            <p className="review__date">15 июля 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Татьяна</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Хорошая юбка, но мнется. Лён есть лён.</p>
            <p className="review__date">3 августа 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}
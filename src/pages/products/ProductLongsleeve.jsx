import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../../context/CartContext';
import { useFavorites } from '../../context/FavoritesContext';

export default function ProductLongsleeve() {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const id = 7;
  const isFav = favorites.includes(id);
  const [size, setSize] = useState('M');

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">Лонгслив</span>
      </nav>

      <section className="section product-detail">
        <div className="product-detail__media">
          <div className="product-card__image-wrapper" style={{ height: 300, border: '1px solid var(--color-border)', borderRadius: 'var(--radius-md)' }}>
            <img src="/images/лонгслив.png" alt="Лонгслив с длинным рукавом из хлопка серого цвета, вид спереди" style={{ width: '100%', height: '100%', objectFit: 'contain' }} />
          </div>
        </div>
        <div className="product-detail__info">
          <h1 className="product-detail__title">Лонгслив</h1>
          <p className="product-detail__description">Лонгслив с длинным рукавом. Теплый, стильный и невероятно мягкий. Отличный выбор на прохладную погоду.</p>
          <p className="product-detail__price">Цена: 2300 руб.</p>
          <div style={{ marginBottom: 16 }}>
            <label htmlFor="size-select" style={{ fontWeight: 'bold', marginRight: 8 }}>Размер:</label>
            <select id="size-select" className="size-select" value={size} onChange={e => setSize(e.target.value)} style={{ padding: '10px 14px', border: '1px solid var(--color-border)', borderRadius: 'var(--radius-sm)', fontSize: 16 }}>
              <option value="XS">XS</option><option value="S">S</option><option value="M">M</option><option value="L">L</option><option value="XL">XL</option>
            </select>
          </div>
          <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
            <button className="button button--secondary cart-add" type="button"
              onClick={() => addToCart({ name: 'Лонгслив', price: 2300, image: '/images/лонгслив.png', link: '/product-longsleeve', size })}
              style={{ padding: '12px 24px', width: '100%', maxWidth: 250 }}>
              Добавить в корзину
            </button>
            <button className="fav-toggle" type="button" onClick={() => toggleFavorite(id)} aria-label="Добавить товар «Лонгслив» в избранное">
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
              <tr><td>Состав</td><td>92% хлопок, 8% эластан</td></tr>
              <tr><td>Тип ткани</td><td>Футер (двунитка)</td></tr>
              <tr><td>Покрой</td><td>Облегающий</td></tr>
              <tr><td>Длина рукава</td><td>Длинный</td></tr>
              <tr><td>Сезон</td><td>Осень / Весна</td></tr>
              <tr><td>Цвет</td><td>Серый меланж</td></tr>
              <tr><td>Уход</td><td>Стирка при 30°</td></tr>
              <tr><td>Артикул</td><td>LS-007</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Размерная сетка</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Таблица размеров (Лонгслив)</caption>
            <thead><tr><th>Размер</th><th>Грудь (см)</th><th>Длина рукава (см)</th><th>Длина изделия (см)</th></tr></thead>
            <tbody>
              <tr><td>S (42-44)</td><td>84-88</td><td>60</td><td>64</td></tr>
              <tr><td>M (46-48)</td><td>88-92</td><td>61</td><td>66</td></tr>
              <tr><td>L (50-52)</td><td>92-96</td><td>62</td><td>68</td></tr>
              <tr><td>XL (54-56)</td><td>96-100</td><td>63</td><td>70</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы покупателей</h2>
        <div className="reviews-list">
          <article className="review">
            <h3 className="review__author">Артем</h3>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Теплый, приятный к телу. Рукава по длине отличные.</p>
            <p className="review__date">14 ноября 2026</p>
          </article>
          <article className="review">
            <h3 className="review__author">Никита</h3>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Немного тянется со временем, но в целом качество отличное.</p>
            <p className="review__date">10 октября 2026</p>
          </article>
        </div>
      </section>
    </main>
  );
}
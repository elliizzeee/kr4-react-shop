import { useParams, Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';
import RecentlyViewed from '../components/RecentlyViewed';

export default function Product() {
  const { slug } = useParams();
  const product = products.find(p => p.slug === `product-${slug}` || p.slug === slug);
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();

  if (!product) {
    return (
      <main id="main" className="main">
        <h1>Товар не найден</h1>
        <Link to="/catalog">← В каталог</Link>
      </main>
    );
  }

  const isFav = favorites.includes(product.id);
  const finalPrice = product.discountPercent
    ? Math.round(product.price * (1 - product.discountPercent / 100))
    : product.price;

  const fabricLabel = {
    cotton: 'Хлопок',
    linen: 'Лён',
    wool: 'Шерсть',
    denim: 'Деним',
    polyester: 'Полиэстер',
  }[product.fabric] || product.fabric;

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <section className="section">
        <div className="product-detail">
          <img
            src={product.image}
            alt={product.title}
            className="product-detail__image"
          />
          <div>
            <h1 className="product-detail__title">{product.title}</h1>
            <p>{product.description}</p>

            <p className="product-detail__price">
              {product.discount ? (
                <>
                  <span
                    style={{
                      textDecoration: 'line-through',
                      color: 'var(--color-muted)',
                      fontSize: 14,
                      marginRight: 8,
                    }}
                  >
                    {product.price} руб.
                  </span>
                  <span style={{ color: 'var(--color-danger)', fontWeight: 'bold', fontSize: 24 }}>
                    {finalPrice} руб.
                  </span>
                </>
              ) : (
                <>Цена: {finalPrice} руб.</>
              )}
            </p>

            {product.discount && (
              <p style={{ color: 'var(--color-danger)', fontSize: 14 }}>
                Скидка {product.discountPercent}%
              </p>
            )}

            <p style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Наличие: {product.inStock ? 'В наличии' : 'Нет в наличии'}
            </p>

            <div style={{ display: 'flex', gap: 12, marginTop: 16, flexWrap: 'wrap' }}>
              <button
                className="button button--primary"
                type="button"
                onClick={() =>
                  addToCart({
                    name: product.title,
                    price: finalPrice,
                    image: product.image,
                    link: `/${product.slug}`,
                    size: '',
                  })
                }
              >
                В корзину
              </button>
              <button
                className="button button--secondary"
                type="button"
                onClick={() => toggleFavorite(product.id)}
              >
                {isFav ? '❤️ В избранном' : '🤍 В избранное'}
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Характеристики</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Состав и параметры</caption>
            <thead>
              <tr>
                <th>Параметр</th>
                <th>Значение</th>
              </tr>
            </thead>
            <tbody>
              <tr><td>Ткань</td><td>{fabricLabel}</td></tr>
              <tr><td>Наличие</td><td>{product.inStock ? 'В наличии' : 'Нет в наличии'}</td></tr>
              <tr><td>Артикул</td><td>{product.id}</td></tr>
              <tr><td>Страна производства</td><td>Россия</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Отзывы</h2>
        <div className="reviews-list">
          <div className="review">
            <p className="review__author">Ольга</p>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Отличное качество, села идеально.</p>
            <p className="review__date">12 января 2026</p>
          </div>
          <div className="review">
            <p className="review__author">Иван</p>
            <p className="review__rating">★★★★☆</p>
            <p className="review__text">Хорошая вещь, доставили быстро.</p>
            <p className="review__date">5 февраля 2026</p>
          </div>
          <div className="review">
            <p className="review__author">Мария</p>
            <p className="review__rating">★★★★★</p>
            <p className="review__text">Беру уже второй раз, всё нравится.</p>
            <p className="review__date">20 февраля 2026</p>
          </div>
        </div>
      </section>

      <RecentlyViewed />
    </main>
  );
}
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
      <main className="main">
        <h1>Товар не найден</h1>
        <Link to="/catalog">← В каталог</Link>
      </main>
    );
  }

  const isFav = favorites.includes(product.id);
  const finalPrice = product.discountPercent
    ? Math.round(product.price * (1 - product.discountPercent / 100))
    : product.price;

  return (
    <main className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <Link className="breadcrumbs__link" to="/catalog">Каталог</Link>
        <span className="breadcrumbs__current">{product.title}</span>
      </nav>

      <div className="product-detail">
        <img src={product.image} alt={product.title} className="product-detail__image" />
        <div>
          <h1 className="product-detail__title">{product.title}</h1>
          <p>{product.description}</p>
          <p className="product-detail__price">{finalPrice} руб.</p>

          {product.discount && (
            <p style={{ color: 'var(--color-danger)' }}>
              Скидка {product.discountPercent}% — старая цена {product.price} руб.
            </p>
          )}

          <div style={{ display: 'flex', gap: 12, marginTop: 16 }}>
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
      <RecentlyViewed />
    </main>
  );
}
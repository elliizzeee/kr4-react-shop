import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';
import { useFavorites } from '../context/FavoritesContext';

export default function ProductCard({ product }) {
  const { addToCart } = useCart();
  const { favorites, toggleFavorite } = useFavorites();
  const isFav = favorites.includes(product.id);

  const finalPrice = product.discountPercent
    ? Math.round(product.price * (1 - product.discountPercent / 100))
    : product.price;

  return (
    <article className={`product-card ${product.discount ? 'product-card--discount' : ''}`}>
      {product.discount && (
        <span className="product-card__badge">-{product.discountPercent}%</span>
      )}
      <button
        className="fav-toggle"
        onClick={() => toggleFavorite(product.id)}
        aria-label="В избранное"
        type="button"
      >
        {isFav ? '❤️' : '🤍'}
      </button>

      <div className="product-card__image-wrapper">
        <img
          src={product.image}
          alt={product.title}
          className="product-card__image"
          loading="lazy"
        />
      </div>

      <div className="product-card__content">
        <h3 className="product-card__title">{product.title}</h3>
        <p className="product-card__description">{product.description}</p>
        <p className="product-card__price">{finalPrice} руб.</p>

        <div className="product-card__actions">
          <Link to={`/${product.slug}`} className="button button--primary product-card__button">
            Подробнее
          </Link>
          <button
            className="button button--secondary cart-add"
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
        </div>
      </div>
    </article>
  );
}
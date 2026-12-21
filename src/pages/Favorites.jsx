import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useFavorites } from '../context/FavoritesContext';
import ProductCard from '../components/ProductCard';

export default function Favorites() {
  const { favorites, removeFavorite } = useFavorites();
  const favProducts = products.filter(p => favorites.includes(p.id));

  if (!favProducts.length) {
    return (
      <main className="main">
        <h1>Избранное</h1>
        <p style={{ fontSize: 18, color: 'var(--color-muted)' }}>
          Пока пусто. <Link to="/catalog">Перейти в каталог</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="main">
      <h1>Избранное</h1>
      <div className="products-grid">
        {favProducts.map(p => (
          <div key={p.id} style={{ position: 'relative' }}>
            <ProductCard product={p} />
            <button
              onClick={() => removeFavorite(p.id)}
              type="button"
              style={{
                position: 'absolute',
                top: 8,
                right: 8,
                background: 'var(--color-danger)',
                color: '#fff',
                border: 'none',
                borderRadius: 4,
                padding: '4px 8px',
                cursor: 'pointer',
                fontSize: 12,
              }}
            >
              Убрать
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}
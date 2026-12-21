import { useEffect, useMemo, useState } from 'react';
import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import SkeletonGrid from '../components/SkeletonGrid';

export default function Catalog() {
  const [loading, setLoading] = useState(true);
  const [onlyInStock, setOnlyInStock] = useState(false);
  const [onlyDiscount, setOnlyDiscount] = useState(false);
  const [minPrice, setMinPrice] = useState('');
  const [maxPrice, setMaxPrice] = useState('');
  const [fabrics, setFabrics] = useState([]);
  const [sort, setSort] = useState('default');

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 600);
    return () => clearTimeout(t);
  }, []);

  const toggleFabric = (f) =>
    setFabrics(prev => (prev.includes(f) ? prev.filter(x => x !== f) : [...prev, f]));

  const filtered = useMemo(() => {
    let list = products.filter(p => {
      if (onlyInStock && !p.inStock) return false;
      if (onlyDiscount && !p.discount) return false;
      if (minPrice && p.price < Number(minPrice)) return false;
      if (maxPrice && p.price > Number(maxPrice)) return false;
      if (fabrics.length && !fabrics.includes(p.fabric)) return false;
      return true;
    });

    if (sort === 'asc') list = [...list].sort((a, b) => a.price - b.price);
    if (sort === 'desc') list = [...list].sort((a, b) => b.price - a.price);
    return list;
  }, [onlyInStock, onlyDiscount, minPrice, maxPrice, fabrics, sort]);

  return (
    <main className="main">
      <div className="catalog-layout">
        <aside className="catalog-filters">
          <details className="filters-details" open>
            <summary className="filters-details__summary">Фильтры</summary>
            <form className="filters-form" onSubmit={e => e.preventDefault()}>
              <fieldset>
                <legend>Наличие и скидки</legend>
                <label>
                  <input
                    type="checkbox"
                    checked={onlyInStock}
                    onChange={e => setOnlyInStock(e.target.checked)}
                  />{' '}
                  В наличии
                </label>
                <label>
                  <input
                    type="checkbox"
                    checked={onlyDiscount}
                    onChange={e => setOnlyDiscount(e.target.checked)}
                  />{' '}
                  Со скидкой
                </label>
              </fieldset>

              <fieldset>
                <legend>Цена</legend>
                <label>
                  От{' '}
                  <input
                    type="number"
                    value={minPrice}
                    onChange={e => setMinPrice(e.target.value)}
                  />
                </label>
                <label>
                  До{' '}
                  <input
                    type="number"
                    value={maxPrice}
                    onChange={e => setMaxPrice(e.target.value)}
                  />
                </label>
              </fieldset>

              <fieldset>
                <legend>Ткань</legend>
                {['cotton', 'denim', 'wool', 'linen', 'polyester'].map(f => (
                  <label key={f}>
                    <input
                      type="checkbox"
                      checked={fabrics.includes(f)}
                      onChange={() => toggleFabric(f)}
                    />{' '}
                    {f}
                  </label>
                ))}
              </fieldset>
            </form>
          </details>
        </aside>

        <section className="catalog-products">
          <div className="catalog-controls">
            <select value={sort} onChange={e => setSort(e.target.value)}>
              <option value="default">По умолчанию</option>
              <option value="asc">Цена ↑</option>
              <option value="desc">Цена ↓</option>
            </select>
          </div>

          {loading ? (
            <SkeletonGrid />
          ) : (
            <div className="products-grid">
              {filtered.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          )}
        </section>
      </div>
    </main>
  );
}
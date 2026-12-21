import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { products } from '../data/products';

const KEY = 'viewed';

export default function RecentlyViewed() {
  const location = useLocation();
  const [viewed, setViewed] = useState([]);

  // При заходе на страницу товара — записываем
  useEffect(() => {
    const match = location.pathname.match(/^\/product-(.+)$/);
    if (!match) return;
    const slug = `product-${match[1]}`;
    const p = products.find(x => x.slug === slug);
    if (!p) return;

    const prev = JSON.parse(localStorage.getItem(KEY) || '[]');
    const next = [p.id, ...prev.filter(id => id !== p.id)].slice(0, 8);
    localStorage.setItem(KEY, JSON.stringify(next));
    setViewed(next);
  }, [location.pathname]);

  useEffect(() => {
    setViewed(JSON.parse(localStorage.getItem(KEY) || '[]'));
  }, []);

  const items = products.filter(
    p => viewed.includes(p.id) && location.pathname !== `/${p.slug}`
  ).slice(0, 4);

  if (!items.length) return null;

  return (
    <section className="section" id="recently-viewed">
      <h2>Вы недавно смотрели</h2>
      <div className="products-grid">
        {items.map(p => (
          <article key={p.id} className="product-card">
            <div className="product-card__image-wrapper">
              <img src={p.image} alt={p.title} className="product-card__image" />
            </div>
            <div className="product-card__content">
              <h3 className="product-card__title">{p.title}</h3>
              <p className="product-card__price">{p.price} руб.</p>
              <Link className="button button--primary" to={`/${p.slug}`}>
                Подробнее
              </Link>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { pages } from '../data/pages';
import { products } from '../data/products';

export default function SearchBar() {
  const [q, setQ] = useState('');
  const query = q.trim().toLowerCase();

  const foundPages = query
    ? pages.filter(
        p =>
          p.title.toLowerCase().includes(query) ||
          p.desc.toLowerCase().includes(query)
      )
    : [];
  const foundProducts = query
    ? products.filter(p => p.title.toLowerCase().includes(query))
    : [];

  const open = query.length > 0;

  return (
    <div className="site-search" id="site-search">
      <input
        className="site-search__input"
        type="search"
        placeholder="Поиск по сайту..."
        value={q}
        onChange={e => setQ(e.target.value)}
      />
      {open && (
        <div className="site-search__results is-open">
          {foundProducts.length > 0 && (
            <>
              <div className="site-search__group-title">Товары</div>
              {foundProducts.map(p => (
                <Link key={p.id} className="site-search__item" to={`/${p.slug}`}>
                  {p.title}
                  <small>{p.price} руб.</small>
                </Link>
              ))}
            </>
          )}
          {foundPages.length > 0 && (
            <>
              <div className="site-search__group-title">Страницы</div>
              {foundPages.map(p => (
                <Link key={p.url} className="site-search__item" to={p.url}>
                  {p.title}
                  <small>{p.desc}</small>
                </Link>
              ))}
            </>
          )}
          {foundPages.length === 0 && foundProducts.length === 0 && (
            <div className="site-search__empty">Ничего не найдено</div>
          )}
        </div>
      )}
    </div>
  );
}
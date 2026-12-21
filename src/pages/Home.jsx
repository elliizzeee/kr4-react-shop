import { products } from '../data/products';
import ProductCard from '../components/ProductCard';
import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <main className="main">
      <section className="hero">
        <h1>DRESS — базовая одежда на каждый день</h1>
        <p>Качественные ткани, продуманный крой, честные цены.</p>
        <Link className="button button--primary" to="/catalog">
          Перейти в каталог
        </Link>
      </section>

      <section className="section">
        <h2>Популярные товары</h2>
        <div className="products-grid">
          {products.slice(0, 6).map(p => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      </section>

      <section className="section">
        <h2>Почему мы?</h2>
        <ul className="advantages-list">
          <li><strong>Качество:</strong> только натуральные и износостойкие материалы.</li>
          <li><strong>Стиль:</strong> актуальные фасоны на каждый день.</li>
          <li><strong>Забота:</strong> помогаем с выбором размера и всегда на связи.</li>
          <li><strong>Честность:</strong> указываем реальный состав и страну производства.</li>
        </ul>
      </section>
    </main>
  );
}
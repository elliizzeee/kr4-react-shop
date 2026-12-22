import { Link } from 'react-router-dom';

export default function About() {
  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">О нас</span>
      </nav>

      <section className="section">
        <h1>О нашем магазине</h1>
        <p>
          Добро пожаловать в <strong>DRESS</strong> — магазин качественной и стильной одежды.
          Мы создаём базовые вещи, которые легко сочетаются между собой и служат не один сезон.
        </p>
        <p>
          Бренд основан в 2019 году и с тех пор вырос из небольшой мастерской в полноценный
          интернет-магазин с доставкой по всей России. Наша команда сама тестирует каждую
          модель, прежде чем она попадёт в каталог.
        </p>
      </section>

      <section className="section">
        <h2>Наша миссия</h2>
        <p>
          Мы верим, что одежда должна быть не только красивой, но и удобной. Наша цель — помочь
          вам найти базовые вещи, которые прослужат долгие годы. Мы тщательно отбираем ткани
          и следим за качеством пошива.
        </p>
        <p>
          Мы против «одноразовой» моды: наши коллекции небольшие, но продуманные. Каждая вещь
          проектируется так, чтобы её можно было носить в офис, на прогулку и в поездку.
        </p>
      </section>

      <section className="section">
        <h2>Почему мы?</h2>
        <ul className="advantages-list">
          <li><strong>Качество:</strong> только натуральные и износостойкие материалы.</li>
          <li><strong>Стиль:</strong> актуальные фасоны на каждый день.</li>
          <li><strong>Забота:</strong> помогаем с выбором размера и всегда на связи.</li>
          <li><strong>Честность:</strong> указываем реальный состав и страну производства.</li>
        </ul>

        <div
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 16,
            marginTop: 24,
          }}
        >
          <div className="stat-card" style={{ padding: 20, background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>2019</div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Год основания</div>
          </div>
          <div className="stat-card" style={{ padding: 20, background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>12 000+</div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Заказов доставлено</div>
          </div>
          <div className="stat-card" style={{ padding: 20, background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>4,8 / 5</div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Средняя оценка</div>
          </div>
          <div className="stat-card" style={{ padding: 20, background: 'var(--color-surface)', borderRadius: 'var(--radius-lg)', textAlign: 'center' }}>
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>24 / 7</div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Поддержка клиентов</div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>Наша история</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Ключевые этапы развития DRESS</caption>
            <thead>
              <tr><th>Год</th><th>Событие</th></tr>
            </thead>
            <tbody>
              <tr><td>2019</td><td>Открытие первой мастерской в Москве, первые 20 моделей базовой коллекции.</td></tr>
              <tr><td>2021</td><td>Запуск интернет-магазина и доставки по всей России.</td></tr>
              <tr><td>2023</td><td>Расширение каталога: верхняя одежда, трикотаж, аксессуары.</td></tr>
              <tr><td>2025</td><td>Более 10 000 довольных клиентов и собственная служба поддержки.</td></tr>
              <tr><td>2026</td><td>Обновление сайта: личный кабинет, избранное, история просмотров и сравнение товаров.</td></tr>
            </tbody>
          </table>
        </div>
      </section>

      <section className="section">
        <h2>Как мы работаем</h2>
        <ol style={{ lineHeight: 2, paddingLeft: 20 }}>
          <li><strong>Отбираем ткани.</strong> Работаем только с проверенными поставщиками натуральных и износостойких материалов.</li>
          <li><strong>Шьём небольшими партиями.</strong> Это позволяет контролировать качество каждой единицы.</li>
          <li><strong>Тестируем на себе.</strong> Сотрудники носят новинки до запуска продаж и дают обратную связь.</li>
          <li><strong>Доставляем бережно.</strong> Курьер, Почта России или самовывоз — выбираете вы.</li>
        </ol>
      </section>

      <section className="section">
        <h2>Наша команда</h2>
        <div className="products-grid">
          <article className="product-card">
            <div className="product-card__content">
              <h3 className="product-card__title">Анна Смирнова</h3>
              <p className="product-card__description">Основатель и дизайнер. Отвечает за коллекции и подбор тканей.</p>
            </div>
          </article>
          <article className="product-card">
            <div className="product-card__content">
              <h3 className="product-card__title">Дмитрий Кузнецов</h3>
              <p className="product-card__description">Руководитель производства. Следит за качеством пошива и сроками.</p>
            </div>
          </article>
          <article className="product-card">
            <div className="product-card__content">
              <h3 className="product-card__title">Мария Орлова</h3>
              <p className="product-card__description">Служба заботы. Помогает с размерами, заказами и возвратами.</p>
            </div>
          </article>
        </div>
      </section>

      <section className="section">
        <h2>Гарантии и сервис</h2>
        <ul className="advantages-list">
          <li><strong>Обмен в течение 14 дней</strong> при сохранении бирок и упаковки.</li>
          <li><strong>Честный состав</strong> — указываем реальный процент волокон на каждой карточке.</li>
          <li><strong>Помощь с размером</strong> — консультируем по таблице размеров и параметрам.</li>
          <li><strong>Поддержка 24/7</strong> — чат на сайте и Telegram @dress_shop.</li>
        </ul>
      </section>

      <section className="section">
        <h2>Часто задаваемые вопросы</h2>
        <div className="faq-list">
          <details className="faq-item">
            <summary className="faq-item__question">Где вы находитесь?</summary>
            <p className="faq-item__answer">Наш шоурум и пункт самовывоза: г. Москва, ул. Модная, д. 1. Работаем ежедневно с 10:00 до 21:00. Карта — ниже на этой странице.</p>
          </details>
          <details className="faq-item">
            <summary className="faq-item__question">Можно ли примерить перед покупкой?</summary>
            <p className="faq-item__answer">Да, при самовывозе вы можете примерить вещь на месте и обменять на другой размер, если что-то не подойдёт.</p>
          </details>
          <details className="faq-item">
            <summary className="faq-item__question">Как быстро вы доставляете?</summary>
            <p className="faq-item__answer">По Москве — 1–2 дня курьером, по России — 3–7 дней Почтой России. Самовывоз доступен в день оформления заказа.</p>
          </details>
        </div>
      </section>

      <section className="section">
        <h2>Присоединяйтесь к нам</h2>
        <p>
          Изучите наш{' '}
          <Link to="/catalog" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
            каталог
          </Link>{' '}
          и найдите свою идеальную вещь!
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
          <Link className="button button--primary" to="/catalog" style={{ padding: '12px 24px', fontSize: 16, fontWeight: 'bold' }}>
            Перейти в каталог
          </Link>
          <Link className="button button--secondary" to="/contacts" style={{ padding: '12px 24px', fontSize: 16, fontWeight: 'bold' }}>
            Написать нам
          </Link>
        </div>
      </section>
    </main>
  );
}
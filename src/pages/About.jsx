export default function About() {
  return (
    <main className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <a className="breadcrumbs__link" href="/">Главная</a>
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
          интернет-магазин с доставкой по всей России.
        </p>
      </section>

      <section className="section">
        <h2>Наша миссия</h2>
        <p>
          Мы верим, что одежда должна быть не только красивой, но и удобной. Наша цель — помочь
          вам найти базовые вещи, которые прослужат долгие годы.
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
    </main>
  );
}
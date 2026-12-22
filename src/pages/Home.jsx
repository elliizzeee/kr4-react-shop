import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import RecentlyViewed from '../components/RecentlyViewed';

export default function Home() {
  const { addToCart } = useCart();

  // Подписка
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  useEffect(() => {
    if (localStorage.getItem('dress_subscribed') === '1') {
      setSubscribed(true);
    }
  }, []);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email.includes('@') || !email.includes('.')) {
      alert('Введите корректный e-mail');
      return;
    }
    localStorage.setItem('dress_subscribed', '1');
    localStorage.setItem('dress_promo', 'DRESS10');
    setSubscribed(true);
    setEmail('');
  };

  // Модалка "Остались вопросы?"
  const [questionOpen, setQuestionOpen] = useState(false);
  const [questionSuccess, setQuestionSuccess] = useState(false);

  const handleQuestionSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    if (!form.checkValidity()) {
      form.reportValidity();
      return;
    }
    form.reset();
    setQuestionOpen(false);
    setQuestionSuccess(true);
    setTimeout(() => setQuestionSuccess(false), 5000);
  };

  // Популярные — ровно 3: Топ, Юбка, Джинсы
  const popularSlugs = ['product-top', 'product-skirt', 'product-jeans'];
  const popular = popularSlugs
    .map(slug => products.find(p => p.slug === slug))
    .filter(Boolean);

  return (
    <main id="main" className="main">
      {/* 1. HERO */}
      <section className="hero">
        <h1>Добро пожаловать в DRESS</h1>
        <p>
          Мы создаем стильную и удобную одежду для вашей повседневной жизни.
          Откройте для себя новые образы и найдите свою идеальную вещь.
        </p>
        <a
          className="button button--primary"
          href="#popular"
          style={{
            marginTop: 16,
            display: 'inline-block',
            padding: '12px 24px',
            fontSize: 16,
            fontWeight: 'bold',
          }}
        >
          Перейти к товарам
        </a>
      </section>

      {/* 2. ПОДПИСКА НА НОВОСТИ + ПРОМОКОД */}
      <section className="section subscribe-section" id="subscribe">
        <div className="promo-banner">
          <div className="promo-banner__text">
            <h2>Подпишитесь на рассылку — получите промокод на первый заказ</h2>
            <p>
              Скидка <strong>10%</strong> на первую покупку. Промокод придёт сразу после
              подписки.
            </p>
          </div>
          <form className="subscribe-form" id="subscribe-form" onSubmit={handleSubscribe} noValidate>
            <input
              className="subscribe-form__input"
              type="email"
              id="subscribe-email"
              placeholder="Ваш e-mail"
              aria-label="E-mail для подписки"
              value={email}
              onChange={e => setEmail(e.target.value)}
              required
            />
            <button className="button button--primary" type="submit">
              Получить промокод
            </button>
          </form>
          {subscribed && (
            <p className="subscribe-form__success" id="subscribe-success">
              Спасибо! Ваш промокод: <strong id="promo-code-value">DRESS10</strong>.
              Примените его в корзине.
            </p>
          )}
        </div>
      </section>

      {/* 3. DRESS В ЦИФРАХ */}
      <section className="section stats-section" id="stats" style={{ textAlign: 'center' }}>
        <h2>DRESS в цифрах</h2>
        <div
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))',
            gap: 24,
            marginTop: 32,
          }}
        >
          <div
            className="stat-card"
            style={{
              padding: 24,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <div
              className="stat-num"
              data-target="10000"
              data-suffix="+"
              style={{ fontSize: 42, fontWeight: 900, color: 'var(--color-primary-dark)' }}
            >
              10K+
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 8 }}>Довольных клиентов</div>
          </div>
          <div
            className="stat-card"
            style={{
              padding: 24,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <div
              className="stat-num"
              data-target="5"
              data-suffix=" лет"
              style={{ fontSize: 42, fontWeight: 900, color: 'var(--color-primary-dark)' }}
            >
              5 лет
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 8 }}>На рынке одежды</div>
          </div>
          <div
            className="stat-card"
            style={{
              padding: 24,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <div
              className="stat-num"
              data-target="100"
              data-suffix="%"
              style={{ fontSize: 42, fontWeight: 900, color: 'var(--color-primary-dark)' }}
            >
              100%
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 8 }}>Натуральные ткани</div>
          </div>
          <div
            className="stat-card"
            style={{
              padding: 24,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
            }}
          >
            <div
              className="stat-num"
              data-target="24"
              data-suffix="/7"
              style={{ fontSize: 42, fontWeight: 900, color: 'var(--color-primary-dark)' }}
            >
              24/7
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 8 }}>Поддержка клиентов</div>
          </div>
        </div>
      </section>

      {/* 4. ПРЕИМУЩЕСТВА DRESS */}
      <section className="section" id="advantages">
        <h2>Преимущества DRESS</h2>
        <ul className="advantages-list">
          <li>только качественные и безопасные ткани;</li>
          <li>актуальные фасоны и стильный дизайн;</li>
          <li>быстрая доставка по всей стране;</li>
          <li>заботливая поддержка клиентов.</li>
        </ul>
      </section>

      {/* 5. ПОПУЛЯРНЫЕ ТОВАРЫ — 3 КАРТОЧКИ */}
      <section className="section" id="popular">
        <h2>Популярные товары</h2>
        <div className="products-grid">
          {popular.map((p, idx) => {
            const finalPrice = p.discountPercent
              ? Math.round(p.price * (1 - p.discountPercent / 100))
              : p.price;

            return (
              <article
                key={p.id}
                className={`product-card ${idx === 0 ? 'product-card--featured' : ''} ${
                  p.discount ? 'product-card--discount' : ''
                }`}
              >
                {idx === 0 && <span className="product-card__badge">Хит</span>}
                {p.discount && idx !== 0 && (
                  <span className="product-card__badge">-{p.discountPercent}%</span>
                )}

                <div className="product-card__image-wrapper">
                  <img
                    src={p.image}
                    alt={p.title}
                    width="256"
                    height="256"
                    loading="lazy"
                    className="product-card__image"
                  />
                </div>

                <div className="product-card__content">
                  <h3 className="product-card__title">{p.title}</h3>
                  <p className="product-card__description">{p.description}</p>

                  <p className="product-card__price">
                    {p.discount ? (
                      <>
                        <span
                          style={{
                            textDecoration: 'line-through',
                            color: 'var(--color-muted)',
                            fontSize: 14,
                          }}
                        >
                          {p.price} руб.
                        </span>{' '}
                        <span
                          style={{
                            color: 'var(--color-danger)',
                            fontWeight: 'bold',
                            fontSize: 18,
                          }}
                        >
                          {finalPrice} руб.
                        </span>
                      </>
                    ) : (
                      <>Цена: {finalPrice} руб.</>
                    )}
                  </p>

                  {p.discount && (
                    <p
                      className="product-card__discount"
                      style={{
                        color: 'var(--color-danger)',
                        fontSize: 13,
                        marginTop: -8,
                        marginBottom: 8,
                      }}
                    >
                      Скидка {p.discountPercent}%
                    </p>
                  )}

                  <div className="product-card__actions">
                    <Link
                      className="button button--primary product-card__button"
                      to={`/${p.slug}`}
                    >
                      Подробнее
                    </Link>
                    <button
                      className="button button--secondary cart-add"
                      type="button"
                      onClick={() =>
                        addToCart({
                          name: p.title,
                          price: finalPrice,
                          image: p.image,
                          link: `/${p.slug}`,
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
          })}
        </div>
      </section>

      {/* 6. ВЫ НЕДАВНО СМОТРЕЛИ */}
      <RecentlyViewed />

      {/* 7. ИНФОРМАЦИЯ ДЛЯ ВАС */}
      <aside className="aside-info">
        <h2>Информация для вас</h2>
        <p>
          Не забудьте заглянуть в наш каталог, чтобы увидеть больше стильных новинок.
          Мы регулярно обновляем коллекции и следим за трендами!
        </p>
      </aside>

      {/* 8. FAQ */}
      <section className="section">
        <h2>Часто задаваемые вопросы</h2>
        <div className="faq-list">
          <details className="faq-item">
            <summary className="faq-item__question">Как правильно выбрать размер?</summary>
            <p className="faq-item__answer">
              Обратите внимание на таблицу размеров на странице товара. Измерьте свои параметры
              (грудь, талия, бедра) и сравните с данными в таблице. Если вы между размерами,
              рекомендуем брать больший.
            </p>
          </details>
          <details className="faq-item">
            <summary className="faq-item__question">Из какого материала сделана одежда?</summary>
            <p className="faq-item__answer">
              Состав указан в таблице характеристик. Мы используем только качественные и
              безопасные ткани, которые не вызывают раздражения и долго носятся.
            </p>
          </details>
          <details className="faq-item">
            <summary className="faq-item__question">
              Можно ли обменять товар, если он не подошел?
            </summary>
            <p className="faq-item__answer">
              Да, вы можете обменять товар на другой размер в течение 14 дней с момента
              получения, при условии, что сохранены бирки и оригинальная упаковка.
            </p>
          </details>
        </div>
      </section>

      {/* 9. ОСТАЛИСЬ ВОПРОСЫ? */}
      <section className="section" id="questions">
        <h2>Остались вопросы?</h2>
        <p>Не нашли ответ? Напишите нам — мы свяжемся с вами и поможем.</p>
        <button
          className="button button--primary"
          id="open-question-modal"
          type="button"
          style={{
            marginTop: 16,
            padding: '12px 24px',
            fontSize: 16,
            fontWeight: 'bold',
          }}
          onClick={() => setQuestionOpen(true)}
        >
          Написать нам
        </button>
      </section>

      {/* МОДАЛКА ВОПРОСА */}
      {questionOpen && (
        <dialog
          className="order-dialog"
          open
          aria-labelledby="question-dialog-title"
          onClick={e => {
            if (e.target === e.currentTarget) setQuestionOpen(false);
          }}
        >
          <h2 className="order-dialog__title" id="question-dialog-title">
            Задать вопрос
          </h2>
          <form className="order-form" onSubmit={handleQuestionSubmit} noValidate>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="question-name">
                Имя
              </label>
              <input
                className="order-form__input"
                id="question-name"
                name="name"
                type="text"
                placeholder="Введите ваше имя"
                minLength="2"
                required
              />
            </div>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="question-email">
                E-mail
              </label>
              <input
                className="order-form__input"
                id="question-email"
                name="email"
                type="email"
                placeholder="example@mail.ru"
                required
              />
            </div>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="question-phone">
                Телефон
              </label>
              <input
                className="order-form__input"
                id="question-phone"
                name="phone"
                type="tel"
                placeholder="+7 (900) 000-00-00"
                required
              />
            </div>
            <div className="order-form__field">
              <label className="order-form__label" htmlFor="question-text">
                Ваш вопрос
              </label>
              <textarea
                className="order-form__textarea"
                id="question-text"
                name="question"
                rows="4"
                placeholder="Напишите ваш вопрос"
                required
              />
            </div>
            <div className="order-form__field order-form__field--checkbox">
              <label className="order-form__label order-form__label--checkbox">
                <input
                  className="order-form__checkbox"
                  name="agreement"
                  type="checkbox"
                  required
                />
                Я согласен на обработку данных
              </label>
            </div>
            <div className="order-form__actions">
              <button
                className="button button--secondary"
                type="button"
                onClick={() => setQuestionOpen(false)}
              >
                Закрыть
              </button>
              <button className="button button--primary" type="submit">
                Отправить вопрос
              </button>
            </div>
          </form>
        </dialog>
      )}

      {questionSuccess && (
        <p className="success-message">
          Ваш вопрос успешно отправлен! Мы свяжемся с вами.
        </p>
      )}
    </main>
  );
}
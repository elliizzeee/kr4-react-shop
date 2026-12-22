import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useFavorites } from '../context/FavoritesContext';
import { products } from '../data/products';

export default function Profile() {
  const { favorites } = useFavorites();
  const [user, setUser] = useState(null);
  const [tab, setTab] = useState('login');

  const [loginEmail, setLoginEmail] = useState('');
  const [loginPassword, setLoginPassword] = useState('');

  const [regName, setRegName] = useState('');
  const [regEmail, setRegEmail] = useState('');
  const [regPassword, setRegPassword] = useState('');

  const [orders, setOrders] = useState([]);

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dress_user') || 'null');
      if (saved) setUser(saved);
    } catch {}
    try {
      const savedOrders = JSON.parse(localStorage.getItem('dress_orders') || '[]');
      setOrders(savedOrders);
    } catch {}

    fetch('http://localhost:8080/api/orders')
      .then(res => (res.ok ? res.json() : Promise.reject()))
      .then(data => {
        if (Array.isArray(data) && data.length > 0) {
          const normalized = data.map(o => ({
            date: o.created_at ? new Date(o.created_at).toLocaleString('ru-RU') : '',
            items: o.items || [],
            total: o.total || 0,
            status: o.status || 'Оформлен',
          }));
          setOrders(normalized);
        }
      })
      .catch(() => {});
  }, []);

  const handleLogin = (e) => {
    e.preventDefault();
    if (!loginEmail.includes('@') || !loginEmail.includes('.')) {
      alert('Введите корректный e-mail');
      return;
    }
    if (loginPassword.length < 4) {
      alert('Пароль должен быть не короче 4 символов');
      return;
    }
    const u = {
      name: localStorage.getItem('dress_user_name') || loginEmail.split('@')[0],
      email: loginEmail,
    };
    localStorage.setItem('dress_user', JSON.stringify(u));
    setUser(u);
  };

  const handleRegister = (e) => {
    e.preventDefault();
    if (regName.trim().length < 2) {
      alert('Введите имя (минимум 2 символа)');
      return;
    }
    if (!regEmail.includes('@') || !regEmail.includes('.')) {
      alert('Введите корректный e-mail');
      return;
    }
    if (regPassword.length < 4) {
      alert('Пароль должен быть не короче 4 символов');
      return;
    }
    const u = { name: regName, email: regEmail };
    localStorage.setItem('dress_user', JSON.stringify(u));
    localStorage.setItem('dress_user_name', regName);
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem('dress_user');
    setUser(null);
    setLoginEmail('');
    setLoginPassword('');
  };

  if (!user) {
    return (
      <main id="main" className="main">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link className="breadcrumbs__link" to="/">Главная</Link>
          <span className="breadcrumbs__current">Личный кабинет</span>
        </nav>

        <section className="section" style={{ maxWidth: 440 }}>
          <h1>Личный кабинет</h1>
          <p style={{ color: 'var(--color-muted)', marginBottom: 24 }}>
            Войдите или зарегистрируйтесь, чтобы видеть свои заказы, избранное и настройки.
          </p>

          <div className="login-dialog__tabs">
            <button
              className={`login-dialog__tab ${tab === 'login' ? 'is-active' : ''}`}
              type="button"
              onClick={() => setTab('login')}
            >
              Вход
            </button>
            <button
              className={`login-dialog__tab ${tab === 'register' ? 'is-active' : ''}`}
              type="button"
              onClick={() => setTab('register')}
            >
              Регистрация
            </button>
          </div>

          {tab === 'login' && (
            <form onSubmit={handleLogin} noValidate>
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="login-email">E-mail</label>
                <input
                  className="order-form__input"
                  id="login-email"
                  name="email"
                  type="email"
                  placeholder="example@mail.ru"
                  value={loginEmail}
                  onChange={e => setLoginEmail(e.target.value)}
                  required
                />
              </div>
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="login-password">Пароль</label>
                <input
                  className="order-form__input"
                  id="login-password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={loginPassword}
                  onChange={e => setLoginPassword(e.target.value)}
                  required
                  minLength="4"
                />
              </div>
              <div className="order-form__actions">
                <button className="button button--primary" type="submit">Войти</button>
              </div>
            </form>
          )}

          {tab === 'register' && (
            <form onSubmit={handleRegister} noValidate>
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="register-name">Имя</label>
                <input
                  className="order-form__input"
                  id="register-name"
                  name="name"
                  type="text"
                  placeholder="Введите ваше имя"
                  value={regName}
                  onChange={e => setRegName(e.target.value)}
                  required
                  minLength="2"
                />
              </div>
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="register-email">E-mail</label>
                <input
                  className="order-form__input"
                  id="register-email"
                  name="email"
                  type="email"
                  placeholder="example@mail.ru"
                  value={regEmail}
                  onChange={e => setRegEmail(e.target.value)}
                  required
                />
              </div>
              <div className="order-form__field">
                <label className="order-form__label" htmlFor="register-password">Пароль</label>
                <input
                  className="order-form__input"
                  id="register-password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={regPassword}
                  onChange={e => setRegPassword(e.target.value)}
                  required
                  minLength="4"
                />
              </div>
              <div className="order-form__actions">
                <button className="button button--primary" type="submit">Зарегистрироваться</button>
              </div>
            </form>
          )}

          <p className="login-dialog__hint">Данные хранятся локально в браузере (демо).</p>
        </section>
      </main>
    );
  }

  const favProducts = products.filter(p => favorites.includes(p.id));

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">Личный кабинет</span>
      </nav>

      <section className="section">
        <div
          style={{
            display: 'flex',
            justifyContent: 'space-between',
            alignItems: 'center',
            flexWrap: 'wrap',
            gap: 16,
          }}
        >
          <div>
            <h1 style={{ marginBottom: 4 }}>Привет, {user.name}!</h1>
            <p style={{ color: 'var(--color-muted)', margin: 0 }}>{user.email}</p>
          </div>
          <button className="button button--secondary" onClick={logout} type="button">
            Выйти
          </button>
        </div>
      </section>

      <section className="section">
        <div
          className="stats-grid"
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(180px, 1fr))',
            gap: 16,
          }}
        >
          <div
            className="stat-card"
            style={{
              padding: 20,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>
              {orders.length}
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Заказов</div>
          </div>
          <div
            className="stat-card"
            style={{
              padding: 20,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>
              {favorites.length}
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>В избранном</div>
          </div>
          <div
            className="stat-card"
            style={{
              padding: 20,
              background: 'var(--color-surface)',
              borderRadius: 'var(--radius-lg)',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 32, fontWeight: 900, color: 'var(--color-primary-dark)' }}>
              10%
            </div>
            <div style={{ fontWeight: 'bold', marginTop: 6 }}>Скидка по промокоду</div>
          </div>
        </div>
      </section>

      <section className="section">
        <h2>История заказов</h2>
        {orders.length === 0 ? (
          <p style={{ color: 'var(--color-muted)' }}>
            Заказов пока нет. <Link to="/catalog">Перейти в каталог</Link>
          </p>
        ) : (
          <div className="table-wrapper">
            <table className="specs-table">
              <caption>Ваши заказы</caption>
              <thead>
                <tr>
                  <th>Дата</th>
                  <th>Товары</th>
                  <th>Сумма</th>
                  <th>Статус</th>
                </tr>
              </thead>
              <tbody>
                {orders.map((o, i) => (
                  <tr key={i}>
                    <td>{o.date}</td>
                    <td>{o.items?.map(it => it.name).join(', ') || '—'}</td>
                    <td>{o.total} руб.</td>
                    <td>{o.status || 'Оформлен'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      <section className="section">
        <h2>Избранное</h2>
        {favProducts.length === 0 ? (
          <p style={{ color: 'var(--color-muted)' }}>
            Пока пусто. <Link to="/catalog">Перейти в каталог</Link>
          </p>
        ) : (
          <div className="products-grid">
            {favProducts.map(p => (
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
        )}
      </section>

      <section className="section">
        <h2>Настройки</h2>
        <p style={{ color: 'var(--color-muted)' }}>
          Данные профиля хранятся локально в браузере (демо). Чтобы сменить имя или e-mail —
          выйдите и зарегистрируйтесь заново.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
          <Link className="button button--primary" to="/catalog">
            Перейти в каталог
          </Link>
          <Link className="button button--secondary" to="/cart">
            Перейти в корзину
          </Link>
        </div>
      </section>
    </main>
  );
}
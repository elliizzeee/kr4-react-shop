import { useState, useEffect } from 'react';

export default function Profile() {
  const [user, setUser] = useState(null);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');

  useEffect(() => {
    try {
      const saved = JSON.parse(localStorage.getItem('dress_user') || 'null');
      if (saved) setUser(saved);
    } catch {}
  }, []);

  const login = (e) => {
    e.preventDefault();
    if (!email.includes('@')) return alert('Введите корректный e-mail');
    const u = { name: name || email.split('@')[0], email };
    localStorage.setItem('dress_user', JSON.stringify(u));
    setUser(u);
  };

  const logout = () => {
    localStorage.removeItem('dress_user');
    setUser(null);
  };

  if (user) {
    return (
      <main className="main">
        <h1>Личный кабинет</h1>
        <p>Вы вошли как <strong>{user.name}</strong> ({user.email})</p>
        <button className="button button--secondary" onClick={logout} type="button">
          Выйти
        </button>
      </main>
    );
  }

  return (
    <main className="main">
      <h1>Вход в личный кабинет</h1>
      <form onSubmit={login} style={{ maxWidth: 400 }}>
        <div className="order-form__field">
          <label className="order-form__label">Имя</label>
          <input
            className="order-form__input"
            value={name}
            onChange={e => setName(e.target.value)}
            placeholder="Ваше имя"
          />
        </div>
        <div className="order-form__field">
          <label className="order-form__label">E-mail</label>
          <input
            className="order-form__input"
            value={email}
            onChange={e => setEmail(e.target.value)}
            placeholder="example@mail.ru"
          />
        </div>
        <button className="button button--primary" type="submit">
          Войти
        </button>
      </form>
    </main>
  );
}
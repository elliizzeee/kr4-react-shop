import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer
      style={{
        background: '#222',
        color: '#eee',
        padding: '40px 20px',
        borderTop: '4px solid var(--color-primary)',
        marginTop: 40,
      }}
    >
      <div
        style={{
          maxWidth: 1100,
          margin: '0 auto',
          display: 'flex',
          flexWrap: 'wrap',
          gap: 40,
          justifyContent: 'space-between',
        }}
      >
        <div style={{ flex: 1, minWidth: 250 }}>
          <Link
            to="/"
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 10,
              textDecoration: 'none',
              marginBottom: 15,
            }}
          >
            <span style={{ fontSize: 28 }} aria-hidden="true">
              👗
            </span>
            <span
              style={{
                fontWeight: 700,
                color: '#fff',
                fontSize: 22,
                letterSpacing: 1,
              }}
            >
              DRESS
            </span>
          </Link>
          <p style={{ color: '#aaa', fontSize: 14, lineHeight: 1.6 }}>
            Уютный магазин стильной и качественной одежды. Мы помогаем вам выглядеть идеально каждый день.
          </p>
          <div style={{ color: '#777', fontSize: 12 }}>
            © 2026 DRESS. Все права защищены.
          </div>
        </div>

        <div style={{ flex: 1, minWidth: 150 }}>
          <h4 style={{ color: 'var(--color-primary)', marginBottom: 15, fontSize: 18 }}>
            Навигация
          </h4>
          <ul style={{ listStyle: 'none', padding: 0, margin: 0, lineHeight: 2 }}>
            <li>
              <Link to="/" style={{ color: '#ccc', textDecoration: 'none' }}>
                Главная
              </Link>
            </li>
            <li>
              <Link to="/catalog" style={{ color: '#ccc', textDecoration: 'none' }}>
                Каталог
              </Link>
            </li>
            <li>
              <Link to="/about" style={{ color: '#ccc', textDecoration: 'none' }}>
                О нас
              </Link>
            </li>
            <li>
              <Link to="/contacts" style={{ color: '#ccc', textDecoration: 'none' }}>
                Контакты
              </Link>
            </li>
          </ul>
        </div>

        <div style={{ flex: 1, minWidth: 250 }}>
          <h4 style={{ color: 'var(--color-primary)', marginBottom: 15, fontSize: 18 }}>
            Контакты
          </h4>
          <ul
            style={{
              listStyle: 'none',
              padding: 0,
              margin: 0,
              color: '#aaa',
              fontSize: 14,
              lineHeight: 2,
            }}
          >
            <li>📍 <strong>Адрес:</strong> г. Москва, ул. Модная, д. 1</li>
            <li>🕒 <strong>Режим работы:</strong> Ежедневно с 10:00 до 21:00</li>
            <li>
              📞 <strong>Телефон:</strong>{' '}
              <a href="tel:+79000000000" style={{ color: '#ccc', textDecoration: 'none' }}>
                +7 (900) 000-00-00
              </a>
            </li>
            <li>
              ✉️ <strong>E-mail:</strong>{' '}
              <a href="mailto:info@dress-shop.ru" style={{ color: '#ccc', textDecoration: 'none' }}>
                info@dress-shop.ru
              </a>
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
import { Link } from 'react-router-dom';

export default function Contacts() {
  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">Контакты</span>
      </nav>

      <section className="section">
        <h1>Контакты</h1>
        <p>
          Мы всегда рады помочь: подскажем с размером, оформим заказ, подберём образ и ответим на вопросы о доставке. Связаться с нами можно любым удобным способом ниже.
        </p>
      </section>

      <section className="section" id="contacts-info">
        <h2>Наши контакты</h2>
        <ul className="advantages-list">
          <li>
            <span aria-hidden="true">📍</span>{' '}
            <strong>Адрес:</strong> г. Москва, ул. Модная, д. 1<br />
            <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Шоурум и пункт самовывоза — вход со стороны двора, 1 этаж.
            </span>
          </li>
          <li>
            <span aria-hidden="true">🕒</span>{' '}
            <strong>Режим работы:</strong> ежедневно с 10:00 до 21:00<br />
            <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Без выходных и праздников. Последний заказ принимаем в 20:30.
            </span>
          </li>
          <li>
            <span aria-hidden="true">📞</span>{' '}
            <strong>Телефон:</strong> <a href="tel:+79000000000">+7 (900) 000-00-00</a><br />
            <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Звонки принимаем ежедневно с 10:00 до 21:00. Также доступен WhatsApp.
            </span>
          </li>
          <li>
            <span aria-hidden="true">✉️</span>{' '}
            <strong>E-mail:</strong> <a href="mailto:info@dress-shop.ru">info@dress-shop.ru</a><br />
            <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Отвечаем в течение одного рабочего дня. Для вопросов по заказам указывайте номер заказа.
            </span>
          </li>
          <li>
            <span aria-hidden="true">✈️</span>{' '}
            <strong>Telegram:</strong>{' '}
            <a href="https://t.me/dress_shop" target="_blank" rel="noopener noreferrer">@dress_shop</a><br />
            <span style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Самый быстрый способ связи: онлайн-консультации, статусы заказов, новинки и акции.
            </span>
          </li>
        </ul>
      </section>

      <section className="section" id="how-to-get">
        <h2>Как добраться</h2>
        <ul className="advantages-list">
          <li><strong>На метро:</strong> станция «Модная» (выход № 2), далее 5 минут пешком по прямой до дома № 1.</li>
          <li><strong>На автомобиле:</strong> бесплатная парковка для клиентов во дворе (2 места), въезд с ул. Модной.</li>
          <li><strong>На автобусе:</strong> остановка «Улица Модная» — автобусы № 12, 45, 78.</li>
        </ul>
      </section>

      <section className="section" id="map">
        <h2>Мы на карте</h2>
        <p>
          Адрес: <strong>г. Москва, ул. Модная, д. 1</strong>. Режим работы: ежедневно с 10:00 до 21:00.
        </p>
        <div
          style={{
            marginTop: 16,
            borderRadius: 'var(--radius-md)',
            overflow: 'hidden',
            border: '1px solid var(--color-border)',
          }}
        >
          <iframe
            title="Карта: DRESS, г. Москва, ул. Модная, д. 1"
            src="https://yandex.ru/map-widget/v1/?text=%D0%9C%D0%BE%D1%81%D0%BA%D0%B2%D0%B0%2C%20%D1%83%D0%BB%D0%B8%D1%86%D0%B0%20%D0%9C%D0%BE%D0%B4%D0%BD%D0%B0%D1%8F%2C%20%D0%B4%D0%BE%D0%BC%201&z=14"
            width="100%"
            height="360"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            style={{ border: 0, display: 'block' }}
          />
        </div>
        <p style={{ marginTop: 12, fontSize: 14, color: 'var(--color-muted)' }}>
          Если карта не загрузилась (нет доступа к внешним сервисам) — откройте адрес в Яндекс.Картах вручную:{' '}
          <a
            href="https://yandex.ru/maps/?text=Москва,%20улица%20Модная,%20дом%201"
            target="_blank"
            rel="noopener noreferrer"
          >
            ссылка на карту
          </a>.
        </p>
      </section>

      <section className="section" id="feedback">
        <h2>Обратная связь</h2>
        <p>
          Есть вопрос по заказу, доставке или размеру? Напишите нам — мы свяжемся с вами и поможем. Для срочных вопросов лучше звонить или писать в Telegram.
        </p>
        <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap', marginTop: 16 }}>
          <Link className="button button--primary" to="/#questions" style={{ padding: '12px 24px', fontSize: 16, fontWeight: 'bold' }}>
            Написать нам
          </Link>
          <a className="button button--secondary" href="tel:+79000000000" style={{ padding: '12px 24px', fontSize: 16, fontWeight: 'bold' }}>
            Позвонить
          </a>
        </div>
      </section>

      <section className="section" id="requisites">
        <h2>Реквизиты</h2>
        <div className="table-wrapper">
          <table className="specs-table">
            <caption>Информация для юрлиц и оплаты по счёту</caption>
            <thead>
              <tr><th>Параметр</th><th>Значение</th></tr>
            </thead>
            <tbody>
              <tr><td>Наименование</td><td>ООО «DRESS»</td></tr>
              <tr><td>ИНН / КПП</td><td>7700000000 / 770001001</td></tr>
              <tr><td>Юридический адрес</td><td>г. Москва, ул. Модная, д. 1</td></tr>
              <tr><td>Банк</td><td>ПАО «Банк»</td></tr>
              <tr><td>Расчётный счёт</td><td>40702810000000000000</td></tr>
            </tbody>
          </table>
        </div>
      </section>
    </main>
  );
}
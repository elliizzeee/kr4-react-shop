import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQty, removeItem, clearCart, total } = useCart();

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [post, setPost] = useState('');
  const [payment, setPayment] = useState('card');
  const [delivery, setDelivery] = useState('300');
  const [promo, setPromo] = useState('');
  const [promoMsg, setPromoMsg] = useState('');
  const [discountPercent, setDiscountPercent] = useState(0);
  const [ordered, setOrdered] = useState(false);

  const deliveryCost = Number(delivery);
  const discountAmount = Math.round((total * discountPercent) / 100);
  const finalTotal = total - discountAmount + deliveryCost;

  const applyPromo = () => {
    const code = promo.trim().toUpperCase();
    if (!code) {
      setPromoMsg('Введите промокод');
      setDiscountPercent(0);
      return;
    }
    if (code === 'DRESS10') {
      setDiscountPercent(10);
      setPromoMsg('Промокод применён: скидка 10%');
    } else {
      setDiscountPercent(0);
      setPromoMsg('Неверный промокод');
    }
  };

  const handlePhone = (e) => {
    let input = e.target.value.replace(/\D/g, '');
    if (input.startsWith('8')) input = '7' + input.slice(1);
    if (input.startsWith('9')) input = '7' + input;
    if (input.length > 11) input = input.slice(0, 11);

    let formatted = '+7 ';
    if (input.length > 1) formatted += '(' + input.slice(1, 4);
    if (input.length >= 5) formatted += ') ' + input.slice(4, 7);
    if (input.length >= 8) formatted += '-' + input.slice(7, 9);
    if (input.length >= 10) formatted += '-' + input.slice(9, 11);
    setPhone(formatted);
  };

  const handleEmail = (e) => {
    setEmail(e.target.value.replace(/[^a-zA-Z0-9@._\-]/g, ''));
  };

  const handleCheckout = async (e) => {
    e.preventDefault();

    if (!name.trim() || !phone.trim() || !email.trim()) {
      alert('Заполните имя, телефон и e-mail');
      return;
    }
    if (!email.includes('@') || !email.includes('.')) {
      alert('Введите корректный e-mail');
      return;
    }
    if (delivery === '300' && !address.trim()) {
      alert('Введите адрес доставки');
      return;
    }
    if (delivery === '250' && !post.trim()) {
      alert('Введите индекс и адрес почтового отделения');
      return;
    }

    const order = {
      name,
      phone,
      email,
      address: delivery === '300' ? address : delivery === '250' ? post : '',
      delivery,
      payment,
      items: cart.map(i => ({
        name: i.name,
        price: Number(i.price) || 0,
        qty: Number(i.quantity) || 1,
      })),
      total: finalTotal,
    };

    try {
      const res = await fetch('http://localhost:8080/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(order),
      });
      if (!res.ok) throw new Error('fail');
    } catch (err) {
      alert('Не удалось отправить заказ. Проверьте, что Go-сервер запущен (http://localhost:8080).');
      return;
    }

    try {
      const prev = JSON.parse(localStorage.getItem('dress_orders') || '[]');
      localStorage.setItem(
        'dress_orders',
        JSON.stringify([
          {
            date: new Date().toLocaleString('ru-RU'),
            items: order.items,
            total: finalTotal,
            status: 'Оформлен',
          },
          ...prev,
        ])
      );
    } catch {}

    clearCart();
    setOrdered(true);
  };

  if (ordered) {
    return (
      <main id="main" className="main">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link className="breadcrumbs__link" to="/">Главная</Link>
          <span className="breadcrumbs__current">Корзина</span>
        </nav>
        <section className="section">
          <h1>Ваша корзина</h1>
          <p
            id="order-success"
            style={{
              fontWeight: 'bold',
              color: 'var(--color-success)',
              fontSize: 18,
              marginTop: 16,
            }}
          >
            Заказ успешно оформлен! Спасибо за покупку.
          </p>
          <Link
            className="button button--primary"
            to="/catalog"
            style={{ padding: '12px 24px', fontSize: 16, fontWeight: 'bold', marginTop: 16, display: 'inline-block' }}
          >
            Вернуться в каталог
          </Link>
        </section>
      </main>
    );
  }

  if (!cart.length) {
    return (
      <main id="main" className="main">
        <nav className="breadcrumbs" aria-label="Хлебные крошки">
          <Link className="breadcrumbs__link" to="/">Главная</Link>
          <span className="breadcrumbs__current">Корзина</span>
        </nav>
        <section className="section">
          <h1>Ваша корзина</h1>
          <p style={{ fontSize: 18, color: 'var(--color-muted)', marginTop: 24 }}>
            Ваша корзина пока пуста.{' '}
            <Link to="/catalog" style={{ color: 'var(--color-primary)', textDecoration: 'underline' }}>
              Перейти в каталог
            </Link>
          </p>
        </section>
      </main>
    );
  }

  return (
    <main id="main" className="main">
      <nav className="breadcrumbs" aria-label="Хлебные крошки">
        <Link className="breadcrumbs__link" to="/">Главная</Link>
        <span className="breadcrumbs__current">Корзина</span>
      </nav>

      <section className="section">
        <h1>Ваша корзина</h1>

        <div id="cart-page-list" style={{ marginTop: 24 }}>
          {cart.map((item, i) => (
            <div
              key={i}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: 20,
                padding: '16px 0',
                borderBottom: '1px solid var(--color-border)',
              }}
            >
              <img
                src={item.image}
                alt={item.name}
                style={{
                  width: 80,
                  height: 80,
                  objectFit: 'contain',
                  background: '#f2f2f2',
                  borderRadius: 8,
                }}
              />
              <div style={{ flexGrow: 1 }}>
                <Link
                  to={item.link}
                  style={{
                    fontWeight: 'bold',
                    fontSize: 18,
                    color: 'var(--color-text)',
                    textDecoration: 'none',
                    display: 'block',
                    marginBottom: 4,
                  }}
                >
                  {item.name}
                </Link>
                <div style={{ color: 'var(--color-muted)', fontSize: 14 }}>
                  Размер: {item.size || '-'} | {item.price} руб. / шт.
                </div>
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 'bold' }}>
                <button
                  className="qty-minus"
                  type="button"
                  onClick={() => updateQty(i, -1)}
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    cursor: 'pointer',
                    width: 30,
                    height: 30,
                    borderRadius: 4,
                  }}
                >
                  -
                </button>
                <span>{item.quantity}</span>
                <button
                  className="qty-plus"
                  type="button"
                  onClick={() => updateQty(i, 1)}
                  style={{
                    background: 'var(--color-surface)',
                    border: '1px solid var(--color-border)',
                    cursor: 'pointer',
                    width: 30,
                    height: 30,
                    borderRadius: 4,
                  }}
                >
                  +
                </button>
              </div>
              <div style={{ fontWeight: 'bold', fontSize: 18, width: 100, textAlign: 'right' }}>
                {Number(item.price) * item.quantity} руб.
              </div>
              <button
                className="remove-cart-item"
                type="button"
                onClick={() => removeItem(i)}
                style={{
                  background: 'none',
                  border: 'none',
                  cursor: 'pointer',
                  color: 'var(--color-danger)',
                  fontSize: 28,
                }}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div
          id="cart-page-summary"
          style={{
            marginTop: 32,
            padding: 24,
            backgroundColor: 'var(--color-surface)',
            borderRadius: 'var(--radius-md)',
          }}
        >
          <h2>Оформление заказа</h2>

          <form id="checkout-form" onSubmit={handleCheckout} noValidate style={{ marginBottom: 24 }}>
            <div
              style={{
                display: 'grid',
                gap: 16,
                marginBottom: 24,
                gridTemplateColumns: '1fr',
                maxWidth: 500,
              }}
            >
              <div>
                <label htmlFor="checkout-name" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>
                  ФИО *
                </label>
                <input
                  type="text"
                  id="checkout-name"
                  className="order-form__input"
                  placeholder="Иванов Иван"
                  value={name}
                  onChange={e => setName(e.target.value)}
                  required
                  minLength="2"
                />
              </div>
              <div>
                <label htmlFor="checkout-phone" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>
                  Телефон *
                </label>
                <input
                  type="tel"
                  id="checkout-phone"
                  className="order-form__input"
                  placeholder="+7 (900) 000-00-00"
                  value={phone}
                  onChange={handlePhone}
                  onFocus={() => { if (!phone) setPhone('+7 '); }}
                  onBlur={() => { if (phone === '+7 ' || phone === '+7') setPhone(''); }}
                  required
                />
                <small style={{ color: 'var(--color-muted)', fontSize: 12 }}>
                  Формат: +7 (900) 000-00-00
                </small>
              </div>
              <div>
                <label htmlFor="checkout-email" style={{ display: 'block', marginBottom: 4, fontWeight: 'bold' }}>
                  E-mail *
                </label>
                <input
                  type="email"
                  id="checkout-email"
                  className="order-form__input"
                  placeholder="example@mail.ru"
                  value={email}
                  onChange={handleEmail}
                  required
                />
              </div>
            </div>

            <h3 style={{ marginBottom: 12 }}>Способ оплаты:</h3>
            <div style={{ display: 'flex', gap: 20, marginBottom: 24, flexWrap: 'wrap' }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="payment"
                  value="card"
                  checked={payment === 'card'}
                  onChange={() => setPayment('card')}
                />{' '}
                Банковской картой
              </label>
              <label style={{ display: 'flex', alignItems: 'center', gap: 8, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="payment"
                  value="cash"
                  checked={payment === 'cash'}
                  onChange={() => setPayment('cash')}
                />{' '}
                Наличными при получении
              </label>
            </div>

            <h3 style={{ marginBottom: 12 }}>Способ доставки:</h3>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 12, marginBottom: 24 }}>
              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="delivery"
                  value="300"
                  className="delivery-radio"
                  checked={delivery === '300'}
                  onChange={() => setDelivery('300')}
                />
                Курьер по городу (300 руб.)
              </label>
              {delivery === '300' && (
                <div id="address-field" style={{ marginLeft: 24, marginBottom: 12 }}>
                  <input
                    type="text"
                    id="checkout-address"
                    className="order-form__input"
                    placeholder="Введите адрес доставки (ул. Модная, д. 1, кв. 1)"
                    value={address}
                    onChange={e => setAddress(e.target.value)}
                    required
                    style={{ maxWidth: 500 }}
                  />
                </div>
              )}

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="delivery"
                  value="250"
                  className="delivery-radio"
                  checked={delivery === '250'}
                  onChange={() => setDelivery('250')}
                />
                Почта России (250 руб.)
              </label>
              {delivery === '250' && (
                <div id="post-field" style={{ marginLeft: 24, marginBottom: 12 }}>
                  <input
                    type="text"
                    id="checkout-post"
                    className="order-form__input"
                    placeholder="Введите индекс и адрес почтового отделения"
                    value={post}
                    onChange={e => setPost(e.target.value)}
                    required
                  />
                </div>
              )}

              <label style={{ display: 'flex', alignItems: 'center', gap: 10, cursor: 'pointer' }}>
                <input
                  type="radio"
                  name="delivery"
                  value="0"
                  className="delivery-radio"
                  checked={delivery === '0'}
                  onChange={() => setDelivery('0')}
                />
                Самовывоз (Бесплатно)
              </label>
            </div>

            <div
              style={{
                borderTop: '1px solid var(--color-border)',
                paddingTop: 16,
                marginBottom: 24,
              }}
            >
              <div className="promo-row" style={{ marginBottom: 16 }}>
                <label htmlFor="promo-input" style={{ display: 'block', marginBottom: 6, fontWeight: 'bold' }}>
                  Промокод
                </label>
                <div style={{ display: 'flex', gap: 8, maxWidth: 400 }}>
                  <input
                    type="text"
                    id="promo-input"
                    className="order-form__input"
                    placeholder="Введите промокод (например, DRESS10)"
                    value={promo}
                    onChange={e => setPromo(e.target.value)}
                    style={{ flexGrow: 1 }}
                  />
                  <button
                    type="button"
                    className="button button--secondary"
                    id="promo-apply-btn"
                    onClick={applyPromo}
                  >
                    Применить
                  </button>
                </div>
                <p id="promo-message" style={{ margin: '6px 0 0', fontSize: 13, color: 'var(--color-muted)' }}>
                  {promoMsg}
                </p>
              </div>

              <p style={{ margin: '0 0 8px 0', fontSize: 16 }}>
                Товары: <span id="cart-items-total">{total}</span> руб.
              </p>
              {discountPercent > 0 && (
                <p style={{ margin: '0 0 8px 0', fontSize: 16 }} id="promo-discount-row">
                  Скидка по промокоду:{' '}
                  <span id="cart-promo-discount" style={{ color: 'var(--color-danger)' }}>
                    {discountAmount}
                  </span>{' '}
                  руб.
                </p>
              )}
              <p style={{ margin: '0 0 16px 0', fontSize: 16 }}>
                Доставка: <span id="cart-delivery-cost">{deliveryCost}</span> руб.
              </p>
              <p style={{ fontWeight: 'bold', fontSize: 24, margin: 0 }}>
                Итого к оплате: <span id="cart-final-total">{finalTotal}</span> руб.
              </p>
            </div>

            <button
              type="submit"
              className="button button--primary"
              style={{ padding: '14px 28px', fontSize: 18 }}
            >
              Подтвердить заказ
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function Cart() {
  const { cart, updateQty, removeItem, clearCart, total } = useCart();
  const [delivery, setDelivery] = useState('0');
  const [promo, setPromo] = useState('');
  const [discount, setDiscount] = useState(0);
  const [promoMsg, setPromoMsg] = useState('');

  const deliveryCost = Number(delivery);
  const discountAmount = Math.round((total * discount) / 100);
  const finalTotal = total - discountAmount + deliveryCost;

  const applyPromo = () => {
    if (promo.trim().toUpperCase() === 'DRESS10') {
      setDiscount(10);
      setPromoMsg('Промокод применён: скидка 10%');
    } else {
      setDiscount(0);
      setPromoMsg('Неверный промокод');
    }
  };

  if (!cart.length) {
    return (
      <main className="main">
        <h1>Корзина</h1>
        <p style={{ fontSize: 18, color: 'var(--color-muted)' }}>
          Ваша корзина пока пуста. <Link to="/catalog">Перейти в каталог</Link>
        </p>
      </main>
    );
  }

  return (
    <main className="main">
      <h1>Корзина</h1>

      {cart.map((item, i) => (
        <div
          key={i}
          style={{
            display: 'flex',
            gap: 20,
            padding: '16px 0',
            borderBottom: '1px solid var(--color-border)',
            alignItems: 'center',
          }}
        >
          <img
            src={item.image}
            alt={item.name}
            style={{ width: 80, height: 80, objectFit: 'contain' }}
          />
          <div style={{ flex: 1 }}>
            <Link to={item.link} style={{ fontWeight: 'bold' }}>
              {item.name}
            </Link>
            <div style={{ color: 'var(--color-muted)', fontSize: 14 }}>
              Размер: {item.size || '-'} | {item.price} руб.
            </div>
          </div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center' }}>
            <button onClick={() => updateQty(i, -1)} type="button">-</button>
            <span>{item.quantity}</span>
            <button onClick={() => updateQty(i, 1)} type="button">+</button>
          </div>
          <div style={{ fontWeight: 'bold', width: 100, textAlign: 'right' }}>
            {item.price * item.quantity} руб.
          </div>
          <button
            onClick={() => removeItem(i)}
            type="button"
            style={{
              color: 'var(--color-danger)',
              fontSize: 24,
              background: 'none',
              border: 'none',
              cursor: 'pointer',
            }}
          >
            ×
          </button>
        </div>
      ))}

      <div style={{ marginTop: 24 }}>
        <label>
          <input
            type="radio"
            name="delivery"
            value="0"
            checked={delivery === '0'}
            onChange={e => setDelivery(e.target.value)}
          />{' '}
          Самовывоз (0 руб.)
        </label>
        <label style={{ marginLeft: 16 }}>
          <input
            type="radio"
            name="delivery"
            value="300"
            checked={delivery === '300'}
            onChange={e => setDelivery(e.target.value)}
          />{' '}
          Курьер (300 руб.)
        </label>
      </div>

      <div style={{ marginTop: 24 }}>
        <input
          value={promo}
          onChange={e => setPromo(e.target.value)}
          placeholder="Промокод"
        />
        <button onClick={applyPromo} type="button">Применить</button>
        <p>{promoMsg}</p>
      </div>

      <div style={{ marginTop: 24, fontSize: 18 }}>
        <p>Товары: {total} руб.</p>
        {discount > 0 && <p>Скидка: -{discountAmount} руб.</p>}
        <p>Доставка: {deliveryCost} руб.</p>
        <p><strong>Итого: {finalTotal} руб.</strong></p>
      </div>

      <button className="button button--primary" onClick={clearCart} type="button">
        Оформить заказ
      </button>
    </main>
  );
}
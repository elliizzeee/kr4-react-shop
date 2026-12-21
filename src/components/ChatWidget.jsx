import { useState } from 'react';

export default function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');

  const send = (e) => {
    e.preventDefault();
    const text = input.trim();
    if (!text) return;

    setMessages(prev => [...prev, { from: 'user', text }]);
    setInput('');

    setTimeout(() => {
      setMessages(prev => [
        ...prev,
        {
          from: 'bot',
          text: 'Спасибо! Ваше сообщение получено. Мы ответим в ближайшее время.',
        },
      ]);
    }, 600);
  };

  return (
    <div className="chat-widget">
      <button
        className="chat-widget__toggle"
        onClick={() => setOpen(o => !o)}
        type="button"
        aria-label="Открыть чат"
      >
        💬
      </button>

      {open && (
        <div className="chat-widget__window chat-widget__window--open">
          <div className="chat-widget__header">
            <h3>Чат с DRESS</h3>
            <button
              className="chat-widget__close"
              onClick={() => setOpen(false)}
              type="button"
            >
              ×
            </button>
          </div>

          <div className="chat-widget__messages">
            {messages.length === 0 && (
              <div className="chat-widget__message chat-widget__message--bot">
                Здравствуйте! Чем можем помочь?
              </div>
            )}
            {messages.map((m, i) => (
              <div
                key={i}
                className={`chat-widget__message chat-widget__message--${m.from}`}
              >
                {m.text}
              </div>
            ))}
          </div>

          <form className="chat-widget__form" onSubmit={send}>
            <input
              className="chat-widget__input"
              value={input}
              onChange={e => setInput(e.target.value)}
              placeholder="Напишите сообщение..."
            />
            <button className="chat-widget__send" type="submit">
              ➤
            </button>
          </form>
        </div>
      )}
    </div>
  );
}
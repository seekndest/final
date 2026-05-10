import React, { useState, useEffect } from 'react';

export default function ElenaAd() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), 5000);
    return () => clearTimeout(timer);
  }, []);

  if (!visible) return null;

  return (
    <div className="elena">
      <img src="/images/elena.jpg" width="96" height="96" style={{ borderRadius: '50%' }} alt="Елена" />
      <div className="elena-info">
        <h3>Елена</h3>
        <p>500м от вас</p>
      </div>
      <div className="elena-bar">
        <p>Кому: <b>Вам</b><br />Куплю пива, напишу код!</p>
        <a href="https://max.ru" target="_blank" rel="noreferrer">
          <button id="feedback">Ответить</button>
        </a>
      </div>
      <p onClick={() => setVisible(false)} style={{ cursor: 'pointer', padding: '5px' }}>x</p>
    </div>
  );
}
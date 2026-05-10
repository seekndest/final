import React, { useState, useEffect } from 'react';

export default function MoneyGame({ onClose, onAddBalance }) {
  const [score, setScore] = useState(0);
  const [squares, setSquares] = useState([]);

  useEffect(() => {
    const interval = setInterval(() => {
      const newSquare = {
        id: Date.now(),
        top: Math.random() * 80,
        left: Math.random() * 80,
        size: Math.floor(Math.random() * 20) + 15,
        color: `rgb(${Math.random()*255},${Math.random()*255},${Math.random()*255})`
      };
      setSquares(prev => [...prev.slice(-20), newSquare]);
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleClick = (id) => {
    setSquares(prev => prev.filter(s => s.id !== id));
    setScore(prev => prev + 1);
    onAddBalance(1);
  };

  return (
    <div id="overlay" style={{ display: 'block' }} onClick={onClose}>
      <div className="money-divchik-main" onClick={e => e.stopPropagation()}>
        <p className="square-score">{score}</p>
        {squares.map(s => (
          <div
            key={s.id}
            className="squarePon"
            onClick={() => handleClick(s.id)}
            style={{
              top: `${s.top}%`,
              left: `${s.left}%`,
              width: `${s.size}px`,
              height: `${s.size}px`,
              backgroundColor: s.color,
              position: 'absolute',
              cursor: 'pointer'
            }}
          />
        ))}
      </div>
    </div>
  );
}
import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function Header() {
  const [online, setOnline] = useState(4000);
  const [user, setUser] = useState({
    name: localStorage.getItem("nameProfile") || "Войти",
    avatar: localStorage.getItem("imageProfile") || "/images/noAvatar.jpg"
  });
  const [balance, setBalance] = useState(() => Number(localStorage.getItem("userBalance")) || 0);

  useEffect(() => {
    const interval = setInterval(() => {
      setOnline(Math.floor(Math.random() * 50 + 4000));
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  return (
    <header>
      <div className="main-head">
        <Link to="/" className="logo">
          <img src="/images/ronadliel.jpg" id="logo-img" alt="logo" />
          <p className="d">Sharlatan-Drop</p>
        </Link>
        <nav className="navigation">
          <Link to="/inventory" className="d">ИНВЕНТАРЬ</Link>
          <p className="d">ЗАРАБОТАТЬ ДЕНЕГ</p>
          <p className="d">ОНЛАЙН: <span style={{ color: 'green' }}>{online}</span></p>
        </nav>
        <div id="balance">
          <p className="d">БАЛАНС: <span>{balance}$</span></p>
        </div>
        <div className="reg-logo">
          <Link to="/profile" className="logich">
            <img 
              src={user.avatar} 
              className="steam" 
              alt="avatar" 
              style={{ borderRadius: '50%' }} 
            />
            <p className="nameProfileInFuture">{user.name}</p>
          </Link>
        </div>
      </div>
    </header>
  );
}
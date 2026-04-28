import React from 'react';
import styles from './Navbar.module.css';
import logo from '../../assets/logo.webp';

export default function Navbar({ page, setPage, cartCount, openCart }) {
  const navItems = [
    { key: 'home',     label: 'Accueil'  },
    { key: 'boutique', label: 'Boutique' },
    { key: 'contact',  label: 'Contact'  },
  ];

  return (
    <nav className={styles.navbar}>
      {/* Logo */}
      <div className={styles.logo} onClick={() => setPage('home')}>
        <img src={logo} alt="OptiVision" className={styles.logoImg} />
      </div>

      {/* Nav Links */}
      <div className={styles.links}>
        {navItems.map(({ key, label }) => (
          <button
            key={key}
            className={`${styles.navBtn} ${page === key ? styles.active : ''}`}
            onClick={() => setPage(key)}
          >
            {label}
          </button>
        ))}
      </div>

      {/* Cart Button */}
      <button className={styles.cartBtn} onClick={openCart}>
        <span>🛍️</span> Mon Panier
        {cartCount > 0 && (
          <span className={styles.cartBadge}>{cartCount}</span>
        )}
      </button>
    </nav>
  );
}

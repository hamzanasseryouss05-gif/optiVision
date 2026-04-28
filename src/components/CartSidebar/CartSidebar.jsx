import React from 'react';
import styles from './CartSidebar.module.css';

export default function CartSidebar({ cart, onClose, onRemove, onCheckout }) {
  const total = cart.reduce((sum, item) => sum + item.total, 0);

  return (
    <>
      <div className={styles.overlay} onClick={onClose} />
      <aside className={styles.sidebar}>
        {/* Header */}
        <div className={styles.header}>
          <h2>🛍️ Mon Panier ({cart.length})</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        {/* Items */}
        <div className={styles.items}>
          {cart.length === 0 ? (
            <div className={styles.empty}>
              <span className={styles.emptyIcon}>🛍️</span>
              <p>Votre panier est vide</p>
            </div>
          ) : (
            cart.map((item, index) => (
              <div key={index} className={styles.item}>
                <div className={styles.itemIcon}>{item.emoji}</div>
                <div className={styles.itemInfo}>
                  <h4>{item.name}</h4>
                  <p>{item.lens.icon} {item.lens.name}</p>
                </div>
                <span className={styles.itemPrice}>{item.total} DH</span>
                <button
                  className={styles.removeBtn}
                  onClick={() => onRemove(index)}
                  title="Supprimer"
                >
                  🗑️
                </button>
              </div>
            ))
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span>Total</span>
              <strong>{total} DH</strong>
            </div>
            <button className={styles.checkoutBtn} onClick={onCheckout}>
              Procéder au paiement 💳
            </button>
          </div>
        )}
      </aside>
    </>
  );
}

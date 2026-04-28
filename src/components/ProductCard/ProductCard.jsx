import React, { useState } from 'react';
import StarRating from '../StarRating/StarRating';
import styles from './ProductCard.module.css';

export default function ProductCard({ product, reviews = [], onSelect }) {
  const [imgError, setImgError] = useState(false);

  const total = reviews.length;
  const avg   = total > 0
    ? reviews.reduce((s, r) => s + r.rating, 0) / total
    : 0;

  return (
    <div className={styles.card} onClick={() => onSelect(product)}>
      {/* Image */}
      <div className={styles.imgBox}>
        {!imgError ? (
          <img
            src={product.image}
            alt={product.name}
            className={styles.img}
            onError={() => setImgError(true)}
          />
        ) : (
          <span className={styles.fallback}>👓</span>
        )}
        {product.badge && <span className={styles.badge}>{product.badge}</span>}
        <div className={styles.overlay}>
          <span className={styles.overlayText}>Voir le produit</span>
        </div>
      </div>

      {/* Info */}
      <div className={styles.info}>
        <h3 className={styles.name}>{product.name}</h3>
        <p className={styles.brand}>{product.brand}</p>

        {/* ⭐ Stars + count */}
        <div className={styles.ratingRow}>
          <StarRating rating={avg} size="sm" />
          <span className={styles.ratingCount}>
            {avg > 0 ? avg.toFixed(1) : '—'} ({total} avis)
          </span>
        </div>

        <div className={styles.priceRow}>
          <span className={styles.price}>{product.price} DH</span>
          <span className={styles.oldPrice}>{product.oldPrice} DH</span>
        </div>
        <button
          className={styles.btn}
          onClick={(e) => { e.stopPropagation(); onSelect(product); }}
        >
          Choisir les verres →
        </button>
      </div>
    </div>
  );
}

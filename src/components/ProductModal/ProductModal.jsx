import React, { useState } from 'react';
import { LENS_OPTIONS } from '../../data/products';
import StarRating      from '../StarRating/StarRating';
import ReviewsSection  from '../ReviewsSection/ReviewsSection';
import styles from './ProductModal.module.css';

export default function ProductModal({ product, reviews = [], onClose, onAddToCart, onAddReview }) {
  const [selectedLens, setSelectedLens] = useState(null);
  const [imgError, setImgError]         = useState(false);
  const [tab, setTab]                   = useState('details'); // 'details' | 'reviews'

  const lensObj = LENS_OPTIONS.find((l) => l.id === selectedLens);
  const total   = product.price + (lensObj ? lensObj.price : 0);

  const avgRating = reviews.length > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
    : null;

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>

        {/* Header */}
        <div className={styles.header}>
          <div>
            <h2>{product.name}</h2>
            {avgRating && (
              <div className={styles.headerRating}>
                <StarRating rating={parseFloat(avgRating)} size="sm" />
                <span>{avgRating} · {reviews.length} avis</span>
              </div>
            )}
          </div>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        {/* Tabs */}
        <div className={styles.tabs}>
          <button
            className={`${styles.tab} ${tab === 'details' ? styles.activeTab : ''}`}
            onClick={() => setTab('details')}
          >
            Détails & Commande
          </button>
          <button
            className={`${styles.tab} ${tab === 'reviews' ? styles.activeTab : ''}`}
            onClick={() => setTab('reviews')}
          >
            ⭐ Avis ({reviews.length})
          </button>
        </div>

        <div className={styles.body}>

          {/* ── TAB: Details ── */}
          {tab === 'details' && (
            <>
              {/* Product image */}
              <div className={styles.productImgBox}>
                {!imgError ? (
                  <img
                    src={product.image}
                    alt={product.name}
                    className={styles.productImg}
                    onError={() => setImgError(true)}
                  />
                ) : (
                  <span style={{ fontSize: 80 }}>👓</span>
                )}
                <div className={styles.imgInfo}>
                  <span className={styles.imgBrand}>{product.brand}</span>
                  {product.badge && <span className={styles.imgBadge}>{product.badge}</span>}
                </div>
              </div>

              {/* Lens options */}
              <p className={styles.optionLabel}>Choisissez votre traitement de verre</p>
              <div className={styles.optionsList}>
                {LENS_OPTIONS.map((opt) => (
                  <div
                    key={opt.id}
                    className={`${styles.optionItem} ${selectedLens === opt.id ? styles.selected : ''}`}
                    onClick={() => setSelectedLens(opt.id)}
                  >
                    <div className={styles.radio}><div className={styles.radioDot} /></div>
                    <span className={styles.optIcon}>{opt.icon}</span>
                    <div className={styles.optText}>
                      <h4>{opt.name}</h4>
                      <p>{opt.desc}</p>
                    </div>
                    <span className={styles.optPrice}>+{opt.price} DH</span>
                  </div>
                ))}
              </div>

              {/* Total */}
              <div className={styles.totalRow}>
                <span>Total estimé :</span>
                <strong>{total} DH</strong>
              </div>

              <button
                className={styles.addBtn}
                disabled={!selectedLens}
                onClick={() => {
                  if (!selectedLens) return;
                  onAddToCart({ ...product, lens: lensObj, total });
                  onClose();
                }}
              >
                {selectedLens
                  ? `Ajouter au panier — ${total} DH`
                  : 'Sélectionnez un traitement pour continuer'}
              </button>
            </>
          )}

          {/* ── TAB: Reviews ── */}
          {tab === 'reviews' && (
            <ReviewsSection
              productId={product.id}
              reviews={reviews}
              onAddReview={onAddReview}
            />
          )}
        </div>
      </div>
    </div>
  );
}

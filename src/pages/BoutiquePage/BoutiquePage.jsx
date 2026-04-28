import React, { useState } from 'react';
import { PRODUCTS, CATEGORIES } from '../../data/products';
import INITIAL_REVIEWS from '../../data/reviews';
import ProductCard  from '../../components/ProductCard/ProductCard';
import ProductModal from '../../components/ProductModal/ProductModal';
import styles from './BoutiquePage.module.css';

export default function BoutiquePage({ setCart }) {
  const [activeCategory, setActiveCategory] = useState('homme');
  const [selectedProduct, setSelectedProduct] = useState(null);

  // Reviews state — starts with initial data, users can add new ones
  const [reviews, setReviews] = useState(INITIAL_REVIEWS);

  const handleAddToCart = (item) => {
    setCart((prev) => [...prev, item]);
    setSelectedProduct(null);
  };

  const handleAddReview = (productId, review) => {
    setReviews((prev) => ({
      ...prev,
      [productId]: [...(prev[productId] || []), review],
    }));
  };

  const getReviews = (productId) => reviews[productId] || [];

  return (
    <div className={styles.page}>
      {/* Hero banner */}
      <div className={styles.hero}>
        <h1>Notre Boutique</h1>
        <p>Des lunettes de qualité pour toute la famille</p>
      </div>

      {/* Content */}
      <div className={styles.body}>
        {/* Category tabs */}
        <div className={styles.tabs}>
          {CATEGORIES.map(({ key, label }) => (
            <button
              key={key}
              className={`${styles.tab} ${activeCategory === key ? styles.activeTab : ''}`}
              onClick={() => setActiveCategory(key)}
            >
              {label}
            </button>
          ))}
        </div>

        {/* Products grid */}
        <div className={styles.grid}>
          {PRODUCTS[activeCategory].map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              reviews={getReviews(product.id)}
              onSelect={setSelectedProduct}
            />
          ))}
        </div>
      </div>

      {/* Product modal */}
      {selectedProduct && (
        <ProductModal
          product={selectedProduct}
          reviews={getReviews(selectedProduct.id)}
          onClose={() => setSelectedProduct(null)}
          onAddToCart={handleAddToCart}
          onAddReview={handleAddReview}
        />
      )}
    </div>
  );
}

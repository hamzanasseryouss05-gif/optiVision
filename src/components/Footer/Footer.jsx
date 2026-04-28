import React from 'react';
import styles from './Footer.module.css';

export default function Footer({ setPage }) {
  return (
    <footer className={styles.footer}>
      <div className={styles.grid}>
        {/* Brand */}
        <div className={styles.brand}>
          <span className={styles.brandName}>
            <span className={styles.brandOpti}>Opti</span>
            <span className={styles.brandVision}>Vision</span>
          </span>
          <p>Smart Eyewear For All Ages. Des lunettes de qualité avec les meilleures technologies optiques pour votre confort et votre style.</p>
        </div>

        {/* Navigation */}
        <div className={styles.col}>
          <h4>Navigation</h4>
          <a onClick={() => setPage('home')}>Accueil</a>
          <a onClick={() => setPage('boutique')}>Boutique</a>
          <a onClick={() => setPage('contact')}>Contact</a>
        </div>

        {/* Products */}
        <div className={styles.col}>
          <h4>Produits</h4>
          <a>Lunettes Homme</a>
          <a>Lunettes Femme</a>
          <a>Lunettes Enfants</a>
          <a>Anti-Lumière Bleue</a>
        </div>

        {/* Support */}
        <div className={styles.col}>
          <h4>Support</h4>
          <a>FAQ</a>
          <a>Livraison & Retours</a>
          <a>Garantie</a>
          <a>Confidentialité</a>
        </div>
      </div>

      <div className={styles.bottom}>
        <p>© 2025 OptiVision. Tous droits réservés.</p>
        <p>🔒 Paiement sécurisé · 🚚 Livraison rapide · ⭐ Service client 5★</p>
      </div>
    </footer>
  );
}

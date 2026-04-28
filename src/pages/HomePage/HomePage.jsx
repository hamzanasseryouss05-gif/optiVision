import React from 'react';
import styles from './HomePage.module.css';

const FEATURES = [
  { icon: '💙', title: 'Anti-Lumière Bleue',  desc: 'Filtrez les rayons nocifs des écrans et réduisez la fatigue visuelle au quotidien.' },
  { icon: '✨', title: 'Anti-Reflet',          desc: 'Éliminez les reflets parasites pour une vision claire dans toutes les conditions.' },
  { icon: '🌓', title: 'Photochromique',        desc: 'Vos verres s\'adaptent automatiquement à la luminosité en quelques secondes.' },
  { icon: '🛡️', title: 'Protection UV400',     desc: 'Blocage total des rayons UVA et UVB pour une protection optimale.' },
  { icon: '⚡', title: 'Montures Légères',      desc: 'Matériaux ultra-légers pour un port prolongé sans inconfort.' },
  { icon: '🌍', title: 'Livraison Partout',     desc: 'Livraison rapide au Maroc et à l\'international avec SAV personnalisé.' },
];

const TESTIMONIALS = [
  { text: 'Les verres anti-lumière bleue ont changé ma vie. Je travaille 8h sur écran et je ne ressens plus de fatigue oculaire.', name: 'Karim B., Casablanca' },
  { text: 'Service exceptionnel et livraison rapide. Les lunettes photochromiques sont parfaites pour mes déplacements.', name: 'Fatima Z., Marrakech' },
  { text: 'J\'ai commandé pour mes enfants et ils adorent. Légères, résistantes et très jolies !', name: 'Ahmed M., Rabat' },
];

const STATS = [
  ['12K+', 'Clients satisfaits'],
  ['98%',  'Taux de satisfaction'],
  ['50+',  'Modèles disponibles'],
  ['5⭐',  'Note moyenne'],
];

export default function HomePage({ setPage }) {
  return (
    <div className={styles.page}>
      {/* ── HERO ── */}
      <section className={styles.hero}>
        <div className={styles.heroBg1} />
        <div className={styles.heroBg2} />

        <div className={styles.heroContent}>
          <div className={styles.heroBadge}>⭐ N°1 en optique innovante au Maroc</div>
          <h1 className={styles.heroTitle}>
            Voyez la vie avec <span>clarté</span> et style.
          </h1>
          <p className={styles.heroDesc}>
            Des lunettes de haute qualité avec protection anti-lumière bleue,
            anti-reflet et verres photochromiques. Pour tous les âges.
          </p>
          <div className={styles.heroBtns}>
            <button className="btn-primary" onClick={() => setPage('boutique')}>
              Découvrir la boutique
            </button>
            <button className="btn-secondary" onClick={() => setPage('contact')}>
              Nous contacter
            </button>
          </div>
        </div>

        <div className={styles.heroVisual}>
          <div className={styles.heroCard}>
            <span className={styles.heroEmoji}>👓</span>
            <p className={styles.heroCardTitle}>OptiVision</p>
          </div>
          <div className={`${styles.floatTag} ${styles.f1}`}>💙 Anti-Lumière Bleue</div>
          <div className={`${styles.floatTag} ${styles.f2}`}>✨ Anti-Reflet Premium</div>
          <div className={`${styles.floatTag} ${styles.f3}`}>🌓 Photochromique</div>
        </div>
      </section>

      {/* ── FEATURES ── */}
      <section className={styles.features}>
        <div className={styles.sectionHeader}>
          <p className="section-label">Nos Technologies</p>
          <h2 className="section-title">Protection & Confort Optimal</h2>
          <p className="section-sub">Chaque paire est conçue avec les meilleures technologies optiques pour votre bien-être visuel.</p>
        </div>
        <div className={styles.featuresGrid}>
          {FEATURES.map((f) => (
            <div key={f.title} className={styles.featureCard}>
              <span className={styles.featureIcon}>{f.icon}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ── STATS ── */}
      <section className={styles.stats}>
        {STATS.map(([num, label]) => (
          <div key={label} className={styles.stat}>
            <span className={styles.statNum}>{num}</span>
            <span className={styles.statLabel}>{label}</span>
          </div>
        ))}
      </section>

      {/* ── TESTIMONIALS ── */}
      <section className={styles.testimonials}>
        <div className={styles.sectionHeader}>
          <p className="section-label">Témoignages</p>
          <h2 className="section-title">Ce que disent nos clients</h2>
        </div>
        <div className={styles.testimonialsGrid}>
          {TESTIMONIALS.map((t) => (
            <div key={t.name} className={styles.testimonialCard}>
              <div className={styles.stars}>⭐⭐⭐⭐⭐</div>
              <p>"{t.text}"</p>
              <span className={styles.author}>{t.name}</span>
            </div>
          ))}
        </div>
      </section>

      {/* ── CTA ── */}
      <section className={styles.cta}>
        <h2>Prêt à bien voir ?</h2>
        <p>Découvrez notre collection et trouvez la paire parfaite pour vous.</p>
        <button className="btn-primary" style={{ fontSize: '18px', padding: '18px 50px' }} onClick={() => setPage('boutique')}>
          Explorer la boutique →
        </button>
      </section>
    </div>
  );
}

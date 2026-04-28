import React, { useState } from 'react';
import StarRating from '../StarRating/StarRating';
import styles from './ReviewsSection.module.css';

function formatDate(dateStr) {
  return new Date(dateStr).toLocaleDateString('fr-FR', {
    day: 'numeric', month: 'long', year: 'numeric',
  });
}

function RatingBar({ label, count, total }) {
  const pct = total > 0 ? Math.round((count / total) * 100) : 0;
  return (
    <div className={styles.ratingBar}>
      <span className={styles.barLabel}>{label}★</span>
      <div className={styles.barTrack}>
        <div className={styles.barFill} style={{ width: `${pct}%` }} />
      </div>
      <span className={styles.barCount}>{count}</span>
    </div>
  );
}

export default function ReviewsSection({ productId, reviews, onAddReview }) {
  const [showForm, setShowForm] = useState(false);
  const [newRating, setNewRating] = useState(0);
  const [newAuthor, setNewAuthor] = useState('');
  const [newComment, setNewComment] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const total = reviews.length;
  const avg   = total > 0
    ? (reviews.reduce((s, r) => s + r.rating, 0) / total).toFixed(1)
    : '0.0';

  // Count per star
  const counts = [5, 4, 3, 2, 1].map((star) => ({
    star,
    count: reviews.filter((r) => r.rating === star).length,
  }));

  const handleSubmit = () => {
    if (!newRating || !newAuthor.trim() || !newComment.trim()) return;
    const review = {
      id: Date.now(),
      author:  newAuthor.trim(),
      rating:  newRating,
      date:    new Date().toISOString().split('T')[0],
      comment: newComment.trim(),
    };
    onAddReview(productId, review);
    setSubmitted(true);
    setNewRating(0);
    setNewAuthor('');
    setNewComment('');
    setTimeout(() => { setSubmitted(false); setShowForm(false); }, 2500);
  };

  return (
    <div className={styles.wrapper}>
      {/* ── Header ── */}
      <div className={styles.header}>
        <h3 className={styles.title}>Avis clients</h3>
        <button className={styles.writeBtn} onClick={() => setShowForm((v) => !v)}>
          {showForm ? '✕ Annuler' : '✏️ Laisser un avis'}
        </button>
      </div>

      {/* ── Summary ── */}
      <div className={styles.summary}>
        <div className={styles.avgBox}>
          <span className={styles.avgNum}>{avg}</span>
          <StarRating rating={parseFloat(avg)} size="lg" />
          <span className={styles.avgCount}>{total} avis</span>
        </div>
        <div className={styles.bars}>
          {counts.map(({ star, count }) => (
            <RatingBar key={star} label={star} count={count} total={total} />
          ))}
        </div>
      </div>

      {/* ── Write Review Form ── */}
      {showForm && (
        <div className={styles.form}>
          {submitted ? (
            <div className={styles.thankYou}>
              <span>✅</span>
              <p>Merci pour votre avis !</p>
            </div>
          ) : (
            <>
              <p className={styles.formTitle}>Votre évaluation</p>
              <div className={styles.starsInput}>
                <StarRating
                  rating={newRating}
                  size="lg"
                  interactive
                  onChange={setNewRating}
                />
                {newRating > 0 && (
                  <span className={styles.ratingWord}>
                    {['','Mauvais','Passable','Bien','Très bien','Excellent'][newRating]}
                  </span>
                )}
              </div>
              <div className="form-group">
                <label>Votre nom</label>
                <input
                  className="form-input"
                  placeholder="Mohammed A."
                  value={newAuthor}
                  onChange={(e) => setNewAuthor(e.target.value)}
                />
              </div>
              <div className="form-group">
                <label>Votre commentaire</label>
                <textarea
                  className="form-input"
                  rows={3}
                  placeholder="Partagez votre expérience avec ce produit..."
                  value={newComment}
                  onChange={(e) => setNewComment(e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>
              <button
                className={styles.submitBtn}
                disabled={!newRating || !newAuthor.trim() || !newComment.trim()}
                onClick={handleSubmit}
              >
                Publier l'avis ⭐
              </button>
            </>
          )}
        </div>
      )}

      {/* ── Reviews List ── */}
      <div className={styles.list}>
        {total === 0 ? (
          <div className={styles.empty}>
            <span>💬</span>
            <p>Soyez le premier à laisser un avis !</p>
          </div>
        ) : (
          reviews
            .slice()
            .sort((a, b) => new Date(b.date) - new Date(a.date))
            .map((r) => (
              <div key={r.id} className={styles.reviewCard}>
                <div className={styles.reviewTop}>
                  <div className={styles.reviewAvatar}>
                    {r.author.charAt(0).toUpperCase()}
                  </div>
                  <div className={styles.reviewMeta}>
                    <span className={styles.reviewAuthor}>{r.author}</span>
                    <span className={styles.reviewDate}>{formatDate(r.date)}</span>
                  </div>
                  <div className={styles.reviewStars}>
                    <StarRating rating={r.rating} size="sm" />
                  </div>
                </div>
                <p className={styles.reviewComment}>{r.comment}</p>
              </div>
            ))
        )}
      </div>
    </div>
  );
}

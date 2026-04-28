import React, { useState } from 'react';
import styles from './PaymentModal.module.css';

const STEPS = ['Informations', 'Paiement', 'Confirmation'];

export default function PaymentModal({ total, onClose, onSuccess }) {
  const [step, setStep] = useState(0);
  const [form, setForm] = useState({
    name: '', email: '', phone: '', city: '', address: '',
    card: '', expiry: '', cvv: '', cardName: '',
  });

  const upd = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  const handleCard = (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 16);
    upd('card', clean.replace(/(.{4})/g, '$1 ').trim());
  };

  const handleExpiry = (val) => {
    const clean = val.replace(/\D/g, '').slice(0, 4);
    upd('expiry', clean.length > 2 ? `${clean.slice(0, 2)}/${clean.slice(2)}` : clean);
  };

  /* ── STEP 2: Success ──────────────────────────────────── */
  if (step === 2) return (
    <div className={styles.overlay}>
      <div className={`${styles.modal} ${styles.successModal}`}>
        <div className={styles.success}>
          <div className={styles.successIcon}>✅</div>
          <h2>Commande confirmée !</h2>
          <p>
            Merci <strong>{form.name || 'cher client'}</strong> !<br />
            Votre commande a été passée avec succès.<br />
            Un email de confirmation vous sera envoyé à <strong>{form.email || 'votre adresse'}</strong>.
          </p>
          <button className={styles.successBtn} onClick={onSuccess}>
            Retour à la boutique
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className={styles.overlay} onClick={(e) => e.target === e.currentTarget && onClose()}>
      <div className={styles.modal}>
        {/* Header */}
        <div className={styles.header}>
          <h2>Finaliser la commande</h2>
          <button className={styles.closeBtn} onClick={onClose}>×</button>
        </div>

        <div className={styles.body}>
          {/* Steps indicator */}
          <div className={styles.steps}>
            {STEPS.map((s, i) => (
              <div key={s} className={`${styles.step} ${step === i ? styles.active : ''} ${step > i ? styles.done : ''}`}>
                <div className={styles.dot}>{step > i ? '✓' : i + 1}</div>
                <span className={styles.stepLabel}>{s}</span>
                {i < STEPS.length - 1 && <div className={styles.stepLine} />}
              </div>
            ))}
          </div>

          {/* ── STEP 0: Personal Info ── */}
          {step === 0 && (
            <div className={styles.formSection}>
              <div className={styles.row}>
                <div className="form-group">
                  <label>Nom complet</label>
                  <input className="form-input" placeholder="Mohammed Alami" value={form.name} onChange={(e) => upd('name', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Email</label>
                  <input className="form-input" placeholder="email@exemple.com" value={form.email} onChange={(e) => upd('email', e.target.value)} />
                </div>
              </div>
              <div className={styles.row}>
                <div className="form-group">
                  <label>Téléphone</label>
                  <input className="form-input" placeholder="+212 6XX XXX XXX" value={form.phone} onChange={(e) => upd('phone', e.target.value)} />
                </div>
                <div className="form-group">
                  <label>Ville</label>
                  <input className="form-input" placeholder="Casablanca" value={form.city} onChange={(e) => upd('city', e.target.value)} />
                </div>
              </div>
              <div className="form-group">
                <label>Adresse de livraison</label>
                <input className="form-input" placeholder="123 Rue Mohammed V, Casablanca 20000" value={form.address} onChange={(e) => upd('address', e.target.value)} />
              </div>
              <div className={styles.totalRow}>
                <span>Total à payer :</span>
                <strong>{total} DH</strong>
              </div>
              <button className={styles.nextBtn} onClick={() => setStep(1)}>
                Continuer vers le paiement →
              </button>
            </div>
          )}

          {/* ── STEP 1: Card Payment ── */}
          {step === 1 && (
            <div className={styles.formSection}>
              <div className={styles.cardLogos}>
                <span className={`${styles.cardLogo} ${styles.visa}`}>VISA</span>
                <span className={`${styles.cardLogo} ${styles.mc}`}>MC</span>
                <span className={styles.cardLogo}>CMI</span>
              </div>
              <div className="form-group">
                <label>Numéro de carte</label>
                <input className="form-input" placeholder="0000 0000 0000 0000" value={form.card} onChange={(e) => handleCard(e.target.value)} />
              </div>
              <div className={styles.row}>
                <div className="form-group">
                  <label>Date d'expiration</label>
                  <input className="form-input" placeholder="MM/AA" value={form.expiry} onChange={(e) => handleExpiry(e.target.value)} />
                </div>
                <div className="form-group">
                  <label>CVV</label>
                  <input className="form-input" placeholder="123" maxLength={3} value={form.cvv} onChange={(e) => upd('cvv', e.target.value.replace(/\D/g, '').slice(0, 3))} />
                </div>
              </div>
              <div className="form-group">
                <label>Nom sur la carte</label>
                <input className="form-input" placeholder="MOHAMMED ALAMI" value={form.cardName} onChange={(e) => upd('cardName', e.target.value)} />
              </div>
              <div className={styles.secureNote}>
                <span>🔒</span>
                <span>Paiement sécurisé 256-bit SSL. Vos données bancaires sont protégées.</span>
              </div>
              <div className={styles.totalRow}>
                <span>Montant débité :</span>
                <strong>{total} DH</strong>
              </div>
              <button className={styles.nextBtn} onClick={() => setStep(2)}>
                Confirmer le paiement — {total} DH
              </button>
              <button className={styles.backBtn} onClick={() => setStep(0)}>
                ← Retour
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

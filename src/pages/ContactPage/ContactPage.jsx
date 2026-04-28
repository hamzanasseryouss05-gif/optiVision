import React, { useState } from 'react';
import styles from './ContactPage.module.css';

const CONTACT_DETAILS = [
  { icon: '📍', title: 'Adresse',  value: '123 Boulevard Mohammed V, Casablanca 20000' },
  { icon: '📞', title: 'Téléphone', value: '+212 5 22 XX XX XX' },
  { icon: '📧', title: 'Email',     value: 'contact@optivision.ma' },
  { icon: '🕐', title: 'Horaires',  value: 'Lun – Sam : 9h00 – 19h00' },
];

const SUBJECTS = [
  'Question sur un produit',
  'Suivi de commande',
  'Retour / Échange',
  'Conseil optique',
  'Autre',
];

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  const [form, setForm] = useState({ name: '', email: '', phone: '', subject: '', message: '' });

  const upd = (key, val) => setForm((f) => ({ ...f, [key]: val }));

  return (
    <div className={styles.page}>
      {/* Hero */}
      <div className={styles.hero}>
        <h1>Contactez-nous</h1>
        <p>Notre équipe est à votre service du lundi au samedi</p>
      </div>

      {/* Body */}
      <div className={styles.body}>
        {/* Left: info */}
        <div className={styles.infoCol}>
          <h2>Nous sommes là pour vous aider</h2>
          <p className={styles.infoDesc}>
            Une question sur nos produits, un suivi de commande, ou besoin d'un
            conseil optique personnalisé ? N'hésitez pas à nous joindre.
          </p>

          {CONTACT_DETAILS.map(({ icon, title, value }) => (
            <div key={title} className={styles.detail}>
              <div className={styles.detailIcon}>{icon}</div>
              <div>
                <strong>{title}</strong>
                <span>{value}</span>
              </div>
            </div>
          ))}

          {/* Map placeholder */}
          <div className={styles.mapBox}>
            <span className={styles.mapPin}>📍</span>
            <p>Casablanca, Maroc</p>
          </div>
        </div>

        {/* Right: form */}
        <div className={styles.formCard}>
          <h3>Envoyer un message</h3>

          {sent ? (
            <div className={styles.successState}>
              <span className={styles.successIcon}>✅</span>
              <h4>Message envoyé !</h4>
              <p>Nous vous répondrons dans les 24 heures.</p>
              <button className="btn-primary" onClick={() => setSent(false)}>
                Envoyer un autre message
              </button>
            </div>
          ) : (
            <>
              <div className={styles.row}>
                <div className="form-group">
                  <label>Nom complet</label>
                  <input className="form-input" placeholder="Votre nom" value={form.name} onChange={(e) => upd('name', e.target.value)} />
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
                  <label>Sujet</label>
                  <select className="form-input" value={form.subject} onChange={(e) => upd('subject', e.target.value)}>
                    <option value="">Choisir un sujet...</option>
                    {SUBJECTS.map((s) => <option key={s}>{s}</option>)}
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea
                  className="form-input"
                  rows={5}
                  placeholder="Décrivez votre demande en détail..."
                  value={form.message}
                  onChange={(e) => upd('message', e.target.value)}
                  style={{ resize: 'vertical' }}
                />
              </div>

              <button
                className="btn-primary"
                style={{ width: '100%', padding: '16px' }}
                onClick={() => setSent(true)}
              >
                Envoyer le message ✉️
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}

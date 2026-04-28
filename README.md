# 👓 OptiVision — Smart Eyewear For All Ages

Site e-commerce de vente de lunettes avec traitement de verres (anti-lumière bleue, anti-reflet, photochromique).

---

## 📁 Structure du projet

```
optivision/
├── public/
│   └── index.html
├── src/
│   ├── assets/
│   │   └── logo.webp               ← Copiez votre logo ici
│   │
│   ├── styles/
│   │   └── global.css              ← Variables CSS globales + styles de base
│   │
│   ├── data/
│   │   └── products.js             ← Données produits + options de verres
│   │
│   ├── components/
│   │   ├── Navbar/
│   │   │   ├── Navbar.jsx
│   │   │   └── Navbar.module.css
│   │   ├── Footer/
│   │   │   ├── Footer.jsx
│   │   │   └── Footer.module.css
│   │   ├── ProductCard/
│   │   │   ├── ProductCard.jsx
│   │   │   └── ProductCard.module.css
│   │   ├── ProductModal/
│   │   │   ├── ProductModal.jsx
│   │   │   └── ProductModal.module.css
│   │   ├── CartSidebar/
│   │   │   ├── CartSidebar.jsx
│   │   │   └── CartSidebar.module.css
│   │   └── PaymentModal/
│   │       ├── PaymentModal.jsx
│   │       └── PaymentModal.module.css
│   │
│   ├── pages/
│   │   ├── HomePage/
│   │   │   ├── HomePage.jsx
│   │   │   └── HomePage.module.css
│   │   ├── BoutiquePage/
│   │   │   ├── BoutiquePage.jsx
│   │   │   └── BoutiquePage.module.css
│   │   └── ContactPage/
│   │       ├── ContactPage.jsx
│   │       └── ContactPage.module.css
│   │
│   ├── App.jsx                     ← Router principal + state global
│   └── index.js                    ← Point d'entrée React
│
└── package.json
```

---

## 🚀 Installation & Lancement

```bash
# 1. Installer les dépendances
npm install

# 2. Ajouter le logo
cp /chemin/vers/logo.webp src/assets/logo.webp

# 3. Lancer en développement
npm start

# 4. Build production
npm run build
```

---

## 🗺️ Pages

| Page       | Route   | Description                                      |
|------------|---------|--------------------------------------------------|
| Accueil    | `home`  | Hero, features, stats, témoignages, CTA          |
| Boutique   | `boutique` | 3 catégories × 4 produits, sélection de verre |
| Contact    | `contact` | Formulaire de contact + infos                  |

---

## 🛒 Flux d'achat

1. **Boutique** → choisir une catégorie (Homme / Femme / Enfants)
2. **ProductCard** → cliquer sur une lunette
3. **ProductModal** → choisir le traitement :
   - 💙 Anti-Lumière Bleue (+150 DH)
   - ✨ Anti-Reflet (+120 DH)
   - 🌓 Photochromique (+220 DH)
4. **CartSidebar** → revoir le panier, supprimer des articles
5. **PaymentModal** → 2 étapes :
   - Étape 1 : Informations personnelles + adresse
   - Étape 2 : Paiement par carte (Visa / Mastercard / CMI)
6. ✅ Confirmation de commande

---

## 🎨 Design System

- **Couleurs** : Blue `#1A6DC8`, Green `#2DAB6F`, Charcoal `#2C2C2C`
- **Fonts** : Playfair Display (titres) + DM Sans (corps)
- **CSS Modules** : chaque composant a son propre `.module.css`
- **Variables** : définies dans `src/styles/global.css`

---

## ✏️ Personnalisation

Pour modifier les produits, éditez `src/data/products.js`.  
Pour modifier les prix des verres, éditez `LENS_OPTIONS` dans le même fichier.

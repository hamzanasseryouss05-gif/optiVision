import React, { useState } from 'react';
import Navbar       from './components/Navbar/Navbar';
import Footer       from './components/Footer/Footer';
import CartSidebar  from './components/CartSidebar/CartSidebar';
import PaymentModal from './components/PaymentModal/PaymentModal';
import SocialFloat  from './components/SocialFloat/SocialFloat';
import HomePage     from './pages/HomePage/HomePage';
import BoutiquePage from './pages/BoutiquePage/BoutiquePage';
import ContactPage  from './pages/ContactPage/ContactPage';
import './styles/global.css';

export default function App() {
  const [page, setPage]       = useState('home');
  const [cart, setCart]       = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [payOpen,  setPayOpen]  = useState(false);

  const cartTotal = cart.reduce((sum, item) => sum + item.total, 0);

  const navigate = (p) => {
    setPage(p);
    setCartOpen(false);
  };

  const handleRemoveFromCart = (index) => {
    setCart((prev) => prev.filter((_, i) => i !== index));
  };

  const handleCheckout = () => {
    setCartOpen(false);
    setPayOpen(true);
  };

  const handlePaymentSuccess = () => {
    setPayOpen(false);
    setCart([]);
    navigate('home');
  };

  return (
    <div style={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
      {/* ── Navbar ── */}
      <Navbar
        page={page}
        setPage={navigate}
        cartCount={cart.length}
        openCart={() => setCartOpen(true)}
      />

      {/* ── Pages ── */}
      <main style={{ flex: 1 }}>
        {page === 'home'     && <HomePage     setPage={navigate} />}
        {page === 'boutique' && <BoutiquePage setCart={setCart}  />}
        {page === 'contact'  && <ContactPage  />}
      </main>

      {/* ── Footer ── */}
      <Footer setPage={navigate} />

      {/* ── Cart Sidebar ── */}
      {cartOpen && (
        <CartSidebar
          cart={cart}
          onClose={() => setCartOpen(false)}
          onRemove={handleRemoveFromCart}
          onCheckout={handleCheckout}
        />
      )}

      {/* ── Payment Modal ── */}
      {payOpen && (
        <PaymentModal
          total={cartTotal}
          onClose={() => setPayOpen(false)}
          onSuccess={handlePaymentSuccess}
        />
      )}

      {/* ── Social Float Button ── */}
      <SocialFloat />
    </div>
  );
}

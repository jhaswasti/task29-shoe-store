import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from '../components/Navbar';
import { useCart } from '../context/CartContext';

export default function PaymentPage() {
  const { cartItems, total } = useCart();
  const navigate = useNavigate();

  const [paymentMethod, setPaymentMethod] = useState('card');
  const [cardNumber, setCardNumber] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  const handleConfirm = (e) => {
    e.preventDefault();
    alert(
      `Payment of $${total.toFixed(2)} confirmed via ${
        paymentMethod === 'card' ? 'Credit Card' : 'Cash on Delivery'
      }!`
    );
  };

  return (
    <div className="page">
      <Navbar />

      <main className="payment-layout">
        <section className="payment-form-box">
          <div className="payment-methods">
            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="cod"
                checked={paymentMethod === 'cod'}
                onChange={() => setPaymentMethod('cod')}
              />
              Cash on Delivery
            </label>

            <label>
              <input
                type="radio"
                name="paymentMethod"
                value="card"
                checked={paymentMethod === 'card'}
                onChange={() => setPaymentMethod('card')}
              />
              Credit Card
            </label>
          </div>

          <form onSubmit={handleConfirm} className="payment-form">
            {paymentMethod === 'card' && (
              <>
                <label>
                  Enter your card number:
                  <input
                    type="text"
                    placeholder="Card Number"
                    required
                    value={cardNumber}
                    onChange={(e) => setCardNumber(e.target.value)}
                  />
                </label>

                <label>
                  Enter your card's expiry date:
                  <input
                    type="text"
                    placeholder="Expiry Date"
                    required
                    value={expiry}
                    onChange={(e) => setExpiry(e.target.value)}
                  />
                </label>

                <label>
                  Enter your CVV number:
                  <input
                    type="text"
                    placeholder="CVV"
                    required
                    value={cvv}
                    onChange={(e) => setCvv(e.target.value)}
                  />
                </label>
              </>
            )}

            <button
              type="submit"
              className="primary-btn"
              disabled={cartItems.length === 0}
            >
              Confirm Payment
            </button>
          </form>
        </section>

        <aside className="cart-box">
          <h3>Cart</h3>

          {cartItems.length === 0 ? (
            <p className="empty-cart">Your cart is empty.</p>
          ) : (
            <div className="cart-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-row">
                  <img src={item.image} alt={item.name} />
                  <div className="cart-info">
                    <p className="cart-name">{item.name}</p>
                    <p className="cart-price">
                      ${item.price} x {item.quantity}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          )}

          <p className="cart-total">Total: ${total.toFixed(2)}</p>

          <button
            type="button"
            className="primary-btn"
            onClick={() => navigate('/')}
          >
            Go back to Shopping
          </button>
        </aside>
      </main>
    </div>
  );
}
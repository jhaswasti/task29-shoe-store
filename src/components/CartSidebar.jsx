import { useNavigate } from 'react-router-dom';
import { useCart } from '../context/CartContext';

export default function CartSidebar() {
  const { cartItems, changeQuantity, total } = useCart();
  const navigate = useNavigate();

  return (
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
                <p className="cart-price">${item.price}</p>
                <div className="qty-controls">
                  <button type="button" onClick={() => changeQuantity(item.id, -1)}>
                    -
                  </button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => changeQuantity(item.id, 1)}>
                    +
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      <p className="cart-total">Total: ${total.toFixed(2)}</p>

      <button
        type="button"
        className="primary-btn"
        disabled={cartItems.length === 0}
        onClick={() => navigate('/payment')}
      >
        Proceed To Payment
      </button>
    </aside>
  );
}
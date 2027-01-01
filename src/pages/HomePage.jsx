import Navbar from '../components/Navbar';
import CartSidebar from '../components/CartSidebar';
import { SHOES } from '../data/shoes';
import { useCart } from '../context/CartContext';

export default function HomePage() {
  const { addToCart } = useCart();

  return (
    <div className="page">
      <Navbar />

      <main className="store-layout" id="categories">
        <section className="products-grid">
          {SHOES.map((shoe) => (
            <div key={shoe.id} className="product-card">
              <img src={shoe.image} alt={shoe.name} />
              <h4>{shoe.name}</h4>
              <p>${shoe.price}</p>
              <button type="button" onClick={() => addToCart(shoe)}>
                Add to Cart
              </button>
            </div>
          ))}
        </section>

        <CartSidebar />
      </main>

      <footer className="about-section" id="about">
        <h4>About Us</h4>
        <p>React Context API shoe store demo for Task 28.</p>
      </footer>
    </div>
  );
}
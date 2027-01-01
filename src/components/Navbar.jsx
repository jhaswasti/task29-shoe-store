import { Link } from 'react-router-dom';

export default function Navbar() {
  return (
    <header className="navbar">
      <div className="nav-logo">ShoeStore</div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <a href="#categories">Categories</a>
        <a href="#about">About Us</a>
      </nav>
    </header>
  );
}
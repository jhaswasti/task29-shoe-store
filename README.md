# React Shoe Store — Context API & Payment Flow

An e-commerce shoe store built with React and Context API, featuring a product catalog, a sticky shopping cart sidebar, and a checkout/payment page supporting both Cash on Delivery and Credit Card flows.

## Features
- **Product Catalog:** Displays shoe listings with local image assets from `public/shoes/`, prices, and "Add to Cart" actions.
- **Shopping Cart (Context API):** Shared cart state across pages with item quantity updates, live total calculation, and a sticky scrollable sidebar.
- **Payment Page:** Accessible via "Proceed to Payment", showing cart items and total from Context API, an option to return to shopping, Cash on Delivery confirmation, and a Credit Card details form.

## Project Structure
```text
task29/
├── public/
│   └── shoes/          # Product images (.jpg, .webp, .jfif)
├── src/
│   ├── components/     # Reusable UI components (Navbar, CartSidebar, etc.)
│   ├── context/        # Context API state management (CartContext.jsx)
│   ├── data/           # Shoe catalog data (shoes.js)
│   ├── pages/          # Route views (HomePage.jsx, PaymentPage.jsx)
│   └── App.css         # Layout and sticky sidebar styling
└── package.json
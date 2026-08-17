# 🌿 Paradise Nursery - Shopping Application (`e-plantShopping`)

Welcome to **Paradise Nursery**, an online e-commerce shopping application designed for houseplant enthusiasts. Paradise Nursery offers a curated selection of air-purifying, aromatic, and medicinal plants with an elegant, responsive user interface and seamless Redux Toolkit state management.

---

## 🚀 Features

- **Landing Page**: Visually engaging welcome page featuring Paradise Nursery branding, tagline, introduction, background aesthetic, and an interactive "Get Started" call-to-action button.
- **Botanical Category Breakdown**: Minimum of three plant categories:
  1. 🍃 **Air Purifying Plants** (Snake Plant, Spider Plant, Peace Lily, Boston Fern, Rubber Plant, Aloe Vera)
  2. 🌸 **Aromatic Plants** (Lavender, Jasmine, Rosemary, Mint, Eucalyptus, Gardenia)
  3. 🌱 **Medicinal Plants** (Calendula, Chamomile, Peppermint, Lemon Balm, Echinacea, Thyme)
- **Interactive Product Cards**: Detailed cards featuring plant images, names, descriptions, pricing, and dynamic "Add to Cart" / "Added to Cart" state toggles.
- **Real-Time Shopping Cart**:
  - **Dynamic Navigation Badge**: Displays total quantity of items currently in the cart in the navbar.
  - **Cart Summary**: Real-time calculation of total cart cost and total items.
  - **Item Management**: Adjust quantities (`+` / `-`) or delete items directly from the cart view.
  - **Individual Subtotals**: Displays unit price and subtotal for each plant type.
- **Seamless Navigation**:
  - Toggle between Landing Page, Product List, Cart Page, and About Us overlay effortlessly.
  - "Continue Shopping" button to return to plant browsing from the cart.
  - "Checkout" modal confirmation flow.

---

## 🛠️ Project Structure & Submissions

This project adheres to the Coursera / IBM React Final Project requirements for `e-plantShopping`:

```
React-final-proj/
├── public/
├── src/
│   ├── AboutUs.jsx       # Paradise Nursery story and mission component
│   ├── App.css           # Custom CSS design system with green botanical palette
│   ├── App.jsx           # Main application shell & landing page controller
│   ├── CartItem.jsx      # Shopping cart view component with quantity controls
│   ├── CartSlice.jsx     # Redux Toolkit slice managing cart state
│   ├── ProductList.jsx   # Product listing component with categories & plant cards
│   ├── store.js          # Redux store configuration
│   └── main.jsx          # Application entry point with Redux Provider
├── index.html            # Application HTML shell
├── package.json          # Project dependencies & scripts
└── README.md             # Project documentation
```

### Key Evaluated Files

- [`src/README.md`](./README.md)
- [`src/AboutUs.jsx`](./src/AboutUs.jsx)
- [`src/App.css`](./src/App.css)
- [`src/App.jsx`](./src/App.jsx)
- [`src/CartSlice.jsx`](./src/CartSlice.jsx)
- [`src/ProductList.jsx`](./src/ProductList.jsx)
- [`src/CartItem.jsx`](./src/CartItem.jsx)

---

## 💻 Tech Stack

- **Frontend Library**: React 19
- **State Management**: Redux Toolkit (`@reduxjs/toolkit` & `react-redux`)
- **Build Tool**: Vite
- **Styling**: Modern CSS3 (CSS Variables, Flexbox/Grid, Glassmorphism, Animations)

---

## ⚡ Getting Started Locally

1. **Clone the repository**:
   ```bash
   git clone https://github.com/<your-username>/e-plantShopping.git
   cd e-plantShopping
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

3. **Start development server**:
   ```bash
   npm run dev
   ```

4. **Build for production**:
   ```bash
   npm run build
   ```

---

## 📜 Redux Slice Specification (`CartSlice.jsx`)

- **State**: `items` array holding `{ name, image, description, cost, quantity }`.
- **Actions**:
  - `addItem`: Adds plant to cart or increments quantity if already added.
  - `removeItem`: Removes plant from cart by name.
  - `updateQuantity`: Updates quantity of specific plant item.

---

## 🌿 License

This project is licensed under the MIT License.

import React, { useState } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { addItem } from './CartSlice';
import CartItem from './CartItem';
import AboutUs from './AboutUs';
import './App.css';

function ProductList({ onReturnHome }) {
  const [showCart, setShowCart] = useState(false);
  const [showAbout, setShowAbout] = useState(false);
  const dispatch = useDispatch();
  const cartItems = useSelector(state => state.cart.items);

  // Total quantity of items in cart for the navbar badge
  const totalCartQuantity = cartItems.reduce((total, item) => total + item.quantity, 0);

  const plantsArray = [
    {
      category: "Air Purifying Plants",
      plants: [
        {
          name: "Snake Plant",
          image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bac?auto=format&fit=crop&w=600&q=80",
          description: "Produces oxygen at night, purifying indoor toxins and requiring minimal care.",
          cost: "$15"
        },
        {
          name: "Spider Plant",
          image: "https://images.unsplash.com/photo-1572688484438-313a6e50c333?auto=format&fit=crop&w=600&q=80",
          description: "Filters formaldehyde and xylene from indoor air while producing baby plantlets.",
          cost: "$12"
        },
        {
          name: "Peace Lily",
          image: "https://images.unsplash.com/photo-1593691509543-c55fb32e7355?auto=format&fit=crop&w=600&q=80",
          description: "Removes mold spores and airborne toxins with lush green leaves and white blooms.",
          cost: "$18"
        },
        {
          name: "Boston Fern",
          image: "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?auto=format&fit=crop&w=600&q=80",
          description: "Natural air humidifier that adds vibrant feathery green texture to rooms.",
          cost: "$16"
        },
        {
          name: "Rubber Plant",
          image: "https://images.unsplash.com/photo-1520412099551-62b6bafeb5bb?auto=format&fit=crop&w=600&q=80",
          description: "Glossy broad leaves absorb pollutants and purify indoor air effortlessly.",
          cost: "$20"
        },
        {
          name: "Aloe Vera",
          image: "https://images.unsplash.com/photo-1596547609652-9cf5d8d76921?auto=format&fit=crop&w=600&q=80",
          description: "Cleans air of benzene and aldehyde while offering soothing skin healing gel.",
          cost: "$14"
        }
      ]
    },
    {
      category: "Aromatic Plants",
      plants: [
        {
          name: "Lavender",
          image: "https://images.unsplash.com/photo-1528183429752-a97d0bf99b5a?auto=format&fit=crop&w=600&q=80",
          description: "Calming floral aroma that reduces stress, eases anxiety, and promotes restful sleep.",
          cost: "$18"
        },
        {
          name: "Jasmine",
          image: "https://images.unsplash.com/photo-1563241527-3004b7be0ffd?auto=format&fit=crop&w=600&q=80",
          description: "Sweet intoxicating fragrance that uplifts mood and fills living spaces with scent.",
          cost: "$22"
        },
        {
          name: "Rosemary",
          image: "https://images.unsplash.com/photo-1515586000433-45406d8e6662?auto=format&fit=crop&w=600&q=80",
          description: "Pine-like herbal fragrance that sharpens focus and enhances culinary creations.",
          cost: "$15"
        },
        {
          name: "Mint",
          image: "https://images.unsplash.com/photo-1628556270448-4d4e4148e1b1?auto=format&fit=crop&w=600&q=80",
          description: "Invigorating fresh scent that repels pests and freshens indoor air naturally.",
          cost: "$10"
        },
        {
          name: "Eucalyptus",
          image: "https://images.unsplash.com/photo-1518531933037-91b2f5f229cc?auto=format&fit=crop&w=600&q=80",
          description: "Refreshing menthol aroma that opens airways and creates a spa-like atmosphere.",
          cost: "$20"
        },
        {
          name: "Gardenia",
          image: "https://images.unsplash.com/photo-1508610048659-a06b669e3321?auto=format&fit=crop&w=600&q=80",
          description: "Rich velvety scent with brilliant white blossoms, a classic luxury aromatic.",
          cost: "$25"
        }
      ]
    },
    {
      category: "Medicinal Plants",
      plants: [
        {
          name: "Calendula",
          image: "https://images.unsplash.com/photo-1568605117036-5fe5e7bab0b7?auto=format&fit=crop&w=600&q=80",
          description: "Vibrant golden blossoms known for soothing skin irritation and healing properties.",
          cost: "$12"
        },
        {
          name: "Chamomile",
          image: "https://images.unsplash.com/photo-1587593810167-a84920ea0781?auto=format&fit=crop&w=600&q=80",
          description: "Delicate daisy-like flowers used for brewing relaxing, anti-inflammatory teas.",
          cost: "$15"
        },
        {
          name: "Peppermint",
          image: "https://images.unsplash.com/photo-1603653376410-a29972c960c4?auto=format&fit=crop&w=600&q=80",
          description: "Contains soothing menthol that aids digestion and relieves tension headaches.",
          cost: "$11"
        },
        {
          name: "Lemon Balm",
          image: "https://images.unsplash.com/photo-1615485290382-441e4d049cb5?auto=format&fit=crop&w=600&q=80",
          description: "Citrus-scented leaf used in traditional herbal medicine to calm nerves and boost mood.",
          cost: "$13"
        },
        {
          name: "Echinacea",
          image: "https://images.unsplash.com/photo-1566832697529-65f60e909564?auto=format&fit=crop&w=600&q=80",
          description: "Purple coneflower famous for immune system support and cold symptom relief.",
          cost: "$16"
        },
        {
          name: "Thyme",
          image: "https://images.unsplash.com/photo-1599940824399-b87987ceb72a?auto=format&fit=crop&w=600&q=80",
          description: "Rich in thymol, a powerful antimicrobial compound that supports respiratory health.",
          cost: "$12"
        }
      ]
    }
  ];

  const handleAddToCart = (plant) => {
    dispatch(addItem(plant));
  };

  const isPlantInCart = (plantName) => {
    return cartItems.some(item => item.name === plantName);
  };

  const handleContinueShopping = () => {
    setShowCart(false);
    setShowAbout(false);
  };

  return (
    <div className="product-list-page">
      {/* Navigation Header */}
      <nav className="navbar">
        <div className="navbar-brand" onClick={() => { setShowCart(false); setShowAbout(false); }}>
          <div className="brand-logo">🌿</div>
          <div className="brand-text">
            <h1>Paradise Nursery</h1>
            <p className="brand-tagline">Where Green Meets Serenity</p>
          </div>
        </div>

        <div className="navbar-links">
          <button 
            className={`nav-link-btn ${!showCart && !showAbout ? 'active' : ''}`}
            onClick={() => { setShowCart(false); setShowAbout(false); }}
          >
            Plants Collection
          </button>
          <button 
            className={`nav-link-btn ${showAbout ? 'active' : ''}`}
            onClick={() => { setShowAbout(true); setShowCart(false); }}
          >
            About Us
          </button>
          {onReturnHome && (
            <button className="nav-link-btn" onClick={onReturnHome}>
              Landing Page
            </button>
          )}
          <div className="cart-nav-item" onClick={() => { setShowCart(true); setShowAbout(false); }}>
            <div className="cart-icon-wrapper">
              <svg className="cart-svg-icon" viewBox="0 0 24 24" width="28" height="28" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z"></path>
                <line x1="3" y1="6" x2="21" y2="6"></line>
                <path d="M16 10a4 4 0 0 1-8 0"></path>
              </svg>
              <span className="cart-badge">{totalCartQuantity}</span>
            </div>
          </div>
        </div>
      </nav>

      {/* Main Content Render */}
      {showCart ? (
        <CartItem onContinueShopping={handleContinueShopping} />
      ) : showAbout ? (
        <AboutUs onGetStarted={() => { setShowAbout(false); setShowCart(false); }} />
      ) : (
        <main className="product-grid-container">
          <div className="product-hero-banner">
            <h2>Our Botanical Sanctuary</h2>
            <p>Hand-picked healthy houseplants carefully packaged and delivered directly to your doorstep.</p>
          </div>

          {plantsArray.map((categoryObj) => (
            <section className="plant-category-section" key={categoryObj.category}>
              <h2 className="category-title">
                <span className="category-leaf">🌱</span> {categoryObj.category}
              </h2>
              <div className="plants-grid">
                {categoryObj.plants.map((plant) => {
                  const added = isPlantInCart(plant.name);
                  return (
                    <div className="product-card" key={plant.name}>
                      <div className="product-image-wrapper">
                        <img src={plant.image} alt={plant.name} className="product-image" />
                        <span className="product-cost-badge">{plant.cost}</span>
                      </div>
                      <div className="product-details">
                        <h3 className="product-name">{plant.name}</h3>
                        <p className="product-description">{plant.description}</p>
                        <button
                          className={`add-to-cart-btn ${added ? 'added' : ''}`}
                          disabled={added}
                          onClick={() => handleAddToCart(plant)}
                        >
                          {added ? '✓ Added to Cart' : 'Add to Cart'}
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </section>
          ))}
        </main>
      )}
    </div>
  );
}

export default ProductList;

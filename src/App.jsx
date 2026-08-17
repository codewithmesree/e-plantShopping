import React, { useState } from 'react';
import ProductList from './ProductList';
import AboutUs from './AboutUs';
import './App.css';

function App() {
  const [showProductList, setShowProductList] = useState(false);

  const handleGetStarted = () => {
    setShowProductList(true);
  };

  return (
    <div className="app-root">
      {!showProductList ? (
        <div className="landing-page">
          <div className="landing-overlay">
            <header className="landing-header">
              <div className="landing-logo">
                <span className="logo-icon">🌿</span>
                <span className="logo-title">Paradise Nursery</span>
              </div>
            </header>

            <main className="landing-content">
              <div className="landing-text-card">
                <h1 className="landing-headline">Welcome to Paradise Nursery</h1>
                <div className="divider-line"></div>
                <p className="landing-subtitle">Where Green Meets Serenity & Vitality</p>
                <p className="landing-intro">
                  Elevate your living space with our premium selection of air-purifying, aromatic, and medicinal houseplants. 
                  Cultivated with care and delivered with passion.
                </p>

                <div className="landing-cta-wrapper">
                  <button className="get-started-btn" onClick={handleGetStarted}>
                    Get Started 🌿
                  </button>
                </div>
              </div>

              <div className="landing-about-section">
                <AboutUs onGetStarted={handleGetStarted} />
              </div>
            </main>
          </div>
        </div>
      ) : (
        <ProductList onReturnHome={() => setShowProductList(false)} />
      )}
    </div>
  );
}

export default App;

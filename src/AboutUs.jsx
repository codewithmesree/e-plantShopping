import React from 'react';
import './App.css';

function AboutUs({ onGetStarted }) {
  return (
    <div className="about-us-container">
      <div className="about-us-content">
        <h2 className="about-us-title">Welcome to Paradise Nursery</h2>
        <p className="about-us-tagline">Where Greenery Meets Serenity & Vitality</p>
        <p className="about-us-description">
          At Paradise Nursery, we believe that bringing nature indoors transforms living spaces into tranquil sanctuaries. 
          Founded with a deep passion for horticulture and wellness, our nursery offers a hand-curated collection of top-quality houseplants, 
          from air-purifying foliage to aromatic herbs and medicinal flora.
        </p>

        <div className="about-us-features">
          <div className="feature-card">
            <div className="feature-icon">🌿</div>
            <h3>Air Purifying</h3>
            <p>Naturally remove toxins and enrich your home with clean oxygen.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌸</div>
            <h3>Aromatic Delight</h3>
            <p>Infuse your surroundings with calming, natural plant scents.</p>
          </div>
          <div className="feature-card">
            <div className="feature-icon">🌱</div>
            <h3>Medicinal Power</h3>
            <p>Discover nature's ancient remedies cultivated for modern wellness.</p>
          </div>
        </div>

        <p className="about-us-footnote">
          Our team of plant care specialists meticulously nurtures each specimen to ensure it arrives at your doorstep healthy, vibrant, and ready to thrive.
        </p>

        {onGetStarted && (
          <button className="get-started-btn" onClick={onGetStarted}>
            Explore Our Collection
          </button>
        )}
      </div>
    </div>
  );
}

export default AboutUs;

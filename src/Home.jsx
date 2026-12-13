
import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home-container">

     

      {/* Welcome Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1>Freshness Delivered <br />
            <span>To Your Doorstep!</span>
          </h1>

          <p>
            Shop fresh vegetables and quality raw meat
            at affordable prices.
          </p>

          <Link to="/veg" className="hero-btn">
            Explore Products
          </Link>
        </div>
      </section>

      {/* Categories */}
      <section className="category-section">

        <h2>Shop By Categories</h2>
        <p className="category-subtitle">
          Choose your favourite category
        </p>

        <div className="category-container">

          {/* Vegetables */}
          <div className="category-card vegetables">

            <img
              src="https://images.unsplash.com/photo-1540420773420-3366772f4999?w=800"
              alt="Fresh vegetables"
            />

            <div className="category-info">
              <h2>Fresh Vegetables 🥦</h2>
              <p>
                Farm fresh vegetables delivered
                directly to your home.
              </p>

              <Link to="/veg" className="shop-btn">
                Shop Vegetables →
              </Link>
            </div>

          </div>

          {/* Raw Meat */}
          <div className="category-card meat">

            <img
              src="https://images.unsplash.com/photo-1607623814075-e51df1bdc82f?w=800"
              alt="Fresh raw meat"
            />

            <div className="category-info">
              <h2>Fresh Raw Meat 🍗</h2>
              <p>
                Quality chicken, mutton and meat
                products for your kitchen.
              </p>

              <Link to="/nonveg" className="shop-btn">
                Shop Raw Meat →
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Features */}
      <section className="features">

        <div>
          <h3>🚚</h3>
          <h4>Fast Delivery</h4>
          <p>Quick doorstep delivery</p>
        </div>

        <div>
          <h3>🌿</h3>
          <h4>Fresh Products</h4>
          <p>Freshness you can trust</p>
        </div>

        <div>
          <h3>💰</h3>
          <h4>Best Prices</h4>
          <p>Affordable daily shopping</p>
        </div>

      </section>

      {/* Footer */}
      <footer className="home-footer">
        <h3>Freshora</h3>
        <p>Fresh Food, Happy Life!</p>
        <p>© 2026 Freshora. All Rights Reserved.</p>
      </footer>

    </div>
  );
}

export default Home;

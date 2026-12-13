import React from 'react';
import './AboutUs.css';

function AboutUs() {
  return (
    <div className="about-page">

      {/* Hero Section */}
      <section className="about-banner">
        <div className="banner-content">
          <span className="banner-label">ABOUT US</span>

          <h1>
            Your Everyday Essentials,
            <span> Delivered Fast! 🛒</span>
          </h1>

          <p>
            We make grocery shopping simple, convenient and affordable.
            From fresh vegetables to daily essentials, everything you
            need is just a few clicks away.
          </p>

          <button className="shop-now-btn">
            Start Shopping →
          </button>
        </div>

        <div className="banner-icon">
          🛍️
        </div>
      </section>

      {/* Who We Are */}
      <section className="about-info">
        <h2>Who We Are</h2>

        <p>
          We are an online grocery shopping platform designed to make
          your everyday shopping easier. Our platform provides a wide
          range of products including fresh vegetables, fruits,
          raw meat and daily household essentials.
        </p>
      </section>

      {/* Features */}
      <section className="about-features">

        <h2>Why Choose Us?</h2>

        <div className="features-grid">

          <div className="about-card">
            <div className="about-icon">🥬</div>
            <h3>Fresh Products</h3>
            <p>Quality and fresh groceries for your everyday needs.</p>
          </div>

          <div className="about-card">
            <div className="about-icon">⚡</div>
            <h3>Quick Delivery</h3>
            <p>Get your daily essentials delivered quickly.</p>
          </div>

          <div className="about-card">
            <div className="about-icon">💰</div>
            <h3>Best Prices</h3>
            <p>Shop your favourite products at affordable prices.</p>
          </div>

          <div className="about-card">
            <div className="about-icon">🛒</div>
            <h3>Easy Shopping</h3>
            <p>Simple and convenient online grocery shopping.</p>
          </div>

        </div>
      </section>

      {/* Mission */}
      <section className="about-mission">
        <h2>Our Mission 💚</h2>

        <p>
          Our mission is to make everyday shopping faster,
          easier and more accessible by bringing all your
          essential products together on one platform.
        </p>
      </section>

      {/* Bottom Section */}
      <section className="about-bottom">
        <h2>Everything You Need, All in One Place!</h2>
        <p>Shop Smart. Save Time. Live Better.</p>
      </section>

    </div>
  );
}

export default AboutUs;
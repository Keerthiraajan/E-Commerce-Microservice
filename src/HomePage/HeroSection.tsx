import React from "react";
import "../css/HeroSection.css";
import Navbar from "../components/navbar/Navbar";

const HeroSection = () => {
  return (
    <section className="hero">
      
      <div className="hero-wrap">
        <div className="hero-left">
          <div className="hero-badge">
            <span className="hero-badge-dot" />
            New arrivals this week
          </div>

          <h1 className="hero-title">
            Discover <span className="hero-title-accent">Top Deals</span>
            <br />on Every Category
          </h1>

          <p className="hero-sub">
            Electronics, fashion, home essentials — curated picks updated daily, just for you.
          </p>

          <div className="hero-btns">
            <button className="btn-primary">Shop Now</button>
            <button className="btn-outline">Explore Deals</button>
          </div>

          <div className="hero-stats">
            <div className="stat">
              <span className="stat-num">12k+</span>
              <span className="stat-label">Products</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">4.8★</span>
              <span className="stat-label">Avg rating</span>
            </div>
            <div className="stat-divider" />
            <div className="stat">
              <span className="stat-num">Free</span>
              <span className="stat-label">Shipping</span>
            </div>
          </div>
        </div>

        <div className="hero-right">
          <div className="float-card float-card-tl">
            <div className="fc-icon">
              <svg viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 3h10l-1.5 7H4.5L3 3z" stroke="#185FA5" strokeWidth="1.2" strokeLinejoin="round" />
                <circle cx="5.5" cy="13" r="1" fill="#185FA5" />
                <circle cx="11" cy="13" r="1" fill="#185FA5" />
              </svg>
            </div>
            <div>
              <div className="fc-label">Today's orders</div>
              <div className="fc-val">1,284 placed</div>
            </div>
          </div>

          <div className="img-frame">
            <img
              src="https://images.unsplash.com/photo-1607082349566-187342175e2f?w=600&q=80"
              alt="shopping"
            />
          </div>

          <div className="float-card float-card-br">
            <div className="avatars">
              <div className="av">AK</div>
              <div className="av">BR</div>
              <div className="av">+9</div>
            </div>
            <div>
              <div className="fc-label">Happy shoppers</div>
              <div className="fc-val">38k reviews</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;
"use client";

import { useState } from "react";

const basePath = process.env.NODE_ENV === "production" ? "/jean-supply-usa" : "";

const products = [
  {
    name: "The 501 Original",
    fit: "Straight Leg",
    price: "$89",
    image: "/denim-blue.svg",
    category: "JEANS",
  },
  {
    name: "The Relaxed",
    fit: "Relaxed Taper",
    price: "$98",
    image: "/denim-black.svg",
    category: "JEANS",
  },
  {
    name: "The Wide Leg",
    fit: "Wide Leg",
    price: "$104",
    image: "/denim-wide.svg",
    category: "JEANS",
  },
  {
    name: "The Work Jacket",
    fit: "Washed Indigo",
    price: "$128",
    image: "/jacket-indigo.svg",
    category: "JACKETS",
  },
  {
    name: "The Crop Jacket",
    fit: "Faded Black",
    price: "$118",
    image: "/jacket-black.svg",
    category: "JACKETS",
  },
  {
    name: "The Field Jacket",
    fit: "Natural Canvas",
    price: "$136",
    image: "/jacket-canvas.svg",
    category: "JACKETS",
  },
];

function BagIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 8h14l-1 12H6L5 8Z" />
      <path d="M9 9V6a3 3 0 0 1 6 0v3" />
    </svg>
  );
}

function SearchIcon() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <circle cx="11" cy="11" r="6" />
      <path d="m16 16 4 4" />
    </svg>
  );
}

export default function Home() {
  const [cartCount, setCartCount] = useState(0);
  const [menuOpen, setMenuOpen] = useState(false);
  const [category, setCategory] = useState("ALL");
  const filteredProducts =
    category === "ALL"
      ? products
      : products.filter((product) => product.category === category);

  return (
    <main>
      <div className="announcement">FREE SHIPPING ON ORDERS OVER $150</div>

      <nav className="nav" aria-label="Main navigation">
        <button
          className="menu-button"
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((open) => !open)}
        >
          <span />
          <span />
        </button>

        <div className="nav-links nav-links-left">
          <a href="#shop">Shop</a>
          <a href="#new-arrivals">New Arrivals</a>
          <a href="#about">About Gabriel</a>
        </div>

        <a className="brand" href={`${basePath}/`} aria-label="Jean Supply home">
          JEAN <em>SUPPLY</em>
          <span>EST. 1986 · USA</span>
        </a>

        <div className="nav-actions">
          <button className="icon-button" aria-label="Search">
            <SearchIcon />
          </button>
          <button className="bag-button" aria-label={`Shopping bag with ${cartCount} items`}>
            <BagIcon />
            <span>{cartCount}</span>
          </button>
        </div>

        {menuOpen && (
          <div className="mobile-menu">
            <a href="#shop" onClick={() => setMenuOpen(false)}>Shop</a>
            <a href="#new-arrivals" onClick={() => setMenuOpen(false)}>New Arrivals</a>
            <a href="#about" onClick={() => setMenuOpen(false)}>About Gabriel</a>
          </div>
        )}
      </nav>

      <section className="hero" id="new-arrivals">
        <div className="hero-copy">
          <p className="eyebrow">AMERICAN MADE DENIM</p>
          <h1>Wear your<br />own story.</h1>
          <p className="hero-description">
            Premium denim, honest construction, and a fit that gets better with every wear.
          </p>
          <a className="primary-button" href="#shop">
            SHOP THE COLLECTION
            <span aria-hidden="true">→</span>
          </a>
        </div>
        <div
          className="hero-image"
          role="img"
          aria-label="Model wearing classic jeans"
          style={{
            backgroundImage: `linear-gradient(90deg, rgba(12,24,49,.06), transparent 30%), url("${basePath}/hero-denim.svg")`,
          }}
        >
          <div className="hero-stamp">
            <span>100%</span>
            <small>COTTON<br />DENIM</small>
          </div>
        </div>
      </section>

      <section className="ticker" aria-label="Brand values">
        <span>RAW DENIM</span>
        <b>✦</b>
        <span>MADE IN THE USA</span>
        <b>✦</b>
        <span>LIFETIME REPAIR</span>
        <b>✦</b>
        <span>HONEST GOODS</span>
      </section>

      <section className="shop-section" id="shop">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THE EVERYDAY ROTATION</p>
            <h2>Shop the Collection</h2>
          </div>
          <div className="category-tabs" aria-label="Product categories">
            {["ALL", "JEANS", "JACKETS"].map((item) => (
              <button
                className={category === item ? "active" : ""}
                key={item}
                onClick={() => setCategory(item)}
              >
                {item}
              </button>
            ))}
          </div>
        </div>

        <div className="product-grid">
          {filteredProducts.map((product, index) => (
            <article className="product-card" key={product.name}>
              <div className="product-image-wrap">
                <img src={`${basePath}${product.image}`} alt={product.name} />
                {index === 0 && <span className="badge">BEST SELLER</span>}
                <button
                  className="quick-add"
                  onClick={() => setCartCount((count) => count + 1)}
                  aria-label={`Quick add ${product.name} to bag`}
                >
                  Quick Add
                </button>
              </div>
              <div className="product-info">
                <div>
                  <h3>{product.name}</h3>
                  <p>{product.fit}</p>
                </div>
                <strong>{product.price}</strong>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="story" id="story">
        <div
          className="story-image"
          role="img"
          aria-label="Denim jacket detail"
          style={{ backgroundImage: `url("${basePath}/story-denim.svg")` }}
        />
        <div className="story-copy">
          <p className="eyebrow">THE JEAN SUPPLY STANDARD</p>
          <h2>Good clothes.<br />No shortcuts.</h2>
          <p>
            We started with a simple idea: make the jeans worth keeping. Cut in the USA
            from heavyweight American cotton, each pair is designed to break in beautifully
            and stand up to real life.
          </p>
          <a href="#story">READ OUR STORY <span>→</span></a>
        </div>
      </section>

      <section className="about" id="about">
        <div className="about-copy">
          <p className="eyebrow">MEET THE DESIGNER</p>
          <h2>Hi, I’m Gabriel.</h2>
          <p>
            I’m 16 years old, and I’m building Jean Supply as the first step toward
            my dream career in fashion. I’m inspired by everyday uniforms, timeless
            denim, bold details, and clothes that help people feel confident.
          </p>
          <p>
            This shop is my creative world in progress—made with curiosity,
            ambition, and a belief that good style should feel honest and personal.
          </p>
        </div>
        <div className="about-monogram" aria-label="Gabriel monogram">
          <span>G</span>
          <small>FASHION<br />STUDIO · 16</small>
        </div>
      </section>
    </main>
  );
}

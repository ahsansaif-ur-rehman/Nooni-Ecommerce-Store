import React from 'react'
import '../styling/HeroBanner.css'

export default function HeroBanner() {
  return (
    <section className="hero-banner">
      <div className="hero-overlay">
        <div className="hero-content">
          <p className="hero-subtitle">New Arrivals</p>
          <h1 className="hero-title">Effortless<br />Style Awaits</h1>
          <p className="hero-desc">Discover our curated collection of minimalist fashion designed for the modern lifestyle.</p>
          <button className="hero-btn">Shop Now</button>
        </div>
      </div>
    </section>
  )
}

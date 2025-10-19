"use client"

import { Link } from "react-router-dom"
import { useAuth } from "../context/AuthContext"
import "./Home.css"

const Home = () => {
  const { isAuthenticated } = useAuth()

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero-section">
        <div className="hero-content">
          <h1 className="hero-title">Welcome to Luxury Hotel</h1>
          <p className="hero-subtitle">Experience world-class hospitality and comfort in the heart of the city</p>
          <div className="hero-buttons">
            {isAuthenticated ? (
              <>
                <Link to="/rooms" className="btn btn-primary btn-large">
                  Browse Rooms
                </Link>
                <Link to="/dashboard" className="btn btn-secondary btn-large">
                  Go to Dashboard
                </Link>
              </>
            ) : (
              <>
                <Link to="/register" className="btn btn-primary btn-large">
                  Get Started
                </Link>
                <Link to="/login" className="btn btn-secondary btn-large">
                  Sign In
                </Link>
              </>
            )}
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="features-section">
        <div className="container">
          <h2 className="section-title">Why Choose Us</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">🏨</div>
              <h3>Luxury Rooms</h3>
              <p>Spacious and elegantly designed rooms with modern amenities</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🍽️</div>
              <h3>Fine Dining</h3>
              <p>World-class restaurants serving international cuisine</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">💆</div>
              <h3>Spa & Wellness</h3>
              <p>Relax and rejuvenate at our premium spa facilities</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🚗</div>
              <h3>Transport Service</h3>
              <p>Convenient airport pickup and city tour services</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🤖</div>
              <h3>AI Recommendations</h3>
              <p>Get personalized room suggestions based on your preferences</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h3>Easy Booking</h3>
              <p>Simple and secure online reservation system</p>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="services-section">
        <div className="container">
          <h2 className="section-title">Our Services</h2>
          <div className="services-grid">
            <div className="service-item">
              <h3>Room Service</h3>
              <p>24/7 in-room dining and housekeeping</p>
            </div>
            <div className="service-item">
              <h3>Concierge</h3>
              <p>Personalized assistance for all your needs</p>
            </div>
            <div className="service-item">
              <h3>Business Center</h3>
              <p>Fully equipped facilities for business travelers</p>
            </div>
            <div className="service-item">
              <h3>Fitness Center</h3>
              <p>State-of-the-art gym and wellness facilities</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Experience Luxury?</h2>
          <p>Book your stay today and enjoy exclusive benefits</p>
          {!isAuthenticated && (
            <Link to="/register" className="btn btn-primary btn-large">
              Create Account
            </Link>
          )}
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <div className="container">
          <div className="footer-content">
            <div className="footer-section">
              <h4>Contact Us</h4>
              <p>Email: info@luxuryhotel.com</p>
              <p>Phone: +1 234 567 8900</p>
            </div>
            <div className="footer-section">
              <h4>Location</h4>
              <p>123 Luxury Street</p>
              <p>City Center, Country</p>
            </div>
            <div className="footer-section">
              <h4>Follow Us</h4>
              <p>Facebook | Instagram | Twitter</p>
            </div>
          </div>
          <div className="footer-bottom">
            <p>&copy; 2025 Luxury Hotel. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default Home

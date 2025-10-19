"use client"

import { useState } from "react"
import ServiceOrderModal from "./ServiceOrderModal"
import "./ServiceCard.css"

const ServiceCard = ({ service, onOrder }) => {
  const [showOrderModal, setShowOrderModal] = useState(false)
  const [imageError, setImageError] = useState(false)

  const { id, name, description, category, price, duration, availability, image_url, features } = service

  const getCategoryIcon = (category) => {
    switch (category?.toLowerCase()) {
      case "dining":
      case "food":
        return "🍽️"
      case "spa":
      case "wellness":
        return "💆"
      case "transportation":
      case "transport":
        return "🚗"
      case "activities":
      case "entertainment":
        return "🎯"
      case "laundry":
        return "👔"
      case "concierge":
        return "🛎️"
      default:
        return "⭐"
    }
  }

  const handleOrderSuccess = (orderData) => {
    onOrder(id, orderData)
    setShowOrderModal(false)
  }

  return (
    <>
      <div className="service-card">
        <div className="service-image">
          {image_url && !imageError ? (
            <img src={image_url || "/placeholder.svg"} alt={name} onError={() => setImageError(true)} />
          ) : (
            <div className="service-placeholder">
              <span>{getCategoryIcon(category)}</span>
            </div>
          )}
          <div className="service-category">
            <span className="category-badge">{category || "Service"}</span>
          </div>
        </div>

        <div className="service-content">
          <div className="service-header">
            <h3 className="service-name">{name}</h3>
            <div className="service-price">
              <span className="price">${price || "0"}</span>
              {duration && <span className="duration">/{duration}</span>}
            </div>
          </div>

          <div className="service-details">
            {description && <p className="service-description">{description}</p>}

            {features && features.length > 0 && (
              <div className="service-features">
                <h4>Includes:</h4>
                <ul className="features-list">
                  {features.slice(0, 3).map((feature, index) => (
                    <li key={index}>{feature}</li>
                  ))}
                  {features.length > 3 && <li className="more-features">+{features.length - 3} more</li>}
                </ul>
              </div>
            )}

            {availability && (
              <div className="service-availability">
                <span className="availability-label">Available:</span>
                <span className="availability-time">{availability}</span>
              </div>
            )}
          </div>

          <div className="service-actions">
            <button onClick={() => setShowOrderModal(true)} className="btn btn-primary">
              Order Service
            </button>
          </div>
        </div>
      </div>

      {showOrderModal && (
        <ServiceOrderModal service={service} onClose={() => setShowOrderModal(false)} onSuccess={handleOrderSuccess} />
      )}
    </>
  )
}

export default ServiceCard

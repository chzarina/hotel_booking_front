"use client"
import { useState } from "react"
import "./RoomCard.css"

const RoomCard = ({ room, onBook }) => {
  const [imageError, setImageError] = useState(false)
  const { id, name, type, room_number, price, capacity, amenities, description, image_url, is_available, size } = room

  return (
    <div className="room-card">
      <div className="room-image">
        {image_url && !imageError ? (
          <img
            src={image_url || "/placeholder.svg"}
            alt={name || `Room ${room_number}`}
            onError={() => setImageError(true)}
          />
        ) : (
          <div className="room-placeholder">
            <span>🏨</span>
          </div>
        )}
        <div className="room-status">
          <span className={`status-badge ${is_available ? "available" : "occupied"}`}>
            {is_available ? "Available" : "Occupied"}
          </span>
        </div>
      </div>

      <div className="room-content">
        <div className="room-header">
          <h3 className="room-name">{name || `Room ${room_number}`}</h3>
          <div className="room-price">
            <span className="price">${price || "0"}</span>
            <span className="period">/night</span>
          </div>
        </div>

        <div className="room-details">
          <div className="room-info">
            <span className="room-type">{type || "Standard"}</span>
            {capacity && <span className="room-capacity">👥 {capacity} guests</span>}
            {size && <span className="room-size">📐 {size} sq ft</span>}
          </div>

          {description && <p className="room-description">{description}</p>}

          {amenities && amenities.length > 0 && (
            <div className="room-amenities">
              <h4>Amenities:</h4>
              <div className="amenities-list">
                {amenities.slice(0, 4).map((amenity, index) => (
                  <span key={index} className="amenity-tag">
                    {amenity}
                  </span>
                ))}
                {amenities.length > 4 && <span className="amenity-tag more">+{amenities.length - 4} more</span>}
              </div>
            </div>
          )}
        </div>

        <div className="room-actions">
          <button
            onClick={() => onBook(room)}
            className={`btn ${is_available ? "btn-primary" : "btn-secondary"}`}
            disabled={!is_available}
          >
            {is_available ? "Book Now" : "Not Available"}
          </button>
        </div>
      </div>
    </div>
  )
}

export default RoomCard

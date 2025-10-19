"use client"

import { useState } from "react"
import BookingModal from "./BookingModal"
import { reservationsAPI } from "../services/api"  // ✅ import qilindi
import "./RecommendationCard.css"

const RecommendationCard = ({ recommendation }) => {
  const [showBookingModal, setShowBookingModal] = useState(false)
  const [imageError, setImageError] = useState(false)
  const [bookingError, setBookingError] = useState("")  // ✅ booking error uchun

  const {
    room_id,
    room_name,
    room_type,
    room_number,
    price,
    match_score,
    reasons,
    room_features,
    image_url,
    capacity,
    size,
    amenities,
  } = recommendation

  const roomData = {
    id: room_id,
    name: room_name,
    type: room_type,
    room_number,
    price,
    capacity,
    size,
    amenities,
    image_url,
    is_available: true,
  }

  const getMatchScoreColor = (score) => {
    if (score >= 90) return "excellent"
    if (score >= 80) return "very-good"
    if (score >= 70) return "good"
    if (score >= 60) return "fair"
    return "poor"
  }

  const getMatchScoreText = (score) => {
    if (score >= 90) return "Excellent Match"
    if (score >= 80) return "Very Good Match"
    if (score >= 70) return "Good Match"
    if (score >= 60) return "Fair Match"
    return "Poor Match"
  }

  const handleBookingSuccess = () => {
    setShowBookingModal(false)
    alert("Booking successful!") // ✅ muvaffaqiyatli xabar
  }

  // ✅ Yangi funksiya: Book This Room tugmasi uchun
  const handleBookRoom = async () => {
    try {
      setBookingError("")
      const token = localStorage.getItem("access_token")
      if (!token) throw new Error("You must be logged in to book a room")

      const bookingData = {
        room: room_id,
        check_in: new Date().toISOString().slice(0, 10), // default bugungi sana
        check_out: new Date(new Date().setDate(new Date().getDate() + 1))
          .toISOString()
          .slice(0, 10), // default ertangi sana
      }

      await reservationsAPI.create(bookingData)
      handleBookingSuccess()
    } catch (err) {
      console.error("Booking failed:", err)
      setBookingError(err.response?.data || err.message)
      alert("Booking failed: " + (err.response?.data || err.message))
    }
  }

  return (
    <>
      <div className="recommendation-card">
        <div className="recommendation-image">
          {image_url && !imageError ? (
            <img
              src={image_url || "/placeholder.svg"}
              alt={room_name || `Room ${room_number}`}
              onError={() => setImageError(true)}
            />
          ) : (
            <div className="room-placeholder">
              <span>🏨</span>
            </div>
          )}
          <div className="match-score">
            <div className={`score-badge ${getMatchScoreColor(match_score)}`}>
              <span className="score-number">{match_score || 0}%</span>
              <span className="score-label">Match</span>
            </div>
          </div>
        </div>

        <div className="recommendation-content">
          <div className="room-header">
            <h3 className="room-name">{room_name || `Room ${room_number}`}</h3>
            <div className="room-price">
              <span className="price">${price || "0"}</span>
              <span className="period">/night</span>
            </div>
          </div>

          <div className="room-details">
            <div className="room-info">
              <span className="room-type">{room_type || "Standard"}</span>
              {capacity && <span className="room-capacity">👥 {capacity} guests</span>}
              {size && <span className="room-size">📐 {size} sq ft</span>}
            </div>

            <div className="match-info">
              <h4 className="match-title">{getMatchScoreText(match_score)}</h4>
              {reasons && reasons.length > 0 && (
                <div className="match-reasons">
                  <p className="reasons-title">Why this room is perfect for you:</p>
                  <ul className="reasons-list">
                    {reasons.slice(0, 3).map((reason, index) => (
                      <li key={index}>{reason}</li>
                    ))}
                  </ul>
                </div>
              )}
            </div>

            {room_features && room_features.length > 0 && (
              <div className="room-features">
                <h4>Key Features:</h4>
                <div className="features-list">
                  {room_features.slice(0, 4).map((feature, index) => (
                    <span key={index} className="feature-tag">
                      {feature}
                    </span>
                  ))}
                  {room_features.length > 4 && (
                    <span className="feature-tag more">+{room_features.length - 4} more</span>
                  )}
                </div>
              </div>
            )}
          </div>

          <div className="recommendation-actions">
            <button onClick={handleBookRoom} className="btn btn-primary">
              Book This Room
            </button>
            <button onClick={() => (window.location.href = `/rooms/${room_id}`)} className="btn btn-secondary">
              View Details
            </button>
          </div>
        </div>
      </div>

      {showBookingModal && (
        <BookingModal room={roomData} onClose={() => setShowBookingModal(false)} onSuccess={handleBookingSuccess} />
      )}
    </>
  )
}

export default RecommendationCard

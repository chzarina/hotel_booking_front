"use client"

import { useState } from "react"
import { reservationsAPI } from "../services/api"
import "./BookingModal.css"

const BookingModal = ({ room, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    check_in_date: "",
    check_out_date: "",
    guests: 1,
    special_requests: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const calculateNights = () => {
    if (formData.check_in_date && formData.check_out_date) {
      const checkIn = new Date(formData.check_in_date)
      const checkOut = new Date(formData.check_out_date)
      const diffTime = Math.abs(checkOut - checkIn)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    }
    return 0
  }

  const calculateTotal = () => {
    const nights = calculateNights()
    return nights * (room.price || 0)
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const bookingData = {
        room_id: room.id,
        ...formData,
        total_amount: calculateTotal(),
      }

      await reservationsAPI.create(bookingData)
      onSuccess()
    } catch (err) {
      setError(err.response?.data?.message || "Failed to create booking")
    } finally {
      setLoading(false)
    }
  }

  const today = new Date().toISOString().split("T")[0]
  const nights = calculateNights()
  const total = calculateTotal()

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Book Room</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="room-summary">
            <h3>{room.name || `Room ${room.room_number}`}</h3>
            <p className="room-type">{room.type}</p>
            <p className="room-price">${room.price}/night</p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="booking-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="check_in_date" className="form-label">
                  Check-in Date
                </label>
                <input
                  type="date"
                  id="check_in_date"
                  name="check_in_date"
                  value={formData.check_in_date}
                  onChange={handleChange}
                  min={today}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="check_out_date" className="form-label">
                  Check-out Date
                </label>
                <input
                  type="date"
                  id="check_out_date"
                  name="check_out_date"
                  value={formData.check_out_date}
                  onChange={handleChange}
                  min={formData.check_in_date || today}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="guests" className="form-label">
                Number of Guests
              </label>
              <select
                id="guests"
                name="guests"
                value={formData.guests}
                onChange={handleChange}
                className="form-input"
                required
              >
                {[...Array(room.capacity || 4)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1} Guest{i > 0 ? "s" : ""}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="special_requests" className="form-label">
                Special Requests (Optional)
              </label>
              <textarea
                id="special_requests"
                name="special_requests"
                value={formData.special_requests}
                onChange={handleChange}
                className="form-input"
                rows="3"
                placeholder="Any special requests or preferences..."
              />
            </div>

            {nights > 0 && (
              <div className="booking-summary">
                <div className="summary-row">
                  <span>Nights:</span>
                  <span>{nights}</span>
                </div>
                <div className="summary-row">
                  <span>Rate per night:</span>
                  <span>${room.price}</span>
                </div>
                <div className="summary-row total">
                  <span>Total:</span>
                  <span>${total}</span>
                </div>
              </div>
            )}

            <div className="modal-actions">
              <button type="button" onClick={onClose} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading || nights === 0}>
                {loading ? "Booking..." : `Book for $${total}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default BookingModal

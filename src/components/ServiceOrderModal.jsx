"use client"

import { useState } from "react"
import "./ServiceOrderModal.css"

const ServiceOrderModal = ({ service, onClose, onSuccess }) => {
  const [formData, setFormData] = useState({
    date: "",
    time: "",
    quantity: 1,
    special_instructions: "",
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState("")

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError("")

    try {
      const orderData = {
        ...formData,
        total_amount: calculateTotal(),
      }

      onSuccess(orderData)
    } catch (err) {
      setError("Failed to place order")
    } finally {
      setLoading(false)
    }
  }

  const calculateTotal = () => {
    return (service.price || 0) * (formData.quantity || 1)
  }

  const today = new Date().toISOString().split("T")[0]
  const total = calculateTotal()

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2>Order Service</h2>
          <button className="modal-close" onClick={onClose}>
            ×
          </button>
        </div>

        <div className="modal-body">
          <div className="service-summary">
            <h3>{service.name}</h3>
            <p className="service-category">{service.category}</p>
            <p className="service-price">
              ${service.price} {service.duration && `per ${service.duration}`}
            </p>
          </div>

          {error && <div className="alert alert-error">{error}</div>}

          <form onSubmit={handleSubmit} className="order-form">
            <div className="form-row">
              <div className="form-group">
                <label htmlFor="date" className="form-label">
                  Preferred Date
                </label>
                <input
                  type="date"
                  id="date"
                  name="date"
                  value={formData.date}
                  onChange={handleChange}
                  min={today}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="time" className="form-label">
                  Preferred Time
                </label>
                <input
                  type="time"
                  id="time"
                  name="time"
                  value={formData.time}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="quantity" className="form-label">
                Quantity
              </label>
              <select
                id="quantity"
                name="quantity"
                value={formData.quantity}
                onChange={handleChange}
                className="form-input"
                required
              >
                {[...Array(10)].map((_, i) => (
                  <option key={i + 1} value={i + 1}>
                    {i + 1}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="special_instructions" className="form-label">
                Special Instructions (Optional)
              </label>
              <textarea
                id="special_instructions"
                name="special_instructions"
                value={formData.special_instructions}
                onChange={handleChange}
                className="form-input"
                rows="3"
                placeholder="Any special requests or preferences..."
              />
            </div>

            <div className="order-summary">
              <div className="summary-row">
                <span>Service:</span>
                <span>{service.name}</span>
              </div>
              <div className="summary-row">
                <span>Price per unit:</span>
                <span>${service.price}</span>
              </div>
              <div className="summary-row">
                <span>Quantity:</span>
                <span>{formData.quantity}</span>
              </div>
              <div className="summary-row total">
                <span>Total:</span>
                <span>${total}</span>
              </div>
            </div>

            <div className="modal-actions">
              <button type="button" onClick={onClose} className="btn btn-secondary">
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={loading}>
                {loading ? "Ordering..." : `Order for $${total}`}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}

export default ServiceOrderModal

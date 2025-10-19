"use client"
import "./ReservationCard.css"

const ReservationCard = ({ reservation, onStatusUpdate, onCancel }) => {
  const {
    id,
    room_name,
    room_number,
    room_type,
    check_in_date,
    check_out_date,
    guests,
    status,
    total_amount,
    special_requests,
    created_at,
  } = reservation

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
    })
  }

  const calculateNights = () => {
    if (check_in_date && check_out_date) {
      const checkIn = new Date(check_in_date)
      const checkOut = new Date(check_out_date)
      const diffTime = Math.abs(checkOut - checkIn)
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24))
      return diffDays
    }
    return 0
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "confirmed":
        return "confirmed"
      case "pending":
        return "pending"
      case "checked-in":
        return "checked-in"
      case "checked-out":
        return "checked-out"
      case "cancelled":
        return "cancelled"
      default:
        return "pending"
    }
  }

  const canCheckIn = () => {
    const today = new Date()
    const checkInDate = new Date(check_in_date)
    return status?.toLowerCase() === "confirmed" && checkInDate <= today
  }

  const canCheckOut = () => {
    return status?.toLowerCase() === "checked-in"
  }

  const canCancel = () => {
    const today = new Date()
    const checkInDate = new Date(check_in_date)
    return ["pending", "confirmed"].includes(status?.toLowerCase()) && checkInDate > today
  }

  const nights = calculateNights()

  return (
    <div className="reservation-card">
      <div className="reservation-header">
        <div className="reservation-info">
          <h3 className="room-name">{room_name || `Room ${room_number}`}</h3>
          <p className="room-type">{room_type || "Standard Room"}</p>
          <p className="booking-id">Booking ID: #{id}</p>
        </div>
        <div className="reservation-status">
          <span className={`status-badge ${getStatusColor(status)}`}>{status || "Pending"}</span>
        </div>
      </div>

      <div className="reservation-details">
        <div className="detail-section">
          <h4>Stay Details</h4>
          <div className="detail-grid">
            <div className="detail-item">
              <span className="detail-label">Check-in:</span>
              <span className="detail-value">{formatDate(check_in_date)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Check-out:</span>
              <span className="detail-value">{formatDate(check_out_date)}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Nights:</span>
              <span className="detail-value">{nights}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Guests:</span>
              <span className="detail-value">{guests || 1}</span>
            </div>
          </div>
        </div>

        <div className="detail-section">
          <h4>Payment Details</h4>
          <div className="payment-info">
            <div className="detail-item">
              <span className="detail-label">Total Amount:</span>
              <span className="detail-value total-amount">${total_amount || "0"}</span>
            </div>
            <div className="detail-item">
              <span className="detail-label">Booked on:</span>
              <span className="detail-value">{formatDate(created_at)}</span>
            </div>
          </div>
        </div>

        {special_requests && (
          <div className="detail-section">
            <h4>Special Requests</h4>
            <p className="special-requests">{special_requests}</p>
          </div>
        )}
      </div>

      <div className="reservation-actions">
        {canCheckIn() && (
          <button onClick={() => onStatusUpdate(id, "checked-in")} className="btn btn-success">
            Check In
          </button>
        )}

        {canCheckOut() && (
          <button onClick={() => onStatusUpdate(id, "checked-out")} className="btn btn-primary">
            Check Out
          </button>
        )}

        {canCancel() && (
          <button onClick={() => onCancel(id)} className="btn btn-danger">
            Cancel Booking
          </button>
        )}

        {status?.toLowerCase() === "pending" && (
          <button onClick={() => onStatusUpdate(id, "confirmed")} className="btn btn-success">
            Confirm Booking
          </button>
        )}
      </div>
    </div>
  )
}

export default ReservationCard

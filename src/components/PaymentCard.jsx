import "./PaymentCard.css"

const PaymentCard = ({ payment }) => {
  const { id, amount, status, payment_method, transaction_id, description, created_at, reservation_id, service_name } =
    payment

  const formatDate = (dateString) => {
    if (!dateString) return "N/A"
    return new Date(dateString).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  const getStatusColor = (status) => {
    switch (status?.toLowerCase()) {
      case "completed":
      case "success":
        return "completed"
      case "pending":
        return "pending"
      case "failed":
      case "error":
        return "failed"
      case "refunded":
        return "refunded"
      default:
        return "pending"
    }
  }

  const getPaymentMethodIcon = (method) => {
    switch (method?.toLowerCase()) {
      case "credit_card":
      case "card":
        return "💳"
      case "paypal":
        return "🅿️"
      case "bank_transfer":
        return "🏦"
      case "cash":
        return "💵"
      default:
        return "💳"
    }
  }

  return (
    <div className="payment-card">
      <div className="payment-header">
        <div className="payment-info">
          <h3 className="payment-amount">${amount || "0"}</h3>
          <p className="payment-description">{description || service_name || `Payment #${id}`}</p>
          <p className="payment-date">{formatDate(created_at)}</p>
        </div>
        <div className="payment-status">
          <span className={`status-badge ${getStatusColor(status)}`}>{status || "Pending"}</span>
        </div>
      </div>

      <div className="payment-details">
        <div className="detail-grid">
          <div className="detail-item">
            <span className="detail-label">Payment Method:</span>
            <span className="detail-value">
              <span className="payment-method-icon">{getPaymentMethodIcon(payment_method)}</span>
              {payment_method || "Credit Card"}
            </span>
          </div>

          {transaction_id && (
            <div className="detail-item">
              <span className="detail-label">Transaction ID:</span>
              <span className="detail-value transaction-id">{transaction_id}</span>
            </div>
          )}

          {reservation_id && (
            <div className="detail-item">
              <span className="detail-label">Reservation:</span>
              <span className="detail-value">#{reservation_id}</span>
            </div>
          )}

          <div className="detail-item">
            <span className="detail-label">Payment ID:</span>
            <span className="detail-value">#{id}</span>
          </div>
        </div>
      </div>

      <div className="payment-actions">
        {status?.toLowerCase() === "completed" && (
          <button className="btn btn-secondary btn-sm">Download Receipt</button>
        )}

        {status?.toLowerCase() === "failed" && <button className="btn btn-primary btn-sm">Retry Payment</button>}

        <button className="btn btn-secondary btn-sm">View Details</button>
      </div>
    </div>
  )
}

export default PaymentCard

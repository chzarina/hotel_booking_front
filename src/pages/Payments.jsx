"use client"

import { useState, useEffect } from "react"
import { paymentsAPI } from "../services/api"
import PaymentCard from "../components/PaymentCard"
import "./Payments.css"

const Payments = () => {
  const [payments, setPayments] = useState([])
  const [filteredPayments, setFilteredPayments] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [sortBy, setSortBy] = useState("created_at")

  useEffect(() => {
    fetchPayments()
  }, [])

  useEffect(() => {
    filterAndSortPayments()
  }, [payments, filterStatus, sortBy])

  const fetchPayments = async () => {
    try {
      setLoading(true)
      const response = await paymentsAPI.getAll()
      setPayments(response.data)
    } catch (err) {
      setError("Failed to load payments")
      console.error("Payments fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortPayments = () => {
    let filtered = [...payments]

    // Apply status filter
    if (filterStatus !== "all") {
      filtered = filtered.filter((payment) => payment.status?.toLowerCase() === filterStatus.toLowerCase())
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "created_at":
          return new Date(b.created_at || 0) - new Date(a.created_at || 0)
        case "amount":
          return (b.amount || 0) - (a.amount || 0)
        case "status":
          return (a.status || "").localeCompare(b.status || "")
        default:
          return 0
      }
    })

    setFilteredPayments(filtered)
  }

  const getPaymentStats = () => {
    const stats = {
      total: payments.length,
      completed: 0,
      pending: 0,
      failed: 0,
      totalAmount: 0,
      completedAmount: 0,
    }

    payments.forEach((payment) => {
      const status = payment.status?.toLowerCase()
      const amount = payment.amount || 0

      stats.totalAmount += amount

      switch (status) {
        case "completed":
        case "success":
          stats.completed++
          stats.completedAmount += amount
          break
        case "pending":
          stats.pending++
          break
        case "failed":
        case "error":
          stats.failed++
          break
      }
    })

    return stats
  }

  const stats = getPaymentStats()

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading payments...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button onClick={fetchPayments} className="btn btn-primary">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="payments-page">
        <div className="payments-header">
          <h1>Payment History</h1>
          <p>Track your payments and transactions</p>
        </div>

        {/* Payment Statistics */}
        <div className="payment-stats">
          <div className="stat-cards">
            <div className="stat-card">
              <div className="stat-icon completed">💳</div>
              <div className="stat-content">
                <h3>Completed</h3>
                <p className="stat-value">{stats.completed}</p>
                <span className="stat-amount">${stats.completedAmount}</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon pending">⏳</div>
              <div className="stat-content">
                <h3>Pending</h3>
                <p className="stat-value">{stats.pending}</p>
                <span className="stat-label">Processing</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon failed">❌</div>
              <div className="stat-content">
                <h3>Failed</h3>
                <p className="stat-value">{stats.failed}</p>
                <span className="stat-label">Requires attention</span>
              </div>
            </div>

            <div className="stat-card">
              <div className="stat-icon total">📊</div>
              <div className="stat-content">
                <h3>Total Amount</h3>
                <p className="stat-value">${stats.totalAmount}</p>
                <span className="stat-label">All transactions</span>
              </div>
            </div>
          </div>
        </div>

        {/* Filter and Sort Controls */}
        <div className="payments-controls">
          <div className="filter-controls">
            <select value={filterStatus} onChange={(e) => setFilterStatus(e.target.value)} className="form-input">
              <option value="all">All Payments ({stats.total})</option>
              <option value="completed">Completed ({stats.completed})</option>
              <option value="pending">Pending ({stats.pending})</option>
              <option value="failed">Failed ({stats.failed})</option>
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="form-input">
              <option value="created_at">Sort by Date</option>
              <option value="amount">Sort by Amount</option>
              <option value="status">Sort by Status</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="results-summary">
          <p>
            Showing {filteredPayments.length} of {payments.length} payments
            {filterStatus !== "all" && ` with status: ${filterStatus}`}
          </p>
        </div>

        {/* Payments List */}
        {filteredPayments.length > 0 ? (
          <div className="payments-list">
            {filteredPayments.map((payment) => (
              <PaymentCard key={payment.id} payment={payment} />
            ))}
          </div>
        ) : (
          <div className="no-payments">
            <h3>No payments found</h3>
            <p>
              {filterStatus === "all"
                ? "You haven't made any payments yet."
                : `No payments with status: ${filterStatus}`}
            </p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Payments

"use client"

import { useState, useEffect } from "react"
import { statsAPI } from "../services/api"
import "./Dashboard.css"

const Dashboard = () => {
  const [stats, setStats] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")

  useEffect(() => {
    const token = localStorage.getItem("access_token")
    const isAdmin = localStorage.getItem("is_staff") === "true" // token bilan birga saqlang

    if (token && isAdmin) {
      fetchStats()
    } else {
      setError("You do not have permission to access this.")
      setLoading(false)
    }
  }, [])

  const fetchStats = async () => {
    try {
      setLoading(true)
      const response = await statsAPI.getAll()
      setStats(response.data)
    } catch (err) {
      setError("Failed to load statistics")
      console.error("Stats fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading dashboard...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="dashboard">
        <div className="dashboard-header">
          <h1>Hotel Management Dashboard</h1>
          <p>Welcome to your hotel management system</p>
        </div>

        {/* Key Metrics */}
        <div className="stats-grid">
          <div className="stat-card">
            <div className="stat-icon revenue">💰</div>
            <div className="stat-content">
              <h3>Total Revenue</h3>
              <p className="stat-value">${stats?.total_revenue || "0"}</p>
              <span className="stat-change positive">+{stats?.revenue_change || "0"}% from last month</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon bookings">📅</div>
            <div className="stat-content">
              <h3>Total Bookings</h3>
              <p className="stat-value">{stats?.total_bookings || "0"}</p>
              <span className="stat-change positive">+{stats?.bookings_change || "0"}% from last month</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon occupancy">🏨</div>
            <div className="stat-content">
              <h3>Occupancy Rate</h3>
              <p className="stat-value">{stats?.occupancy_rate || "0"}%</p>
              <span className="stat-change neutral">{stats?.occupancy_change || "0"}% from last month</span>
            </div>
          </div>

          <div className="stat-card">
            <div className="stat-icon guests">👥</div>
            <div className="stat-content">
              <h3>Active Guests</h3>
              <p className="stat-value">{stats?.active_guests || "0"}</p>
              <span className="stat-change positive">Currently checked in</span>
            </div>
          </div>
        </div>

        {/* Recent Activity & Popular Rooms */}
        <div className="dashboard-content">
          <div className="dashboard-section">
            <div className="card">
              <h3>Most Popular Rooms</h3>
              {stats?.popular_rooms && stats.popular_rooms.length > 0 ? (
                <div className="popular-rooms">
                  {stats.popular_rooms.map((room, index) => (
                    <div key={room.id || index} className="room-item">
                      <div className="room-info">
                        <h4>{room.name || `Room ${room.room_number}`}</h4>
                        <p>{room.type || "Standard Room"}</p>
                      </div>
                      <div className="room-stats">
                        <span className="bookings-count">{room.bookings_count || 0} bookings</span>
                        <span className="room-price">${room.price || "0"}/night</span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">No room data available</p>
              )}
            </div>
          </div>

          <div className="dashboard-section">
            <div className="card">
              <h3>Recent Reservations</h3>
              {stats?.recent_reservations && stats.recent_reservations.length > 0 ? (
                <div className="recent-reservations">
                  {stats.recent_reservations.map((reservation, index) => (
                    <div key={reservation.id || index} className="reservation-item">
                      <div className="reservation-info">
                        <h4>{reservation.guest_name || "Guest"}</h4>
                        <p>Room {reservation.room_number || "N/A"}</p>
                      </div>
                      <div className="reservation-details">
                        <span className="check-in">Check-in: {reservation.check_in_date || "N/A"}</span>
                        <span className={`status ${reservation.status || "pending"}`}>
                          {reservation.status || "Pending"}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <p className="no-data">No recent reservations</p>
              )}
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="quick-actions">
          <h3>Quick Actions</h3>
          <div className="actions-grid">
            <button className="action-btn" onClick={() => (window.location.href = "/rooms")}>
              <span className="action-icon">🏠</span>
              <span>Manage Rooms</span>
            </button>
            <button className="action-btn" onClick={() => (window.location.href = "/reservations")}>
              <span className="action-icon">📋</span>
              <span>View Reservations</span>
            </button>
            <button className="action-btn" onClick={() => (window.location.href = "/services")}>
              <span className="action-icon">🛎️</span>
              <span>Hotel Services</span>
            </button>
            <button className="action-btn" onClick={() => (window.location.href = "/payments")}>
              <span className="action-icon">💳</span>
              <span>Payment History</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard

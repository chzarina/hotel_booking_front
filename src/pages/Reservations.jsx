"use client"

import { useState, useEffect } from "react"
import { reservationsAPI, roomsAPI } from "../services/api"
import ReservationCard from "../components/ReservationCard"
import "./Reservations.css"

const Reservations = () => {
  const [reservations, setReservations] = useState([])
  const [filteredReservations, setFilteredReservations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [filterStatus, setFilterStatus] = useState("all")
  const [sortBy, setSortBy] = useState("check_in_date")

  // Booking form states
  const [rooms, setRooms] = useState([])
  const [selectedRoom, setSelectedRoom] = useState("")
  const [checkIn, setCheckIn] = useState("")
  const [checkOut, setCheckOut] = useState("")

  useEffect(() => {
    fetchReservations()
    fetchRooms()
  }, [])

  useEffect(() => {
    filterAndSortReservations()
  }, [reservations, filterStatus, sortBy])

  const fetchReservations = async () => {
    try {
      setLoading(true)
      const response = await reservationsAPI.getAll()
      setReservations(response.data)
    } catch (err) {
      setError("Failed to load reservations")
      console.error("Reservations fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const fetchRooms = async () => {
    try {
      const response = await roomsAPI.getAll()
      setRooms(response.data)
    } catch (err) {
      console.error("Failed to load rooms:", err)
    }
  }

  const filterAndSortReservations = () => {
    let filtered = [...reservations]

    if (filterStatus !== "all") {
      filtered = filtered.filter(
        (reservation) => reservation.status?.toLowerCase() === filterStatus.toLowerCase()
      )
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "check_in_date":
          return new Date(a.check_in || 0) - new Date(b.check_in || 0)
        case "check_out_date":
          return new Date(a.check_out || 0) - new Date(b.check_out || 0)
        case "created_at":
          return new Date(b.created_at || 0) - new Date(a.created_at || 0)
        case "total_amount":
          return (b.total_amount || 0) - (a.total_amount || 0)
        default:
          return 0
      }
    })

    setFilteredReservations(filtered)
  }

  const handleStatusUpdate = async (reservationId, newStatus) => {
    try {
      await reservationsAPI.update(reservationId, { status: newStatus })
      setReservations((prev) =>
        prev.map((r) => (r.id === reservationId ? { ...r, status: newStatus } : r))
      )
    } catch (err) {
      console.error("Failed to update reservation status:", err)
      alert("Failed to update reservation status")
    }
  }

  const handleCancelReservation = async (reservationId) => {
    if (window.confirm("Are you sure you want to cancel this reservation?")) {
      try {
        await reservationsAPI.delete(reservationId)
        setReservations((prev) => prev.filter((r) => r.id !== reservationId))
      } catch (err) {
        console.error("Failed to cancel reservation:", err)
        alert("Failed to cancel reservation")
      }
    }
  }

  const handleCreateReservation = async () => {
    if (!selectedRoom || !checkIn || !checkOut) {
      alert("Please select room and dates")
      return
    }

    try {
      const data = {
        room: selectedRoom,
        check_in: checkIn,
        check_out: checkOut,
      }
      await reservationsAPI.create(data)
      alert("Booking successful!")
      setSelectedRoom("")
      setCheckIn("")
      setCheckOut("")
      fetchReservations()
    } catch (err) {
      console.error("Booking failed:", err.response?.data || err.message)
      alert("Failed to book room")
    }
  }

  const getStatusCounts = () => {
    const counts = {
      all: reservations.length,
      confirmed: 0,
      pending: 0,
      "checked-in": 0,
      "checked-out": 0,
      cancelled: 0,
    }

    reservations.forEach((r) => {
      const status = r.status?.toLowerCase()
      if (counts.hasOwnProperty(status)) counts[status]++
    })

    return counts
  }

  const statusCounts = getStatusCounts()

  if (loading) return <div className="container">Loading reservations...</div>
  if (error)
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button onClick={fetchReservations} className="btn btn-primary">
          Retry
        </button>
      </div>
    )

  return (
    <div className="container">
      <div className="reservations-page">
        <div className="reservations-header">
          <h1>My Reservations</h1>
          <p>Manage your hotel bookings and check-ins</p>
        </div>

        {/* Booking Form */}
        <div className="reservations-controls">
          <h3>New Booking</h3>
          <select
            value={selectedRoom}
            onChange={(e) => setSelectedRoom(e.target.value)}
            className="form-input"
          >
            <option value="">Select Room</option>
            {rooms.map((room) => (
              <option key={room.id} value={room.id}>
                {room.number} - {room.name} (${room.price})
              </option>
            ))}
          </select>
          <input
            type="date"
            value={checkIn}
            onChange={(e) => setCheckIn(e.target.value)}
            className="form-input"
          />
          <input
            type="date"
            value={checkOut}
            onChange={(e) => setCheckOut(e.target.value)}
            className="form-input"
          />
          <button onClick={handleCreateReservation} className="btn btn-primary">
            Book
          </button>
        </div>

        {/* Status Overview */}
        <div className="status-overview">
          <div className="status-cards">
            <div className="status-card">
              <span className="status-count">{statusCounts.confirmed}</span>
              <span className="status-label">Confirmed</span>
            </div>
            <div className="status-card">
              <span className="status-count">{statusCounts.pending}</span>
              <span className="status-label">Pending</span>
            </div>
            <div className="status-card">
              <span className="status-count">{statusCounts["checked-in"]}</span>
              <span className="status-label">Checked In</span>
            </div>
            <div className="status-card">
              <span className="status-count">{statusCounts["checked-out"]}</span>
              <span className="status-label">Checked Out</span>
            </div>
          </div>
        </div>

        {/* Filter Controls */}
        <div className="reservations-controls">
          <div className="filter-controls">
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="form-input"
            >
              <option value="all">All Reservations ({statusCounts.all})</option>
              <option value="pending">Pending ({statusCounts.pending})</option>
              <option value="confirmed">Confirmed ({statusCounts.confirmed})</option>
              <option value="checked-in">Checked In ({statusCounts["checked-in"]})</option>
              <option value="checked-out">Checked Out ({statusCounts["checked-out"]})</option>
              <option value="cancelled">Cancelled ({statusCounts.cancelled})</option>
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="form-input"
            >
              <option value="check_in_date">Sort by Check-in Date</option>
              <option value="check_out_date">Sort by Check-out Date</option>
              <option value="created_at">Sort by Booking Date</option>
              <option value="total_amount">Sort by Amount</option>
            </select>
          </div>
        </div>

        {/* Reservations List */}
        {filteredReservations.length > 0 ? (
          <div className="reservations-list">
            {filteredReservations.map((reservation) => (
              <ReservationCard
                key={reservation.id}
                reservation={reservation}
                onStatusUpdate={handleStatusUpdate}
                onCancel={handleCancelReservation}
              />
            ))}
          </div>
        ) : (
          <div className="no-reservations">
            <h3>No reservations found</h3>
            <p>
              {filterStatus === "all"
                ? "You haven't made any reservations yet."
                : `No reservations with status: ${filterStatus}`}
            </p>
            <button onClick={() => (window.location.href = "/rooms")} className="btn btn-primary">
              Browse Rooms
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Reservations

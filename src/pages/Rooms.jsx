"use client"

import { useState, useEffect } from "react"
import { roomsAPI } from "../services/api"
import RoomCard from "../components/RoomCard"
import BookingModal from "../components/BookingModal"
import "./Rooms.css"

const Rooms = () => {
  const [rooms, setRooms] = useState([])
  const [filteredRooms, setFilteredRooms] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [searchTerm, setSearchTerm] = useState("")
  const [filterType, setFilterType] = useState("all")
  const [sortBy, setSortBy] = useState("name")
  const [selectedRoom, setSelectedRoom] = useState(null)
  const [showBookingModal, setShowBookingModal] = useState(false)

  useEffect(() => {
    fetchRooms()
  }, [])

  useEffect(() => {
    filterAndSortRooms()
  }, [rooms, searchTerm, filterType, sortBy])

  const fetchRooms = async () => {
    try {
      setLoading(true)
      const response = await roomsAPI.getAll()
      // API javobi pagination bilan bo'lsa results ni oladi
      setRooms(response.data.results || response.data)
    } catch (err) {
      setError("Failed to load rooms")
      console.error("Rooms fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortRooms = () => {
    let filtered = [...rooms]

    if (searchTerm) {
      filtered = filtered.filter(
        (room) =>
          room.name?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          room.type?.toLowerCase().includes(searchTerm.toLowerCase()) ||
          room.room_number?.toString().includes(searchTerm)
      )
    }

    if (filterType !== "all") {
      filtered = filtered.filter((room) => room.type?.toLowerCase() === filterType.toLowerCase())
    }

    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return (a.name || "").localeCompare(b.name || "")
        case "price":
          return (a.price || 0) - (b.price || 0)
        case "type":
          return (a.type || "").localeCompare(b.type || "")
        case "room_number":
          return (a.room_number || 0) - (b.room_number || 0)
        default:
          return 0
      }
    })

    setFilteredRooms(filtered)
  }

  const handleBookRoom = (room) => {
    setSelectedRoom(room)
    setShowBookingModal(true)
  }

  const handleBookingSuccess = () => {
    setShowBookingModal(false)
    setSelectedRoom(null)
  }

  const roomTypes = [...new Set(rooms.map((room) => room.type).filter(Boolean))]

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading rooms...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button onClick={fetchRooms} className="btn btn-primary">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="rooms-page">
        <div className="rooms-header">
          <h1>Hotel Rooms</h1>
          <p>Browse and book available rooms</p>
        </div>

        <div className="rooms-controls">
          <div className="search-box">
            <input
              type="text"
              placeholder="Search rooms by name, type, or number..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="form-input"
            />
          </div>

          <div className="filter-controls">
            <select value={filterType} onChange={(e) => setFilterType(e.target.value)} className="form-input">
              <option value="all">All Room Types</option>
              {roomTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="form-input">
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="type">Sort by Type</option>
              <option value="room_number">Sort by Room Number</option>
            </select>
          </div>
        </div>

        <div className="results-summary">
          <p>
            Showing {filteredRooms.length} of {rooms.length} rooms
            {searchTerm && ` for "${searchTerm}"`}
            {filterType !== "all" && ` in ${filterType} category`}
          </p>
        </div>

        {filteredRooms.length > 0 ? (
          <div className="rooms-grid">
            {filteredRooms.map((room) => (
              <RoomCard key={room.id} room={room} onBook={() => handleBookRoom(room)} />
            ))}
          </div>
        ) : (
          <div className="no-rooms">
            <h3>No rooms found</h3>
            <p>Try adjusting your search or filter criteria</p>
          </div>
        )}

        {showBookingModal && selectedRoom && (
          <BookingModal
            room={selectedRoom}
            onClose={() => setShowBookingModal(false)}
            onSuccess={handleBookingSuccess}
          />
        )}
      </div>
    </div>
  )
}

export default Rooms

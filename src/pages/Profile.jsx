"use client"

import { useState, useEffect } from "react"
import { usersAPI } from "../services/api"
import { useAuth } from "../context/AuthContext"
import "./Profile.css"

const Profile = () => {
  const { user, checkAuthStatus } = useAuth()
  const [profileData, setProfileData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    phone: "",
    date_of_birth: "",
    address: "",
    city: "",
    country: "",
    preferences: {
      room_type: "",
      bed_type: "",
      floor_preference: "",
      amenities: [],
    },
  })
  const [loading, setLoading] = useState(true)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState("")
  const [success, setSuccess] = useState("")

  useEffect(() => {
    fetchProfile()
  }, [])

  const fetchProfile = async () => {
    try {
      setLoading(true)
      const response = await usersAPI.getCurrentUser()
      const userData = response.data

      setProfileData({
        first_name: userData.first_name || "",
        last_name: userData.last_name || "",
        email: userData.email || "",
        phone: userData.phone || "",
        date_of_birth: userData.date_of_birth || "",
        address: userData.address || "",
        city: userData.city || "",
        country: userData.country || "",
        preferences: {
          room_type: userData.preferences?.room_type || "",
          bed_type: userData.preferences?.bed_type || "",
          floor_preference: userData.preferences?.floor_preference || "",
          amenities: userData.preferences?.amenities || [],
        },
      })
    } catch (err) {
      setError("Failed to load profile")
      console.error("Profile fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleChange = (e) => {
    const { name, value } = e.target

    if (name.startsWith("preferences.")) {
      const prefKey = name.split(".")[1]
      setProfileData((prev) => ({
        ...prev,
        preferences: {
          ...prev.preferences,
          [prefKey]: value,
        },
      }))
    } else {
      setProfileData((prev) => ({
        ...prev,
        [name]: value,
      }))
    }
  }

  const handleAmenityChange = (amenity) => {
    setProfileData((prev) => ({
      ...prev,
      preferences: {
        ...prev.preferences,
        amenities: prev.preferences.amenities.includes(amenity)
          ? prev.preferences.amenities.filter((a) => a !== amenity)
          : [...prev.preferences.amenities, amenity],
      },
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setSaving(true)
    setError("")
    setSuccess("")

    try {
      // 🔹 PUT o‘rniga PATCH qilindi
      await usersAPI.updateProfile(profileData)
      setSuccess("Profile updated successfully!")
      await checkAuthStatus()
    } catch (err) {
      console.error("Profile update error:", err)
      setError(err.response?.data?.message || "Failed to update profile")
    } finally {
      setSaving(false)
    }
  }

  const availableAmenities = [
    "WiFi",
    "Air Conditioning",
    "Mini Bar",
    "Room Service",
    "Balcony",
    "Ocean View",
    "City View",
    "Jacuzzi",
    "Kitchenette",
    "Workspace",
    "Gym Access",
    "Spa Access",
  ]

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading profile...</div>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="profile-page">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Manage your account information and preferences</p>
        </div>

        {error && <div className="alert alert-error">{error}</div>}
        {success && <div className="alert alert-success">{success}</div>}

        <form onSubmit={handleSubmit} className="profile-form">
          {/* Personal Information */}
          <div className="form-section">
            <h2>Personal Information</h2>
            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="first_name" className="form-label">
                  First Name
                </label>
                <input
                  type="text"
                  id="first_name"
                  name="first_name"
                  value={profileData.first_name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="last_name" className="form-label">
                  Last Name
                </label>
                <input
                  type="text"
                  id="last_name"
                  name="last_name"
                  value={profileData.last_name}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="email" className="form-label">
                  Email
                </label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={profileData.email}
                  onChange={handleChange}
                  className="form-input"
                  required
                />
              </div>

              <div className="form-group">
                <label htmlFor="phone" className="form-label">
                  Phone Number
                </label>
                <input
                  type="tel"
                  id="phone"
                  name="phone"
                  value={profileData.phone}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="date_of_birth" className="form-label">
                  Date of Birth
                </label>
                <input
                  type="date"
                  id="date_of_birth"
                  name="date_of_birth"
                  value={profileData.date_of_birth}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Address Information */}
          <div className="form-section">
            <h2>Address Information</h2>
            <div className="form-grid">
              <div className="form-group full-width">
                <label htmlFor="address" className="form-label">
                  Street Address
                </label>
                <input
                  type="text"
                  id="address"
                  name="address"
                  value={profileData.address}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="city" className="form-label">
                  City
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={profileData.city}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>

              <div className="form-group">
                <label htmlFor="country" className="form-label">
                  Country
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={profileData.country}
                  onChange={handleChange}
                  className="form-input"
                />
              </div>
            </div>
          </div>

          {/* Room Preferences */}
          <div className="form-section">
            <h2>Room Preferences</h2>
            <p className="section-description">
              Help us recommend the perfect rooms for you by setting your preferences.
            </p>

            <div className="form-grid">
              <div className="form-group">
                <label htmlFor="preferences.room_type" className="form-label">
                  Preferred Room Type
                </label>
                <select
                  id="preferences.room_type"
                  name="preferences.room_type"
                  value={profileData.preferences.room_type}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">No Preference</option>
                  <option value="standard">Standard</option>
                  <option value="deluxe">Deluxe</option>
                  <option value="suite">Suite</option>
                  <option value="presidential">Presidential</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="preferences.bed_type" className="form-label">
                  Preferred Bed Type
                </label>
                <select
                  id="preferences.bed_type"
                  name="preferences.bed_type"
                  value={profileData.preferences.bed_type}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">No Preference</option>
                  <option value="single">Single</option>
                  <option value="double">Double</option>
                  <option value="queen">Queen</option>
                  <option value="king">King</option>
                  <option value="twin">Twin Beds</option>
                </select>
              </div>

              <div className="form-group">
                <label htmlFor="preferences.floor_preference" className="form-label">
                  Floor Preference
                </label>
                <select
                  id="preferences.floor_preference"
                  name="preferences.floor_preference"
                  value={profileData.preferences.floor_preference}
                  onChange={handleChange}
                  className="form-input"
                >
                  <option value="">No Preference</option>
                  <option value="low">Lower Floors (1-5)</option>
                  <option value="mid">Middle Floors (6-15)</option>
                  <option value="high">Higher Floors (16+)</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Preferred Amenities</label>
              <div className="amenities-grid">
                {availableAmenities.map((amenity) => (
                  <label key={amenity} className="amenity-checkbox">
                    <input
                      type="checkbox"
                      checked={profileData.preferences.amenities.includes(amenity)}
                      onChange={() => handleAmenityChange(amenity)}
                    />
                    <span className="checkmark"></span>
                    {amenity}
                  </label>
                ))}
              </div>
            </div>
          </div>

          <div className="form-actions">
            <button type="submit" className="btn btn-primary" disabled={saving}>
              {saving ? "Saving..." : "Save Changes"}
            </button>
            <button type="button" onClick={fetchProfile} className="btn btn-secondary">
              Reset Changes
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default Profile

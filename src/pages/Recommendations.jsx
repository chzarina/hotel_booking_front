"use client"

import { useState, useEffect } from "react"
import { recommendationsAPI } from "../services/api"
import RecommendationCard from "../components/RecommendationCard"
import "./Recommendations.css"

const Recommendations = () => {
  const [recommendations, setRecommendations] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [refreshing, setRefreshing] = useState(false)

  useEffect(() => {
    fetchRecommendations()
  }, [])

  const fetchRecommendations = async () => {
    try {
      setLoading(true)
      const response = await recommendationsAPI.getRecommendations()
      setRecommendations(response.data)
    } catch (err) {
      setError("Failed to load recommendations")
      console.error("Recommendations fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const handleRefresh = async () => {
    try {
      setRefreshing(true)
      const response = await recommendationsAPI.getRecommendations()
      setRecommendations(response.data)
    } catch (err) {
      console.error("Failed to refresh recommendations:", err)
      alert("Failed to refresh recommendations")
    } finally {
      setRefreshing(false)
    }
  }

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading AI recommendations...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button onClick={fetchRecommendations} className="btn btn-primary">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="recommendations-page">
        <div className="recommendations-header">
          <div className="header-content">
            <h1>AI Room Recommendations</h1>
            <p>Personalized room suggestions based on your preferences and booking history</p>
          </div>
          <button
            onClick={handleRefresh}
            className={`btn btn-primary ${refreshing ? "loading" : ""}`}
            disabled={refreshing}
          >
            {refreshing ? "Refreshing..." : "🔄 Refresh"}
          </button>
        </div>

        {/* AI Insights */}
        <div className="ai-insights">
          <div className="insight-card">
            <div className="insight-icon">🤖</div>
            <div className="insight-content">
              <h3>AI-Powered Matching</h3>
              <p>
                Our AI analyzes your booking patterns, preferences, and reviews to suggest the perfect rooms for you.
              </p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">📊</div>
            <div className="insight-content">
              <h3>Personalized Scoring</h3>
              <p>Each recommendation comes with a match score based on your unique preferences and past stays.</p>
            </div>
          </div>
          <div className="insight-card">
            <div className="insight-icon">⭐</div>
            <div className="insight-content">
              <h3>Quality Assured</h3>
              <p>All recommended rooms meet high quality standards and have excellent guest reviews.</p>
            </div>
          </div>
        </div>

        {/* Recommendations List */}
        {recommendations && recommendations.length > 0 ? (
          <div className="recommendations-section">
            <div className="section-header">
              <h2>Recommended for You</h2>
              <p>Based on your preferences and booking history</p>
            </div>
            <div className="recommendations-grid">
              {recommendations.map((recommendation, index) => (
                <RecommendationCard key={recommendation.room_id || index} recommendation={recommendation} />
              ))}
            </div>
          </div>
        ) : (
          <div className="no-recommendations">
            <div className="no-recommendations-icon">🎯</div>
            <h3>No Recommendations Available</h3>
            <p>
              We need more information about your preferences to provide personalized recommendations. Try booking a few
              rooms or updating your profile to get started.
            </p>
            <div className="no-recommendations-actions">
              <button onClick={() => (window.location.href = "/rooms")} className="btn btn-primary">
                Browse All Rooms
              </button>
              <button onClick={() => (window.location.href = "/profile")} className="btn btn-secondary">
                Update Profile
              </button>
            </div>
          </div>
        )}

        {/* How It Works */}
        <div className="how-it-works">
          <h2>How Our AI Recommendations Work</h2>
          <div className="steps-grid">
            <div className="step-card">
              <div className="step-number">1</div>
              <h3>Data Analysis</h3>
              <p>We analyze your booking history, room preferences, and feedback to understand your needs.</p>
            </div>
            <div className="step-card">
              <div className="step-number">2</div>
              <h3>Smart Matching</h3>
              <p>Our AI compares your profile with room features, amenities, and guest reviews.</p>
            </div>
            <div className="step-card">
              <div className="step-number">3</div>
              <h3>Personalized Results</h3>
              <p>You receive tailored recommendations with match scores and detailed explanations.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Recommendations

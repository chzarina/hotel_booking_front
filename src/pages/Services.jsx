"use client"

import { useState, useEffect } from "react"
import { servicesAPI } from "../services/api"
import ServiceCard from "../components/ServiceCard"
import "./Services.css"

const Services = () => {
  const [services, setServices] = useState([])
  const [filteredServices, setFilteredServices] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState("")
  const [filterCategory, setFilterCategory] = useState("all")
  const [sortBy, setSortBy] = useState("name")

  useEffect(() => {
    fetchServices()
  }, [])

  useEffect(() => {
    filterAndSortServices()
  }, [services, filterCategory, sortBy])

  const fetchServices = async () => {
    try {
      setLoading(true)
      const response = await servicesAPI.getAll()
      setServices(response.data)
    } catch (err) {
      setError("Failed to load services")
      console.error("Services fetch error:", err)
    } finally {
      setLoading(false)
    }
  }

  const filterAndSortServices = () => {
    let filtered = [...services]

    // Apply category filter
    if (filterCategory !== "all") {
      filtered = filtered.filter((service) => service.category?.toLowerCase() === filterCategory.toLowerCase())
    }

    // Apply sorting
    filtered.sort((a, b) => {
      switch (sortBy) {
        case "name":
          return (a.name || "").localeCompare(b.name || "")
        case "price":
          return (a.price || 0) - (b.price || 0)
        case "category":
          return (a.category || "").localeCompare(b.category || "")
        default:
          return 0
      }
    })

    setFilteredServices(filtered)
  }

  const handleOrderService = async (serviceId, orderData) => {
    try {
      await servicesAPI.order({
        service_id: serviceId,
        ...orderData,
      })

      alert("Service ordered successfully!")
    } catch (err) {
      console.error("Failed to order service:", err)
      alert("Failed to order service. Please try again.")
    }
  }

  const serviceCategories = [...new Set(services.map((service) => service.category).filter(Boolean))]

  if (loading) {
    return (
      <div className="container">
        <div className="loading">Loading services...</div>
      </div>
    )
  }

  if (error) {
    return (
      <div className="container">
        <div className="alert alert-error">{error}</div>
        <button onClick={fetchServices} className="btn btn-primary">
          Retry
        </button>
      </div>
    )
  }

  return (
    <div className="container">
      <div className="services-page">
        <div className="services-header">
          <h1>Hotel Services</h1>
          <p>Enhance your stay with our premium services</p>
        </div>

        {/* Service Categories Overview */}
        <div className="categories-overview">
          <div className="category-cards">
            <div className="category-card">
              <div className="category-icon">🍽️</div>
              <h3>Dining</h3>
              <p>Room service, restaurant reservations</p>
            </div>
            <div className="category-card">
              <div className="category-icon">💆</div>
              <h3>Spa & Wellness</h3>
              <p>Massage, beauty treatments</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🚗</div>
              <h3>Transportation</h3>
              <p>Airport transfers, car rentals</p>
            </div>
            <div className="category-card">
              <div className="category-icon">🎯</div>
              <h3>Activities</h3>
              <p>Tours, entertainment, events</p>
            </div>
          </div>
        </div>

        {/* Filter and Sort Controls */}
        <div className="services-controls">
          <div className="filter-controls">
            <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)} className="form-input">
              <option value="all">All Categories</option>
              {serviceCategories.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>

            <select value={sortBy} onChange={(e) => setSortBy(e.target.value)} className="form-input">
              <option value="name">Sort by Name</option>
              <option value="price">Sort by Price</option>
              <option value="category">Sort by Category</option>
            </select>
          </div>
        </div>

        {/* Results Summary */}
        <div className="results-summary">
          <p>
            Showing {filteredServices.length} of {services.length} services
            {filterCategory !== "all" && ` in ${filterCategory} category`}
          </p>
        </div>

        {/* Services Grid */}
        {filteredServices.length > 0 ? (
          <div className="services-grid">
            {filteredServices.map((service) => (
              <ServiceCard key={service.id} service={service} onOrder={handleOrderService} />
            ))}
          </div>
        ) : (
          <div className="no-services">
            <h3>No services found</h3>
            <p>Try adjusting your filter criteria</p>
          </div>
        )}
      </div>
    </div>
  )
}

export default Services

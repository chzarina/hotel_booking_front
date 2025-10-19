import axios from "axios"

const API_BASE_URL = "http://127.0.0.1:8000/api"

// Create axios instance with proper CORS headers
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: false, // Allow cross-origin requests
})

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    console.log("[v0] API Request:", config.method?.toUpperCase(), config.url)
    const token = localStorage.getItem("access_token")
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
    return config
  },
  (error) => {
    console.error("[v0] API Request Error:", error)
    return Promise.reject(error)
  },
)

// Response interceptor to handle token refresh
api.interceptors.response.use(
  (response) => {
    console.log(
      "[v0] API Response:",
      response.config.method?.toUpperCase(),
      response.config.url,
      "Status:",
      response.status,
    )
    return response
  },
  async (error) => {
    console.error("[v0] API Response Error:", {
      url: error.config?.url,
      method: error.config?.method?.toUpperCase(),
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      message: error.message,
    })

    const originalRequest = error.config

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true

      try {
        const refreshToken = localStorage.getItem("refresh_token")
        if (refreshToken) {
          console.log("[v0] Attempting token refresh...")
          const response = await axios.post(`${API_BASE_URL}/auth/refresh/`, {
            refresh: refreshToken,
          })

          const { access } = response.data
          localStorage.setItem("access_token", access)
          console.log("[v0] Token refreshed successfully")

          // Retry original request with new token
          originalRequest.headers.Authorization = `Bearer ${access}`
          return api(originalRequest)
        }
      } catch (refreshError) {
        console.error("[v0] Token refresh failed:", refreshError)
        localStorage.removeItem("access_token")
        localStorage.removeItem("refresh_token")
        window.location.href = "/login"
        return Promise.reject(refreshError)
      }
    }

    return Promise.reject(error)
  },
)

// Auth API
export const authAPI = {
  login: (credentials) => api.post("/auth/login/", credentials),
  register: (userData) => api.post("/auth/register/", userData),
  refresh: (refreshToken) => api.post("/auth/refresh/", { refresh: refreshToken }),
}

// Rooms API
export const roomsAPI = {
  getAll: () => api.get("/rooms/"),
  getById: (id) => api.get(`/rooms/${id}/`),
  create: (roomData) => api.post("/rooms/", roomData),
  update: (id, roomData) => api.put(`/rooms/${id}/`, roomData),
  delete: (id) => api.delete(`/rooms/${id}/`),
}

// Reservations API
export const reservationsAPI = {
  getAll: () => api.get("/reservations/"),
  getById: (id) => api.get(`/reservations/${id}/`),
  
  // Booking yaratish
  create: (reservationData) => {
    // reservationData shunday formatda bo'lishi kerak:
    // {
    //   room: 1,               // Room ID
    //   check_in: "2025-10-20",
    //   check_out: "2025-10-22"
    // }
    return api.post("/reservations/", reservationData)
  },

  update: (id, reservationData) => api.put(`/reservations/${id}/`, reservationData),
  delete: (id) => api.delete(`/reservations/${id}/`),
}

// Services API
export const servicesAPI = {
  getAll: () => api.get("/services/"),
  getById: (id) => api.get(`/services/${id}/`),
  order: (serviceData) => api.post("/services/", serviceData),
}

// Payments API
export const paymentsAPI = {
  getAll: () => api.get("/payments/"),
  create: (paymentData) => api.post("/payments/", paymentData),
  getById: (id) => api.get(`/payments/${id}/`),
}

// Statistics API
export const statsAPI = {
  getAll: () => api.get("/stats/"),
}

// Recommendations API
export const recommendationsAPI = {
  getRecommendations: () => api.get("/recommend/"),
}

// Users API
export const usersAPI = {
  getCurrentUser: () => api.get("/users/me/"),
  updateProfile: (userData) => api.patch("/users/me/", userData),
}

export default api

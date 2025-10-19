# Hotel Booking Management System

A complete frontend application for hotel booking management built with React and Vite.

## Features

- **Authentication**: JWT-based login/register with automatic token refresh
- **Dashboard**: Statistics overview with revenue, bookings, and occupancy data
- **Room Management**: Browse, search, filter, and book hotel rooms
- **Reservations**: Manage bookings with check-in/check-out functionality
- **Services**: Order hotel services like spa, dining, and transportation
- **Payments**: View payment history and transaction details
- **AI Recommendations**: Personalized room suggestions based on user preferences
- **Profile Management**: Update personal information and room preferences

## Tech Stack

- **Frontend**: React 18 with Vite
- **Routing**: React Router DOM
- **HTTP Client**: Axios with interceptors for token management
- **Styling**: Plain CSS with responsive design
- **File Type**: JSX only (no TypeScript)

## Getting Started

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Extract the project files
2. Navigate to the project directory
3. Install dependencies:
   \`\`\`bash
   npm install
   \`\`\`

### Development

Start the development server:
\`\`\`bash
npm run dev
\`\`\`

The application will be available at `http://localhost:3000`

### Build

Create a production build:
\`\`\`bash
npm run build
\`\`\`

## API Integration

The application is configured to connect to a backend API running at `http://127.0.0.1:8000/api`. Make sure your backend server is running and accessible.

### API Endpoints

- **Auth**: `/auth/login/`, `/auth/register/`, `/auth/refresh/`
- **Rooms**: `/rooms/`
- **Reservations**: `/reservations/`
- **Services**: `/services/`
- **Payments**: `/payments/`
- **Statistics**: `/stats/`
- **Recommendations**: `/recommend/`
- **User Profile**: `/users/me/`

## Project Structure

\`\`\`
src/
├── components/          # Reusable components
├── context/            # React context providers
├── pages/              # Page components
├── services/           # API service functions
├── App.jsx             # Main app component
├── main.jsx            # Application entry point
└── index.css           # Global styles
\`\`\`

## Features Overview

### Authentication
- Secure JWT token management
- Automatic token refresh
- Protected routes
- User session persistence

### Room Booking
- Advanced search and filtering
- Room availability checking
- Booking modal with date selection
- Responsive room cards

### Reservation Management
- Status tracking (pending, confirmed, checked-in, etc.)
- Check-in/check-out functionality
- Cancellation options
- Booking history

### Hotel Services
- Categorized service offerings
- Service ordering with scheduling
- Special instructions support
- Price calculations

### Payment System
- Transaction history
- Payment status tracking
- Receipt generation
- Multiple payment methods

### AI Recommendations
- Personalized room suggestions
- Match scoring system
- Preference-based filtering
- Booking integration

### User Profile
- Personal information management
- Room preference settings
- Address information
- Amenity preferences

## Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile phones

## Browser Support

- Chrome (latest)
- Firefox (latest)
- Safari (latest)
- Edge (latest)

## Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## License

This project is licensed under the MIT License.

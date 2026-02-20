# Hotel Booking App - MERN Stack

A full-stack hotel booking application built with MongoDB, Express, React, and Node.js, featuring an admin dashboard for managing hotels, bookings, and users.

## Features

### User Features
- User authentication (register/login)
- Browse and search hotels
- Filter hotels by location and price
- View hotel details with images and amenities
- Book hotels with date selection
- View and manage personal bookings
- Cancel bookings

### Admin Features
- Admin dashboard with statistics
- Manage hotels (create, edit, delete)
- View all bookings
- Update booking statuses
- View all users
- Revenue tracking

## Tech Stack

- **Frontend**: React, React Router, Axios, React DatePicker
- **Backend**: Node.js, Express, MongoDB, Mongoose
- **Authentication**: JWT (JSON Web Tokens)
- **Password Security**: bcryptjs

## Project Structure

```
hotel-booking-app/
├── backend/
│   ├── models/
│   │   ├── User.js
│   │   ├── Hotel.js
│   │   └── Booking.js
│   ├── routes/
│   │   ├── auth.js
│   │   ├── hotels.js
│   │   ├── bookings.js
│   │   └── admin.js
│   ├── middleware/
│   │   └── auth.js
│   ├── server.js
│   ├── package.json
│   └── .env.example
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── context/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
└── README.md
```

## Installation & Setup

### Prerequisites
- Node.js (v14 or higher)
- MongoDB (local installation or MongoDB Atlas)
- npm or yarn

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the backend directory:
```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/hotel-booking
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
```

4. Start the backend server:
```bash
npm run dev
```

The backend server will run on `http://localhost:5000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd frontend
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env` file in the frontend directory (optional):
```env
REACT_APP_API_URL=http://localhost:5000/api
```

4. Start the frontend development server:
```bash
npm start
```

The frontend will run on `http://localhost:3000`

## Creating an Admin User

To create an admin user, you can use MongoDB shell or a MongoDB client:

```javascript
use hotel-booking
db.users.insertOne({
  name: "Admin User",
  email: "admin@example.com",
  password: "$2a$10$...", // Hashed password (use bcrypt to hash)
  role: "admin"
})
```

Or you can register a user normally and then update their role in MongoDB:
```javascript
db.users.updateOne(
  { email: "your-email@example.com" },
  { $set: { role: "admin" } }
)
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
- `POST /api/auth/login` - Login user
- `GET /api/auth/me` - Get current user (protected)

### Hotels
- `GET /api/hotels` - Get all hotels (with optional query params: search, location, minPrice, maxPrice)
- `GET /api/hotels/:id` - Get single hotel
- `POST /api/hotels` - Create hotel (admin only)
- `PUT /api/hotels/:id` - Update hotel (admin only)
- `DELETE /api/hotels/:id` - Delete hotel (admin only)

### Bookings
- `GET /api/bookings` - Get user's bookings (or all if admin)
- `GET /api/bookings/:id` - Get single booking
- `POST /api/bookings` - Create booking
- `PUT /api/bookings/:id/status` - Update booking status
- `PUT /api/bookings/:id/cancel` - Cancel booking

### Admin
- `GET /api/admin/stats` - Get dashboard statistics
- `GET /api/admin/users` - Get all users
- `GET /api/admin/bookings` - Get all bookings
- `PUT /api/admin/bookings/:id/status` - Update booking status

## Usage

1. Start both backend and frontend servers
2. Register a new account or login
3. Browse hotels and make bookings
4. To access admin dashboard, update a user's role to "admin" in MongoDB
5. Admin can manage hotels, view all bookings, and update booking statuses

## Notes

- Make sure MongoDB is running before starting the backend server
- For production, update JWT_SECRET and use environment variables
- Image URLs should be provided as comma-separated strings when creating hotels
- The app includes basic validation and error handling


# API Contracts & Backend Integration Plan

## Overview
This document outlines the API contracts, data models, and integration strategy for converting the Tourest travel website from mock data to a fully functional backend.

## 1. Mock Data to Replace

### Frontend Mock Files
- `/app/frontend/src/data/mockData.js` - Contains all mock data (destinations, tours, testimonials, blog posts)
- `localStorage` - Currently storing: user sessions, bookings, contact messages, newsletter subscriptions

### Data to Migrate to Backend
1. **Destinations** - 6 destinations with pricing, ratings, descriptions
2. **Tours** - 6 tour packages with itineraries, pricing, availability
3. **Testimonials** - User reviews and ratings
4. **Blog Posts** - Travel articles and guides
5. **Users** - Authentication and profile data
6. **Bookings** - Tour reservations and customer details
7. **Contact Messages** - Customer inquiries
8. **Newsletter Subscriptions** - Email list

## 2. Database Models (MongoDB)

### User Model
```
{
  _id: ObjectId,
  name: String,
  email: String (unique, required),
  password: String (hashed, required),
  phone: String,
  role: String (default: "user"), // admin, user
  createdAt: DateTime,
  updatedAt: DateTime
}
```

### Destination Model
```
{
  _id: ObjectId,
  name: String (required),
  country: String (required),
  tagline: String,
  image: String (URL),
  price: Number (required),
  rating: Number,
  reviews: Number,
  description: String,
  createdAt: DateTime
}
```

### Tour Model
```
{
  _id: ObjectId,
  name: String (required),
  destination: String (required),
  duration: Number (days),
  price: Number (required),
  image: String (URL),
  rating: Number,
  reviews: Number,
  maxGroupSize: Number,
  difficulty: String (Easy/Moderate/Challenging),
  highlights: Array[String],
  included: Array[String],
  description: String,
  available: Boolean (default: true),
  createdAt: DateTime
}
```

### Booking Model
```
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  tourId: ObjectId (ref: Tour),
  name: String (required),
  email: String (required),
  phone: String (required),
  travelers: Number (required),
  date: Date (required),
  message: String,
  totalPrice: Number,
  status: String (pending/confirmed/cancelled),
  createdAt: DateTime
}
```

### Testimonial Model
```
{
  _id: ObjectId,
  userId: ObjectId (ref: User),
  tourId: ObjectId (ref: Tour),
  name: String (required),
  role: String,
  image: String (URL),
  rating: Number (1-5),
  comment: String (required),
  tour: String,
  date: DateTime,
  approved: Boolean (default: false)
}
```

### Contact Model
```
{
  _id: ObjectId,
  name: String (required),
  email: String (required),
  phone: String,
  subject: String (required),
  message: String (required),
  status: String (new/read/replied),
  createdAt: DateTime
}
```

### Newsletter Model
```
{
  _id: ObjectId,
  email: String (unique, required),
  subscribedAt: DateTime
}
```

### Blog Model
```
{
  _id: ObjectId,
  title: String (required),
  excerpt: String,
  image: String (URL),
  author: String,
  date: DateTime,
  category: String,
  readTime: Number,
  content: String
}
```

## 3. API Endpoints

### Authentication (`/api/auth`)
- `POST /api/auth/register` - User registration
- `POST /api/auth/login` - User login (returns JWT token)
- `GET /api/auth/me` - Get current user (protected)
- `PUT /api/auth/profile` - Update profile (protected)

### Destinations (`/api/destinations`)
- `GET /api/destinations` - Get all destinations (with filters)
- `GET /api/destinations/:id` - Get single destination
- `POST /api/destinations` - Create destination (admin only)
- `PUT /api/destinations/:id` - Update destination (admin only)
- `DELETE /api/destinations/:id` - Delete destination (admin only)

### Tours (`/api/tours`)
- `GET /api/tours` - Get all tours (with filters)
- `GET /api/tours/:id` - Get single tour
- `POST /api/tours` - Create tour (admin only)
- `PUT /api/tours/:id` - Update tour (admin only)
- `DELETE /api/tours/:id` - Delete tour (admin only)

### Bookings (`/api/bookings`)
- `POST /api/bookings` - Create new booking
- `GET /api/bookings/user` - Get user's bookings (protected)
- `GET /api/bookings` - Get all bookings (admin only)
- `PUT /api/bookings/:id` - Update booking status (admin only)

### Testimonials (`/api/testimonials`)
- `GET /api/testimonials` - Get approved testimonials
- `POST /api/testimonials` - Submit testimonial (protected)
- `PUT /api/testimonials/:id/approve` - Approve testimonial (admin only)

### Contact (`/api/contact`)
- `POST /api/contact` - Submit contact message
- `GET /api/contact` - Get all messages (admin only)

### Newsletter (`/api/newsletter`)
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `GET /api/newsletter` - Get all subscribers (admin only)

### Blog (`/api/blog`)
- `GET /api/blog` - Get all blog posts
- `GET /api/blog/:id` - Get single blog post
- `POST /api/blog` - Create blog post (admin only)

## 4. Frontend Integration Points

### Files to Update

#### AuthModal.jsx
- Replace localStorage auth with API calls to `/api/auth/login` and `/api/auth/register`
- Store JWT token in localStorage
- Update user state management

#### Navbar.jsx
- Check authentication via API `/api/auth/me`
- Handle token-based authentication

#### Home.jsx
- Fetch destinations from `/api/destinations?limit=6`
- Fetch tours from `/api/tours?limit=3`
- Fetch testimonials from `/api/testimonials?limit=3`
- Fetch blog posts from `/api/blog?limit=3`

#### Destinations.jsx
- Fetch all destinations from `/api/destinations`
- Apply filters via query params

#### Tours.jsx
- Fetch all tours from `/api/tours`
- Apply filters via query params

#### BookingModal.jsx
- Submit booking to `/api/bookings`
- Validate with backend

#### Dashboard.jsx
- Fetch user bookings from `/api/bookings/user`
- Display real booking data

#### Contact.jsx
- Submit form to `/api/contact`

#### Footer.jsx
- Submit newsletter to `/api/newsletter/subscribe`

### New Utility Files Needed
- `/app/frontend/src/utils/api.js` - Axios instance with token interceptor
- `/app/frontend/src/context/AuthContext.jsx` - Global auth state management

## 5. Authentication Flow

1. User registers/logs in → Receives JWT token
2. Token stored in localStorage
3. All API requests include token in Authorization header
4. Backend validates token and returns user data
5. Protected routes check for valid token

## 6. Data Migration Strategy

1. Seed database with mock data on first run
2. Create admin user for content management
3. Maintain data consistency with frontend expectations

## 7. Implementation Order

1. ✅ Create MongoDB models
2. ✅ Build authentication endpoints with JWT
3. ✅ Create CRUD endpoints for all resources
4. ✅ Add middleware for authentication & authorization
5. ✅ Create seed script for initial data
6. ✅ Update frontend API utilities
7. ✅ Replace mock data with API calls
8. ✅ Test all integrations
9. ✅ Handle error cases and loading states

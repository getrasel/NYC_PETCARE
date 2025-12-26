# NYC Petcare Website - API Contracts & Integration Guide

## Overview
This document outlines the API contracts, mock data, and integration plan for converting the NYC Petcare website from frontend-only with mock data to a full-stack application with backend API integration.

## Current Implementation Status
- ✅ Frontend: Complete with all pages and mock data
- ⏳ Backend: Not yet implemented
- ⏳ Database: MongoDB models not yet created
- ⏳ API Integration: Frontend still using mock.js data

---

## Mock Data Structure (Currently in `/app/frontend/src/mock.js`)

### Business Information
```javascript
businessInfo = {
  name, rating, reviewCount, phone, email, address, hours, website, badges[]
}
```

### Services (Array of 4 items)
```javascript
service = {
  id, title, description, features[], image
}
```

### Reviews (Array of 6 items)
```javascript
review = {
  id, name, rating, date, text, petType
}
```

### Gallery Images (Array of 6 items)
```javascript
galleryImage = {
  id, url, alt, caption
}
```

### About Content
```javascript
aboutContent = {
  story, mission, values[]
}
```

---

## Backend Implementation Plan

### 1. Database Models (MongoDB/Motor)

#### BusinessInfo Collection
- Single document with business details
- Fields: name, rating, reviewCount, phone, email, address, hours, website, badges

#### Services Collection
- Multiple documents for each service
- Fields: id, title, description, features[], image, createdAt, updatedAt

#### Reviews Collection
- Multiple documents for customer reviews
- Fields: id, name, rating, date, text, petType, approved, createdAt

#### Gallery Collection
- Multiple documents for gallery images
- Fields: id, url, alt, caption, displayOrder, createdAt

#### ContactSubmissions Collection (New)
- Store contact form submissions
- Fields: name, email, phone, petType, message, timestamp, status, responseNotes

---

## API Endpoints to Implement

### Business Information
- `GET /api/business-info` - Get business information

### Services
- `GET /api/services` - Get all services
- `GET /api/services/:id` - Get single service

### Reviews
- `GET /api/reviews` - Get all approved reviews (with pagination)
- `POST /api/reviews` - Submit new review (requires approval)

### Gallery
- `GET /api/gallery` - Get all gallery images

### Contact
- `POST /api/contact` - Submit contact form
- `GET /api/contact-submissions` - Admin: Get all submissions (protected)

### About
- `GET /api/about` - Get about content

---

## Frontend Integration Changes

### Files to Update:
1. **Home.jsx** - Replace mock data imports with API calls
2. **About.jsx** - Replace mock data with API calls
3. **Services.jsx** - Replace mock data with API calls
4. **Reviews.jsx** - Replace mock data with API calls
5. **Gallery.jsx** - Replace mock data with API calls
6. **Contact.jsx** - Replace localStorage with API POST call
7. **Header.jsx** - Potentially fetch business info for rating display
8. **Footer.jsx** - Fetch business info for contact details

### Integration Pattern:
```javascript
// Before (Mock):
import { services } from '../mock';

// After (API):
const [services, setServices] = useState([]);

useEffect(() => {
  const fetchServices = async () => {
    const response = await axios.get(`${API}/services`);
    setServices(response.data);
  };
  fetchServices();
}, []);
```

---

## Contact Form Integration

### Current Behavior (Mock):
- Stores form data in browser localStorage
- Shows success message for 3 seconds
- No backend persistence

### Backend Implementation:
1. Create `/api/contact` POST endpoint
2. Validate form data (name, email, phone, petType, message)
3. Store in MongoDB ContactSubmissions collection
4. Send confirmation email (optional future enhancement)
5. Return success/error response

---

## Data Seeding Strategy

### Initial Data Population:
1. Create seed script to populate database with current mock data
2. Seed collections: businessInfo, services, reviews, gallery, about
3. Allows easy database initialization for development/production

---

## Environment Variables

### Backend .env (Already exists):
- `MONGO_URL` - MongoDB connection string
- `DB_NAME` - Database name

### No changes needed for frontend .env:
- `REACT_APP_BACKEND_URL` - Backend API URL (already configured)

---

## Testing Checklist

After backend implementation:
- [ ] All GET endpoints return correct data
- [ ] Contact form submission works and stores in database
- [ ] Frontend pages display data from API (not mock.js)
- [ ] Error handling for failed API calls
- [ ] Loading states while fetching data
- [ ] Database connection is stable
- [ ] API responses match frontend expectations

---

## Notes

### Mock Data Removal:
- After successful backend integration, `/app/frontend/src/mock.js` can be archived or removed
- Keep it temporarily during development for reference

### Future Enhancements:
- Admin panel to manage services, reviews, gallery
- Review approval workflow
- Email notifications for contact form submissions
- Analytics tracking
- Booking system integration (beyond contact form)

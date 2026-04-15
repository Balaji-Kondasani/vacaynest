# VacayNest - Feature Overview

VacayNest is a modern, responsive vacation rental frontend built with pure HTML, CSS, and vanilla JavaScript.

## Core Tech Stack

- HTML5
- CSS3 (Flexbox + Grid)
- Vanilla JavaScript (no frameworks)
- LocalStorage (for mock persistence)

## Website Pages

- `index.html` - Home page
- `listings.html` - Listings and filters page
- `property.html` - Property details and booking page
- `login.html` - Login and signup page (mock authentication)
- `trips.html` - My Trips page showing saved bookings

## Branding and Design

- Unique product name: **VacayNest**
- Clean circular logo mark in navbar
- Consistent color palette with light and dark themes
- Card-based layout with smooth transitions and hover effects
- Mobile-first responsive behavior for all major sections

## Home Page Features

- Hero section with searchable inputs:
  - Location
  - Check-in date
  - Check-out date
  - Guest count
- Category chips (Beach, Mountains, City, etc.)
- Featured listings rendered from mock JSON data
- Responsive navbar and footer

## Listings Page Features

- Dynamic listing card grid rendered with JavaScript
- Filters:
  - Location text search
  - Category selection
  - Max price range slider
- Card details include:
  - Image
  - Title
  - Location
  - Price per night
  - Rating
- Favorites (wishlist) toggle per property
- Hover estimate preview per card:
  - 3-night quick estimate
  - Total includes cleaning and service fees

## Property Detail Page Features

- Dynamic property content using query parameter (`id`)
- Image gallery layout
- Property description and amenities list
- Booking panel with:
  - Check-in and check-out validation
  - Nights calculation
  - Nightly subtotal
  - Cleaning fee
  - Service fee
  - Total estimate
- Booking simulation:
  - Requires logged-in user
  - Saves booking data to `vacaynest_bookings` in LocalStorage

## Authentication Features (Mock)

- Signup and login with LocalStorage persistence
- Default demo user auto-created:
  - Email: `demo@vacaynest.com`
  - Password: `demo1234`
- Inline field-level validation errors under each input
- Signup checks:
  - Name required
  - Email required
  - Password minimum length (6)
  - Duplicate email prevention
- Login checks:
  - Email and password required
  - Invalid credential handling
- Session persistence using `vacaynest_session`

## My Trips Features

- New `trips.html` page for booking history
- Shows only bookings for the current logged-in user
- Displays:
  - Property name
  - Location
  - Check-in/check-out
  - Guests
  - Nights
  - Total paid (demo)
- Empty states:
  - Prompt to login if not signed in
  - Prompt to browse listings if no bookings yet

## Navbar and Global UI Features

- Improved spacing and cleaner visual hierarchy
- Dark mode toggle with persistence in LocalStorage
- Dynamic account label (shows user first name when signed in)
- Global navbar logout button shown when signed in
- Mobile menu toggle support

## LocalStorage Keys Used

- `vacaynest_theme`
- `vacaynest_favorites`
- `vacaynest_users`
- `vacaynest_session`
- `vacaynest_bookings`

## Notes

- This is a frontend-only educational project.
- Authentication and booking are simulated in browser storage.
- No backend API, database, or payment integration is included.
